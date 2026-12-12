import { createClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import crypto from 'crypto';

function generateReferralCode(): string {
    return crypto.randomBytes(4).toString('hex'); // 8-char hex code
}

// New signups, and so welcome emails, allowed per rolling 24 hours for the whole site.
const DAILY_SIGNUP_CAP = 50;

// One plain mailbox: letters, digits and . _ + - before the @, then a normal domain.
// No spaces, commas, quotes or angle brackets, so it cannot carry a second recipient.
const EMAIL_PATTERN = /^[a-z0-9_+-]+(?:\.[a-z0-9_+-]+)*@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{0,61}[a-z0-9]$/;

function parseEmail(input: unknown): string | null {
    if (typeof input !== 'string') return null;
    // Lower case, so one mailbox cannot sign up again under a different spelling.
    const email = input.trim().toLowerCase();
    if (email.length > 254 || email.indexOf('@') > 64) return null;
    return EMAIL_PATTERN.test(email) ? email : null;
}

// Referral codes are the 8 hex characters made by generateReferralCode().
function parseReferralCode(input: unknown): string | null {
    return typeof input === 'string' && /^[0-9a-f]{8}$/.test(input) ? input : null;
}

// Campaign tags are optional short labels. Anything else is dropped.
function parseTag(input: unknown): string | null {
    return typeof input === 'string' && input.length > 0 && input.length <= 100 ? input : null;
}

async function signupsInLastDay(supabase: Awaited<ReturnType<typeof createClient>>): Promise<number> {
    const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    const { count, error } = await supabase
        .from('waitlist')
        .select('id', { count: 'exact', head: true })
        .gte('created_at', since);
    if (error || count === null) {
        throw new Error(`waitlist count failed: ${error?.message}`);
    }
    return count;
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const email = parseEmail(body.email);
        const ref = parseReferralCode(body.ref);

        if (!email) {
            return NextResponse.json(
                { error: 'Invalid email address' },
                { status: 400 }
            );
        }

        const supabase = await createClient();

        // Site wide cap, checked before anything is written or sent. If the count
        // cannot be read this throws and the request fails, so nothing goes out unchecked.
        if ((await signupsInLastDay(supabase)) >= DAILY_SIGNUP_CAP) {
            return NextResponse.json(
                { error: 'The waitlist is full for today. Please try again tomorrow.' },
                { status: 429 }
            );
        }

        const referralCode = generateReferralCode();

        // Insert new waitlist entry with referral code
        const { data, error } = await supabase
            .from('waitlist')
            .insert({
                email,
                referral_code: referralCode,
                referred_by: ref || null,
                utm_source: parseTag(body.utm_source),
                utm_medium: parseTag(body.utm_medium),
                utm_campaign: parseTag(body.utm_campaign),
            })
            .select('id, referral_code, position, referral_count, tier')
            .single();

        if (error) {
            console.error('Waitlist error:', error);

            // Handle unique constraint violation (already signed up)
            if (error.code === '23505') {
                // Fetch their existing entry so they can still see their referral dashboard
                const { data: existing } = await supabase
                    .from('waitlist')
                    .select('referral_code, position, referral_count, tier')
                    .eq('email', email)
                    .single();

                return NextResponse.json({
                    message: 'You are already on the waitlist!',
                    referral_code: existing?.referral_code,
                    position: existing?.position,
                    referral_count: existing?.referral_count || 0,
                    tier: existing?.tier || 'standard',
                    already_joined: true,
                }, { status: 200 });
            }

            return NextResponse.json(
                { error: 'Something went wrong. Please try again.' },
                { status: 500 }
            );
        }

        // If referred by someone, increment their referral count
        if (ref) {
            const { data: referrer } = await supabase
                .from('waitlist')
                .select('id, referral_count')
                .eq('referral_code', ref)
                .single();

            if (referrer) {
                await supabase
                    .from('waitlist')
                    .update({ referral_count: referrer.referral_count + 1 })
                    .eq('id', referrer.id);
            }
        }

        // Send Welcome Email
        // Count again now that this row is in. Signups that arrive at the same moment
        // all pass the check above, and together they must not send more than the cap.
        const signups = await signupsInLastDay(supabase).catch(() => Infinity);
        if (process.env.RESEND_API_KEY && signups <= DAILY_SIGNUP_CAP) {
            try {
                // Built here, not at load, so a build without the key still works.
                const resend = new Resend(process.env.RESEND_API_KEY);
                const { error: emailError } = await resend.emails.send({
                    from: 'Flav <welcome@flav.app>',
                    to: email,
                    template: {
                        id: 'vip-waitlist-confirmation'
                    },
                });

                if (emailError) {
                    console.error('Failed to send welcome email:', emailError);
                }
            } catch (emailException) {
                console.error('Exception sending welcome email:', emailException);
            }
        }

        return NextResponse.json({
            message: "You're on the list!",
            referral_code: data.referral_code,
            position: data.position,
            referral_count: data.referral_count,
            tier: data.tier,
        }, { status: 200 });
    } catch (err) {
        console.error('Waitlist exception:', err);
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 }
        );
    }
}

// GET endpoint to look up a waitlist entry by referral code (for the dashboard)
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const code = searchParams.get('code');

        if (!code) {
            return NextResponse.json({ error: 'Missing referral code' }, { status: 400 });
        }

        const supabase = await createClient();

        const { data, error } = await supabase
            .from('waitlist')
            .select('referral_code, position, referral_count, tier')
            .eq('referral_code', code)
            .single();

        if (error || !data) {
            return NextResponse.json({ error: 'Not found' }, { status: 404 });
        }

        return NextResponse.json(data, { status: 200 });
    } catch (err) {
        console.error('Waitlist GET exception:', err);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
