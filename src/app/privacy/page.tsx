import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Privacy Policy",
    description: "Flav Privacy Policy. What Flav collects, why, and who it is shared with.",
    alternates: {
        canonical: "https://flav.app/privacy",
    },
};

export default function PrivacyPage() {
    return (
        <div className="container-main py-16">
            <div className="max-w-3xl mx-auto prose prose-neutral prose-headings:font-bold">
                <h1 className="text-4xl font-bold mb-2">Privacy Policy</h1>
                <p className="text-[var(--color-neutral-500)] mb-8">Last updated: December 25, 2026</p>

                <p>
                    This Privacy Policy describes how Tig Tech LLC (&quot;Company&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) collects, uses, and shares
                    information in connection with the Flav application and website (collectively, the &quot;Service&quot;).
                </p>
                <p>
                    Flav is an iPhone app that saves recipes from TikTok and recipe web pages. This policy covers the app,
                    the website at flav.app, the web tool at flav.app/try, and Flav in ChatGPT.
                </p>

                <div className="bg-[var(--color-neutral-100)] dark:bg-[var(--color-neutral-800)] p-4 rounded-lg mb-6">
                    <p className="text-sm mb-2"><strong>Legal Entity:</strong> Tig Tech LLC, Austin, Texas</p>
                    <p className="text-sm"><strong>Contact:</strong> privacy@flav.app</p>
                </div>

                <h2>1. Information We Collect</h2>

                <h3>Information You Provide</h3>
                {/* CONFIRM before publishing: does email sign-in use a password, or a code or link sent by email? The January 8 policy listed a password. This draft does not, because the verified fact list does not mention one. If there is a password, say so here and say how it is stored. */}
                {/* CONFIRM before publishing: can 2.0 users add notes or write their own recipes? If yes, name them under Your Content. "Other content you add in the app" is the catch-all for now. */}
                <ul>
                    <li><strong>Account Information:</strong> Your name, email address, username, and profile photo. You can sign in with Apple, with Google, or with email.</li>
                    <li><strong>Your Content:</strong> The recipes you save (title, ingredients, steps, the source link, the creator&apos;s handle, and a copy of the thumbnail image), your grocery lists, your meal plans, and other content you add in the app.</li>
                    <li><strong>Links You Import:</strong> The TikTok link or recipe page link you give Flav when you import a recipe.</li>
                    <li><strong>Communications:</strong> Support requests and other messages you send us.</li>
                </ul>

                <h3>Optional first-run analytics</h3>
                <p>
                    In versions of Flav that offer &ldquo;Share first-run steps&rdquo;, the switch is off by default. You can use Flav without turning it on.
                    If you opt in, we record the time you opt in during your first visit, the time and method of your first sign-in attempt (Apple, Google or email),
                    and when the app receives a sign-in session if you sign in within the next 24 hours. If you switch methods, a successful sign-in
                    still counts under your first choice. This helps us find out where people get stuck before creating a profile.
                </p>
                <p>
                    Flav sends these steps and their timestamps to Supabase using a random code stored on your device.
                    The code connects the steps across launches and delivery retries. These reports do not include your account ID, email,
                    username, password or recipes. We do not use them for advertising or match them to individual App Store downloads.
                    See section 7 for how to turn sharing off and request deletion.
                </p>

                <h3>Optional recipe emails and Flav+ offers</h3>
                <p>
                    If you sign up, we may send up to three emails during your first week with recipes, cookbook tips and Flav+ offers.
                    We use your account ID and verified email address to record your choice and send the emails through Resend.
                    We use your account creation date and the number of recipes you save to decide when to offer the signup and which emails to send.
                    We check subscription and purchase records to exclude paid accounts and previous purchasers.
                </p>
                <p>
                    You can decline the invitation or unsubscribe using the link in an email. We record dismissals and delivery status
                    and keep unsubscribed addresses on a suppression list to prevent further promotional emails.
                    Your choice is separate from first-run analytics and does not affect access to Flav.
                </p>

                <h3>Optional Flav+ feedback</h3>
                <p>
                    If you turn off automatic renewal, we may ask why in Flav+. We check your Flav account and Apple subscription to decide whether to offer this question.
                    We record whether your account was offered the question and whether it answered so we only ask once. We remove these flags when you delete your account.
                    You can skip the question without sending a reason. If you tap Send feedback, we process your choice with your account and subscription details and add it to a category total to improve Flav+.
                    The feedback tables keep the totals separately from your account and do not keep a list of individual answers. Category totals remain after account deletion.
                    Your answer never changes your subscription or access.
                </p>

                <h3>Information From Apple and Google</h3>
                {/* CONFIRM before publishing: is any Stripe subscription from Flav 1.1 (Verified or Pro) still live? If yes, Stripe still handles payments for those customers and has to be named here and in section 5. This draft removes Stripe. The website code still has Stripe checkout and webhook routes. */}
                <ul>
                    <li><strong>Purchases:</strong> Flav+ is sold through Apple In-App Purchase. Apple sends us purchase and renewal records so we can turn Flav+ on for your account. We never receive your card details.</li>
                    <li><strong>Sign-In:</strong> If you sign in with Apple or with Google, that company handles the sign-in and confirms to us who you are.</li>
                </ul>

                <h3>When you use Sign in with Google</h3>
                <p>
                    Flav requests basic profile and email access. We do not ask Google for access to your phone number.
                    Google uses an account identifier to record permissions and may estimate your general location from your IP address to prevent fraud.
                    The sign-in software also sends its version and information about its operating environment to Google.
                </p>
                <p>
                    Google lists name, email address, phone number and approximate location as information its sign-in software may use
                    to provide the service. It lists account identifiers and other data for functionality and analytics,
                    and device identifiers and other usage data for analytics. Google describes these categories as linked to your identity
                    and does not flag them for advertising tracking. What Google processes can differ from what it shares with Flav.
                    See <a href="https://developers.google.com/identity/sign-in/ios/app-privacy">Google&apos;s sign-in disclosures</a>
                    {" "}and <a href="https://policies.google.com/privacy">Google&apos;s privacy policy</a>.
                </p>

                <h3>Information Collected Automatically</h3>
                {/* CONFIRM before publishing: are push notification tokens collected in 2.0? If yes, add them under Identifiers. Also confirm which identifiers the app really holds (account ID only, or a device ID too). */}
                {/* CONFIRM before publishing: the January 8 policy also listed unique device identifiers, mobile network information, and general location based on IP address. This draft drops them because the App Store privacy label has no Location category and the fact list does not mention them. Add back anything the app really collects. "Device type and operating system version" under Diagnostics is carried over from that policy and is not on the fact list either. */}
                <ul>
                    <li><strong>Identifiers:</strong> Identifiers that tie your data to your account, such as your account ID.</li>
                    <li><strong>Usage Data:</strong> How you use the app, such as how many recipes you have imported this month. That count is how the free plan&apos;s monthly import limit works.</li>
                    <li><strong>Diagnostics:</strong> Technical information about errors and performance in the app. This can include your device type and operating system version.</li>
                    <li><strong>IP Address:</strong> Our servers and service providers receive your IP address when the app or the website connects to them, as any internet service does. We do not collect precise location.</li>
                </ul>
                <h3>On the Website</h3>
                {/* CONFIRM before publishing: the website code still loads PostHog when NEXT_PUBLIC_POSTHOG_KEY is set (src/components/PostHogProvider.tsx). The live bundle had no key on November 28. Confirm it stays unset, or this section is wrong. */}
                {/* CONFIRM before publishing: /login, /signup and /waitlist from 1.1 still answer on the live site. Sign-in there sets a cookie and the waitlist form stores an email address. Either take them down or describe them here. The cookie sentence below comes from the site code (src/middleware.ts), not from the fact list. */}
                <ul>
                    <li><strong>No Analytics:</strong> The website does not run analytics today.</li>
                    <li><strong>Cookies:</strong> The website does not use cookies for analytics or advertising. If you sign in on the website, a cookie keeps you signed in.</li>
                </ul>

                <h2>2. How Importing Works</h2>
                <p>
                    To save a recipe, you give Flav a TikTok link or a recipe page link. You can share the video to Flav
                    from the iPhone share sheet or paste the link. This is what happens next.
                </p>

                <h3>Fetching the Page</h3>
                <p>
                    Flav&apos;s servers fetch the public page for that link. For a TikTok, that is the caption, the thumbnail,
                    and the captions track when the video has one.
                </p>

                <h3>AI Providers</h3>
                {/* CONFIRM before publishing: the server function deployed on Nov 28, 2026 sends text only (the caption, the page text, or the captions track) to Anthropic first, and to Google's Gemini only when the Anthropic call fails. It sends no video file. Confirm the live function still works this way on the day this is published. */}
                {/* CONFIRM before publishing: the same server function can also take a photo the person picks (sent to Anthropic, with Google as the backup) and can ask Google's image model for a picture of a dish. Confirm whether 2.0 uses either, and describe them here if it does. */}
                {/* CONFIRM before publishing: what do Anthropic and Google keep, for how long, and may either use it to train models? Is anything that identifies the person (account ID, IP address) sent along with the text? This draft says nothing on these points. */}
                {/* CONFIRM before publishing: AI meal planning, and any other AI feature in the app, presumably sends some of the person's own content to an AI provider. Which provider, and what is sent? Not covered below. */}
                <p>
                    The text from the page is sent to Anthropic. Anthropic&apos;s Claude models write the recipe from it.
                    If Anthropic&apos;s service is not available, the same text is sent to Google&apos;s Gemini models instead.
                </p>
                <p>
                    When a recipe is not written in the caption and the TikTok has captions, Flav can write the recipe from
                    what is said in the video. We call this a video read. A video read uses the text of the captions and
                    goes to the same providers. Flav does not send the video file to them.
                </p>

                <h3>The Shared Recipe Store</h3>
                {/* CONFIRM before publishing: does a row in the shared store record which account imported the link? Do entries stay after that person deletes their account? Can a person's own edits or notes end up in it? How long are entries kept? This draft says only that the store is keyed by the link. */}
                <p>
                    The recipe written for a public link is kept in a shared store keyed by the link. This is so the same
                    link does not have to be read again for the next person who imports it.
                </p>

                <h2>3. The Web Tool at flav.app/try</h2>
                <p>
                    You can paste a TikTok link into flav.app/try and see the recipe without an account. When you do:
                </p>
                {/* CONFIRM before publishing: how long are /try visitor hashes kept? docs/TRY.md says rows older than 30 days can be deleted. It does not say they are. Is there a cleanup job? The same question applies to cached results after 7 days: they are ignored, but are they deleted? */}
                {/* CONFIRM before publishing: is TRY_IP_SALT set in Vercel? Without it the hashes are unsalted (docs/TRY.md) and the word "salted" below is wrong. */}
                <ul>
                    <li>Flav&apos;s servers fetch the public page for the link.</li>
                    <li>When a model is needed to write the recipe, the caption text, or the visible text of a recipe page, is sent to Anthropic.</li>
                    <li>To enforce a daily limit, we store a salted hash of your IP address, together with the platform, the outcome, and the timing of the run. The IP address itself is never stored in that log.</li>
                    <li>The result for a link is kept for 7 days, keyed by the link, so the same link does not have to be read again.</li>
                </ul>

                <h2>4. Flav in ChatGPT</h2>
                <p>
                    You can connect your Flav cookbook to ChatGPT. You connect at flav.app/connect, signing in the same
                    way you do in the app, and you press Allow. Flav never sees your ChatGPT password, and ChatGPT never
                    sees your Flav password.
                </p>
                <h3>What the Connection Can Do</h3>
                <p>The connection lets ChatGPT do three things with your own cookbook, and nothing else:</p>
                <ul>
                    <li><strong>Save a recipe:</strong> when you ask it to, ChatGPT saves a recipe from the conversation to your cookbook.</li>
                    <li><strong>Search your cookbook:</strong> by dish name, ingredient or tag.</li>
                    <li><strong>Show a recipe:</strong> one saved recipe, with its ingredients and steps.</li>
                </ul>
                <p>It cannot delete or change recipes you already have, and it cannot read anyone else&apos;s cookbook.</p>
                <h3>What ChatGPT Sends Us</h3>
                <ul>
                    <li>When you save: the recipe&apos;s title, description, ingredients, steps, timers, servings, prep and cooking times, difficulty, tags, and the source link if you gave one.</li>
                    <li>When you search or open a recipe: the search words, or the id of the recipe to open.</li>
                </ul>
                <p>
                    Flav does not receive your ChatGPT conversation, only what is listed above. ChatGPT may add general
                    details to a request, such as your language. Flav does not keep them.
                </p>
                <h3>What We Send ChatGPT</h3>
                <p>
                    Summaries of recipes in your cookbook that match a search, and the full recipe you ask to see. What
                    OpenAI does with that inside ChatGPT is covered by OpenAI&apos;s own privacy policy.
                </p>
                <h3>What We Keep</h3>
                <ul>
                    <li>A recipe saved from ChatGPT is stored in your cookbook like any other recipe. It is private and marked as saved from ChatGPT.</li>
                    <li>Each save counts once toward the free plan&apos;s monthly limit, the same count the app uses for imports.</li>
                    <li>A record that you connected ChatGPT and approved it, kept by our sign-in provider, Supabase.</li>
                </ul>
                <h3>Disconnecting</h3>
                {/* CONFIRM before publishing: Supabase tokens stay valid until they expire after a disconnect (known gap in the connect page proposal). How long is that, and can a person ask us to end every connection at once? If yes, say how here. */}
                <p>
                    You can disconnect Flav at any time in ChatGPT&apos;s settings. After that, ChatGPT can no longer use
                    your cookbook. Recipes you already saved stay in your cookbook until you delete them in the app, and
                    deleting your account removes them as described in section 7.
                </p>

                <h2>5. How We Use Your Information</h2>
                <p>We use the information we collect to:</p>
                <ul>
                    <li>Provide, maintain, and improve the Service</li>
                    <li>Measure setup completion using the optional first-run steps described above. Separately, we use account IDs to compare registrations, recipe saves and purchase records, and report totals to understand how people use Flav and subscribe to Flav+.</li>
                    <li>Use email addresses to exclude test and internal accounts from our reports. This check is separate from the optional first-run events, which contain no email address.</li>
                    <li>Sign you in and keep your recipes, grocery lists, and meal plans available to you</li>
                    <li>Import the links you give us and write recipes from them</li>
                    <li>Count imports, and recipes saved from ChatGPT, against the free plan&apos;s monthly limit, and turn Flav+ on when Apple tells us you bought it</li>
                    <li>Let ChatGPT save to, search and show your cookbook when you have connected it</li>
                    <li>Enforce limits, such as the daily limit on flav.app/try</li>
                    <li>Send promotional communications (with your consent)</li>
                    <li>Respond to your comments, questions, and support requests</li>
                    <li>Understand how the app is used and fix problems</li>
                    <li>Detect, prevent, and address fraud and security issues</li>
                    <li>Comply with legal obligations</li>
                </ul>
                <p>Flav has no advertising.</p>

                <h2>6. Sharing of Information</h2>
                <p>We may share your information in the following circumstances:</p>
                {/* CONFIRM before publishing: what do the people in a household see about each other (name, photo, which recipes and lists)? The first line below says only what the public fact file says. */}
                <ul>
                    <li><strong>People You Share With:</strong> What you import is private by default. If you use household sharing, the people in your household can see what you share with them.</li>
                    <li><strong>Service Providers:</strong> The companies listed below, which help us operate the Service.</li>
                    <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets.</li>
                    <li><strong>Legal Requirements:</strong> When required by law or to protect our rights and safety.</li>
                    <li><strong>With Your Consent:</strong> When you give us permission to share your information.</li>
                    <li><strong>ChatGPT, When You Connect It:</strong> The recipes ChatGPT asks for on your behalf are sent to OpenAI, as described in section 4.</li>
                </ul>

                <p>We do not sell personal information.</p>

                <h3>Service Providers</h3>
                <ul>
                    <li><strong>Supabase:</strong> Database, sign-in, file storage and optional first-run analytics storage in the United States.</li>
                    <li><strong>Vercel:</strong> Website hosting.</li>
                    <li><strong>Cloudflare:</strong> Network services.</li>
                    <li><strong>Anthropic:</strong> AI processing. Its Claude models write recipes from the text of the pages you import.</li>
                    <li><strong>Google:</strong> Backup AI processing with its Gemini models when Anthropic&apos;s service is not available, and Sign in with Google.</li>
                    <li><strong>Resend:</strong> Sending email.</li>
                    <li><strong>Apple:</strong> Sign in with Apple and In-App Purchase.</li>
                </ul>

                <h2>7. Data Retention and Deletion</h2>
                <p>
                    <strong>First-run analytics.</strong> Flav can retry delivery for up to seven days. We keep the steps separately from your account
                    and remove them in an hourly cleanup after 90 days. You can request earlier deletion by turning off &ldquo;Share first-run steps&rdquo;
                    on the launch screen or in Settings on the same device. The app also requests deletion when you delete your account in the app on that device.
                    If you are offline, reopen Flav while connected so the request can reach us. Uninstalling alone does not send a request.
                    After receiving a request, we remove those steps and keep the random code in a deletion record for eight days, until the next hourly cleanup,
                    to prevent delayed messages from restoring them.
                </p>
                <p>
                    We retain your account information for as long as your account is active or as needed to provide you
                    the Service. If you delete your account, we will delete your personal information within 30 days, except
                    as required by law or for legitimate business purposes.
                </p>
                {/* CONFIRM before publishing: what else does deleting an account remove, and when: saved recipes, grocery lists, meal plans, thumbnail copies in file storage, support requests, purchase records from Apple? The verified facts are only that deletion is in the app and removes the account record and the sign-in identity. The 30 day promise above is carried over from the January 8 policy. */}
                <p>
                    You can delete your account in the app. Deleting it removes your account record and your sign-in
                    identity. Section 3 says what flav.app/try keeps. Section 4 says how to disconnect ChatGPT.
                </p>

                <h2>8. Your Rights and Choices</h2>
                <p>Depending on your location, you may have certain rights regarding your personal information:</p>
                <ul>
                    <li><strong>Access:</strong> Request a copy of your personal data</li>
                    <li><strong>Correction:</strong> Request correction of inaccurate data</li>
                    <li><strong>Deletion:</strong> Request deletion of your personal data</li>
                    <li><strong>Portability:</strong> Request a portable copy of your data</li>
                    <li><strong>Opt-Out:</strong> Opt out of marketing communications</li>
                </ul>
                <p>To exercise these rights, contact us at privacy@flav.app. You can also delete your account in the app.</p>

                <h2>9. Children&apos;s Privacy</h2>
                <p>
                    The Service is not intended for children under 13 years of age. We do not knowingly collect personal
                    information from children under 13. If you are a parent or guardian and believe your child has provided
                    us with personal information, please contact us.
                </p>

                <h2>10. California Privacy Rights (CCPA)</h2>
                {/* CONFIRM before publishing: lawyer to review this section. Does the CCPA apply to Tig Tech LLC at its size? Does it need the right to correct, a statement on sharing for cross-context advertising, non-discrimination, and how an authorized agent makes a request? The first paragraph is the January 8 wording. The second is new and only restates sections 1, 4 and 5. */}
                <p>
                    California residents have additional rights under the California Consumer Privacy Act. You have the right
                    to know what personal information we collect, request deletion, and opt out of the sale of personal
                    information. We do not sell personal information.
                </p>
                <p>
                    The personal information we collect is listed in section 1: account and contact information, your
                    content, purchase records from Apple, identifiers, usage data, diagnostics and the information Google may process during sign-in, including approximate location. We collect it from you,
                    from your device, and from Apple and Google. We use it for the purposes in section 5. We disclose it to the
                    service providers in section 6 and in the other cases listed there. To make a request, contact us at
                    privacy@flav.app.
                </p>

                <h2>11. International Data Transfers</h2>
                {/* CONFIRM before publishing: Flav is sold in 175 App Store regions. Does this policy need an EU and UK section (legal bases, rights, transfers, a representative)? Lawyer to decide. Nothing for the EU or UK is written here yet. */}
                {/* CONFIRM before publishing: the "appropriate safeguards" sentence is carried over from the January 8 policy. Confirm what the safeguards are, or have the lawyer reword it. */}
                <p>
                    Flav is run from the United States by Tig Tech LLC in Austin, Texas. Our database, sign-in, and file
                    storage are with Supabase in the United States. If you use Flav from another country, your information
                    is sent to and stored in the United States.
                </p>
                <p>
                    Your information may be transferred to and processed in countries other than your country of residence.
                    We take appropriate safeguards to ensure your information remains protected.
                </p>

                <h2>12. Security</h2>
                <p>
                    We implement appropriate technical and organizational measures to protect your personal information.
                    However, no method of transmission over the Internet is 100% secure.
                </p>

                <h2>13. Changes to This Policy</h2>
                <p>
                    We may update this Privacy Policy from time to time. We will notify you of any changes by posting the
                    new Privacy Policy on this page and updating the &quot;Last updated&quot; date.
                </p>

                <h2>14. Contact Us</h2>
                <p>
                    If you have any questions about this Privacy Policy, please contact us at:
                </p>
                <ul>
                    <li>Email: privacy@flav.app</li>
                    <li>Company: Tig Tech LLC</li>
                </ul>
            </div>
        </div>
    );
}
