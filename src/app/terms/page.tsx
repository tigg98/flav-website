import type { Metadata } from "next";
import { FLAV } from "@/lib/flav-config";

export const metadata: Metadata = {
    title: "Terms of Service",
    description: "Flav Terms of Service. The rules for using the Flav app and website.",
    alternates: {
        canonical: "https://flav.app/terms",
    },
};

export default function TermsPage() {
    return (
        <div className="container-main py-16">
            <div className="max-w-3xl mx-auto prose prose-neutral prose-headings:font-bold">
                <h1 className="text-4xl font-bold mb-2">Terms of Service</h1>
                {/* CONFIRM before publishing: November 29, 2026 is the date of this draft. Set "Last updated" to the day the terms really go live. */}
                <p className="text-[var(--color-neutral-500)] mb-8">Last updated: November 29, 2026</p>

                <p>
                    These Terms of Service are a legal agreement between you and Tig Tech LLC, the owner and operator of
                    the Flav application (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;, or &quot;Flav&quot;). These Terms govern your access to and use of the
                    Flav mobile application and website (collectively, the &quot;Service&quot;). By accessing or using the Service,
                    you agree to be bound by these Terms.
                </p>

                <div className="bg-[var(--color-neutral-100)] dark:bg-[var(--color-neutral-800)] p-4 rounded-lg mb-6">
                    <p className="text-sm"><strong>Operating Entity:</strong> Tig Tech LLC, Austin, Texas</p>
                </div>

                <h2>1. Acceptance of Terms</h2>
                <p>
                    By creating an account or using the Service, you agree to these Terms and our Privacy Policy. If you
                    do not agree, do not use the Service. You must be at least 13 years old to use the Service.
                </p>

                <h2>2. Account Registration</h2>
                <p>
                    To use certain features, you must create an account. You agree to provide accurate information and
                    keep it updated. You are responsible for maintaining the confidentiality of your account credentials
                    and for all activities under your account.
                </p>

                <h2>3. User Content</h2>
                <h3>Your Content</h3>
                {/* CONFIRM before publishing: can 2.0 users add notes and write their own recipes? This draft assumes yes. Site commit 982a331 (November 17) says no edit screen was found in the 2.0 views. Cut whichever of "notes" and "recipes you write yourself" does not exist. */}
                {/* CONFIRM before publishing: the license sentence is the January 8 wording with "post" changed to "add". Lawyer to confirm the scope still fits a private cookbook, for example whether "distribute" is needed. */}
                <p>
                    You retain ownership of the content you add to Flav (&quot;User Content&quot;). In Flav 2.0 that means the links
                    you give Flav to import, the notes you add, and the recipes you write yourself. By adding User Content,
                    you grant Flav a non-exclusive, worldwide, royalty-free license to use, display, reproduce, and
                    distribute your content in connection with the Service.
                </p>
                <p>
                    What you import is private by default. If you use household sharing, the people in your household can
                    see what you share with them.
                </p>
                <p>
                    When you give Flav a public link, the recipe written for that link is kept in a shared store keyed by
                    the link. This is so the same link does not have to be read again for the next person who imports it.
                </p>

                <h3>Content Guidelines</h3>
                <p>You agree not to add content to Flav, or give Flav a link to content, that:</p>
                <ul>
                    <li>Is illegal, harmful, threatening, abusive, or harassing</li>
                    <li>Infringes on intellectual property rights of others</li>
                    <li>Contains sexually explicit material or nudity</li>
                    <li>Promotes violence, discrimination, or hate speech</li>
                    <li>Is spam, misleading, or deceptive</li>
                    <li>Contains malware or malicious code</li>
                    <li>Violates any applicable laws or regulations</li>
                </ul>

                <h2>4. Prohibited Conduct</h2>
                <p>You agree not to:</p>
                <ul>
                    <li>Use the Service for any illegal purpose</li>
                    <li>Impersonate any person or entity</li>
                    <li>Interfere with or disrupt the Service</li>
                    <li>Attempt to access accounts or data not belonging to you</li>
                    <li>Use automated means to access the Service without permission</li>
                    <li>Collect user information without consent</li>
                    <li>Circumvent any security measures</li>
                </ul>

                <h2>5. Recipes Are Written by Software</h2>
                {/* CONFIRM before publishing: lawyer to review this section. Is the wording strong enough, and should it point to the Disclaimers and Limitation of Liability sections? Those two sections are unchanged from January 8. The last sentence of this section (not medical, dietary, or allergy advice) is new. */}
                <p>
                    The recipes Flav imports are written by software, including AI models. The software works from
                    someone else&apos;s video or page: the caption, the page, or what is said in the video.
                </p>
                <p>
                    A recipe written this way can be wrong or incomplete. It can leave out an ingredient or a step, or get
                    an amount, a time, or a temperature wrong. Amounts that were not said out loud in a video are marked
                    (estimate). If a video has no written recipe and no captions, Flav writes its own version of the dish
                    and labels it as Flav&apos;s version, not the creator&apos;s own.
                </p>
                <p>Before you cook, check these yourself:</p>
                <ul>
                    <li>Ingredients and amounts</li>
                    <li>Allergens, and anything else you or the people you cook for need to avoid</li>
                    <li>Cooking times and temperatures</li>
                    <li>Food safety, such as whether meat, poultry, fish, and eggs are cooked through, and how food is stored</li>
                </ul>
                <p>
                    Flav keeps the link to the original video or page with the recipe, so you can check against it.
                    Anything else AI writes for you in Flav, such as a meal plan, can be wrong in the same way. Nothing
                    in Flav is medical, dietary, or allergy advice.
                </p>

                <h2>6. Recipes From Creators&apos; Posts</h2>
                <p>
                    The recipes Flav imports come from other people&apos;s public posts and pages: TikTok videos and recipe
                    web pages. Flav keeps the source link and the creator&apos;s handle with each recipe, so the recipe
                    points back to where it came from.
                </p>
                {/* CONFIRM before publishing: what does Flav do when a creator asks for removal, and how fast? Is the recipe removed from the shared store only, or from people's cookbooks too, and is the link blocked from being imported again? This draft promises no outcome and no timeline. */}
                <p>
                    If you are a creator and you want a recipe that came from your post removed from Flav, email
                    copyright@flav.app. Send the link to your post and tell us it is yours, so we can find the recipe. For a
                    formal copyright notice, see the DMCA and Copyright section below.
                </p>

                <h2>7. Flav+ and Purchases</h2>
                <h3>Plans</h3>
                <p>
                    The free plan includes {FLAV.freeImportsPerMonth} AI imports a month, plus the cookbook, Cook Mode, and
                    the grocery list. Flav+ is a paid plan with no import limit, video reads, and AI meal planning.
                </p>
                <p>
                    A video read is for a TikTok that has captions but no recipe written in the caption. Flav writes the
                    recipe from what is said in the video. Free accounts get one video read.
                </p>
                <p>
                    Flav+ costs {FLAV.prices.monthly} a month, {FLAV.prices.yearly} a year, or {FLAV.prices.lifetime} once
                    for a lifetime purchase. These are US App Store prices.
                </p>

                <h3>Billing by Apple</h3>
                {/* CONFIRM before publishing: is any Stripe subscription from Flav 1.1 (Verified or Pro) still live? If yes, these terms need a paragraph for those customers. This draft removes all Verified, Pro and creator payment wording. */}
                <p>
                    Flav+ is sold only through Apple In-App Purchase. Apple bills you, not Flav. We never receive your card
                    details. Apple sends us purchase and renewal records so we can turn Flav+ on for your account.
                </p>

                <h3>Renewal and Cancelling</h3>
                {/* CONFIRM before publishing: "you keep Flav+ until the end of the period you paid for" comes from the pricing page, and "deleting your account does not cancel a subscription" from the support page. Both are live on the site but neither is in the verified fact files. Confirm both. */}
                <p>
                    The monthly and yearly plans are subscriptions. They renew automatically until you cancel. You cancel
                    in your Apple account settings. If you cancel, you keep Flav+ until the end of the period you paid
                    for. Deleting your Flav account does not cancel a subscription with Apple, so cancel it with Apple
                    first.
                </p>

                <h3>Lifetime Purchase</h3>
                {/* CONFIRM before publishing: what does "lifetime" mean? The life of the app, or of the account? What happens to it if Flav shuts down, or if an account is closed under the Termination section? Lawyer to define. This draft says only that it is paid once and does not renew. */}
                <p>
                    The lifetime option is a one-time purchase. You pay once and it does not renew.
                </p>

                <h3>Refunds</h3>
                {/* CONFIRM before publishing: reportaproblem.apple.com is the address Apple Support gives for refund requests (checked November 28). Confirm you want to name it here. */}
                <p>
                    Refunds are handled by Apple under its own refund rules. To ask for one, go to
                    reportaproblem.apple.com or contact Apple Support.
                </p>

                <h2>8. Intellectual Property</h2>
                <p>
                    The Service and its original content (excluding User Content), features, and functionality are owned
                    by Flav and are protected by copyright, trademark, and other intellectual property laws.
                </p>

                <h2>9. DMCA and Copyright</h2>
                {/* CONFIRM before publishing: lawyer to check whether this section needs the details of a DMCA designated agent and what a valid notice has to contain. The wording below is unchanged from January 8. */}
                <p>
                    We respect intellectual property rights. If you believe content on the Service infringes your copyright,
                    please send a DMCA notice to: copyright@flav.app
                </p>

                <h2>10. Disclaimers</h2>
                <p>
                    THE SERVICE IS PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED.
                    WE DO NOT WARRANT THAT THE SERVICE WILL BE UNINTERRUPTED, SECURE, OR ERROR-FREE.
                </p>

                <h2>11. Limitation of Liability</h2>
                <p>
                    TO THE MAXIMUM EXTENT PERMITTED BY LAW, FLAV SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL,
                    CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING FROM YOUR USE OF THE SERVICE.
                </p>

                <h2>12. Indemnification</h2>
                <p>
                    You agree to indemnify and hold harmless Flav and its officers, directors, employees, and agents from
                    any claims arising from your use of the Service or violation of these Terms.
                </p>

                <h2>13. Dispute Resolution</h2>
                <p>
                    Any disputes arising from these Terms or the Service shall be resolved through binding arbitration
                    in accordance with the American Arbitration Association rules. You waive the right to participate
                    in class actions.
                </p>

                <h2>14. Termination</h2>
                <p>
                    We may suspend or terminate your account at any time for violation of these Terms or for any other
                    reason. You may delete your account at any time through the app settings.
                </p>

                <h2>15. Changes to Terms</h2>
                <p>
                    We may modify these Terms at any time. Continued use of the Service after changes constitutes
                    acceptance of the new Terms. We will provide notice of material changes through the app or email.
                </p>

                <h2>16. General</h2>
                <p>
                    These Terms constitute the entire agreement between you and Flav regarding the Service. If any
                    provision is found unenforceable, the remaining provisions will continue in effect. Our failure
                    to enforce any right does not waive that right.
                </p>
                <p>
                    If you use Flav through ChatGPT, these Terms cover Flav&apos;s part: your account, your cookbook and
                    the recipes saved to it. Your use of ChatGPT itself is covered by OpenAI&apos;s terms. You can
                    disconnect Flav from ChatGPT at any time in ChatGPT&apos;s settings.
                </p>

                <h2>17. Contact</h2>
                <p>
                    For questions about these Terms, please contact us at:
                </p>
                <ul>
                    <li>Email: legal@flav.app</li>
                    <li>Company: Tig Tech LLC</li>
                </ul>
            </div>
        </div>
    );
}
