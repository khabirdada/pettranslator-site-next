// Privacy policy. Required for Stripe + PayPal merchant agreements and
// for GDPR/CCPA-aware visitors. Plain-language, no dark patterns.
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  // Extended from "Privacy Policy" (33-char SERP title) to 44-char base
  // so the final rendered title lands at ~63 chars after the layout
  // template appends "| PetTranslator.ai". Inside Bing/Google's 55–65
  // SERP-display sweet spot. The qualifier ("Your pet photos, your data")
  // also doubles as a click-intent signal — the user understands what
  // the page covers without needing to click.
  title: "Privacy Policy — Your pet photos, your data",
  description:
    "PetTranslator.ai privacy policy — what we collect, how we store it, what we never do with your pet photos. Anthropic enterprise terms apply.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12 sm:py-20">
      <nav className="label mb-4 flex gap-2 text-slate-soft" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-terra">Home</Link>
        <span>/</span>
        <span className="text-slate">Privacy</span>
      </nav>

      <p className="label mb-3">§ Privacy policy</p>
      <h1 className="mb-6">
        Privacy <em className="text-terra">policy</em>.
      </h1>

      <p className="label text-slate-soft mb-8">Updated January 1, 2027</p>

      <div className="prose-editorial">
        <h2>What we collect</h2>
        <ul>
          <li>
            <strong>Account data:</strong> we use your email for sign-in and account messages. SMTP2GO delivers onboarding emails, which include an unsubscribe link.
          </li>
          <li>
            <strong>Guest preview:</strong> your browser resizes your photo. We send it to Anthropic for analysis without adding it to our photo library. If you choose Save this report, the report stays in this browser for up to 30 minutes from analysis. We save it to your account only when you sign in and confirm. To limit abuse we store a keyed hash of your IP address for a daily quota. Older quota records are cleared on subsequent requests.
          </li>
          <li>
            <strong>Signed-in uploads:</strong> photos and individual frames from short clips of your pet, plus any context notes you type. Stored in Supabase Storage with row-level security — only your account can read your own files.
          </li>
          <li>
            <strong>Analysis history:</strong> the report we returned for each upload, plus structured behavioral markers.
          </li>
          <li>
            <strong>Journal:</strong> notes and check-ins are private to your account. If you ask for a reminder, we send a generic email without your notes. You can cancel a pending reminder or delete a note in the journal.
          </li>
          <li>
            <strong>Behavior passports:</strong> the card starts private. A share link or QR code lets anyone who has it read the name and caregiver instructions on the card for seven days. Editing the card, replacing the link or revoking it disables the old link. We can’t recall copies someone saved. Your photos, reports and journal aren’t part of the shared card. If you mark interest in a magnet, we store that preference with the card until you remove it or delete the card.
          </li>
          <li>
            <strong>Billing data:</strong> Stripe handles card payments. We record your subscription or the report linked to your one-time PDF payment. We never see, store, or have access to your card number, CVV, or PayPal credentials.
          </li>
          <li>
            <strong>Technical data:</strong> session timestamps, IP address (for rate-limiting), browser user-agent, error logs. Auto-purged after 90 days.
          </li>
          <li>
            <strong>Analytics:</strong> we use Google Analytics and Cloudflare Web Analytics to understand traffic and actions such as sign-ins, completed analyses and checkout starts. We do not include your photos or report text in these events.
          </li>
        </ul>

        <h2>What we don't do with your pet photos</h2>
        <ul>
          <li>
            <strong>We don't train AI models on your content.</strong> Anthropic processes your uploads under enterprise API privacy terms — content is never used for model training.
          </li>
          <li>We don't sell or share your photos with third parties for marketing or product development.</li>
          <li>We don't use your photos in our marketing site, social posts, or blog without explicit written permission.</li>
          <li>We don't apply facial recognition, identity matching, or owner-identification systems to uploaded content.</li>
        </ul>

        <h2>How long we keep things</h2>
        <ul>
          <li>
            <strong>Photos:</strong> 30 days on Free, indefinite on Premium (until you delete them or your account).
          </li>
          <li>
            <strong>Analysis reports:</strong> 30 days on Free, indefinite on Premium.
          </li>
          <li>
            <strong>Account profile:</strong> as long as your account exists.
          </li>
          <li>
            <strong>Technical logs:</strong> auto-purged after 90 days.
          </li>
          <li>
            <strong>Billing records:</strong> 7 years (required for accounting / tax purposes).
          </li>
        </ul>

        <h2>Your rights</h2>
        <p>
          Regardless of where you live, you have the right to:
        </p>
        <ul>
          <li>Access — get a copy of everything we have on file for your account.</li>
          <li>Delete — wipe your account, photos, and analysis history. Email privacy@pettranslator.ai to request deletion within 30 days.</li>
          <li>Correct — fix errors in your profile.</li>
          <li>Export — download your analysis history as JSON or PDF.</li>
          <li>Opt-out of marketing — every email has a one-click unsubscribe.</li>
        </ul>
        <p>
          To exercise any of these, email{" "}
          <a href="mailto:privacy@pettranslator.ai" className="text-terra hover:underline">
            privacy@pettranslator.ai
          </a>{" "}
          from the account address. We respond within 7 days.
        </p>

        <h2>Cookies</h2>
        <p>
          We use cookies to keep you signed in, remember your selected plan during login and limit guest previews. The guest limit cookie lasts up to one year. Separate temporary cookies carry your report through sign-in only if you choose to save it. Google Analytics may also set cookies.
        </p>
        <p>
          We count visible blog page views and clicks on the fixed analyzer button using the
          article, time, button version and a random ID for that page view. Session storage
          keeps the same button wording while you browse in a tab.
          A first-party cookie remembers the most recent click for up to 30 days. If you create
          and verify an account in that browser, we link the click to your account ID to count
          signups, completed member analyses, subscription checkout starts, expired checkouts and
          paid subscriptions by article. These counts don’t include photos or report text.
          We skip this tracking when your browser
          sends a Global Privacy Control or Do Not Track signal.
        </p>

        <h2>International data</h2>
        <p>
          We're a US-based service operated by Khabir Mughal. Your data is stored in Supabase (US region) and processed by Anthropic (US region). If you're an EU/UK resident, GDPR applies; if California, CCPA applies. Either way, the rights above are honored equally.
        </p>

        <h2>Children</h2>
        <p>
          The Service isn't for children under 13. We don't knowingly collect data from anyone under 13. If you believe a child created an account, email us and we'll delete it.
        </p>

        <h2>Security</h2>
        <p>
          All connections use TLS 1.3. Passwords are bcrypt-hashed (Supabase Auth). Photos are stored in private buckets with row-level security; only the uploader's account can read them. We follow standard cloud-security practice — but no system is perfectly secure, and we'll notify affected users within 72 hours of any verified breach.
        </p>

        <h2>Changes</h2>
        <p>
          Material changes get emailed to subscribers 14 days in advance. Old versions archived on request.
        </p>

        <h2>Contact</h2>
        <p>
          Operated by Khabir Mughal, founder.
          <br />
          Privacy & data:{" "}
          <a href="mailto:privacy@pettranslator.ai" className="text-terra hover:underline">
            privacy@pettranslator.ai
          </a>
          <br />
          General contact:{" "}
          <a href="mailto:hello@pettranslator.ai" className="text-terra hover:underline">
            hello@pettranslator.ai
          </a>
        </p>
      </div>

      <div className="mt-16 pt-8 border-t border-rule flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-soft font-mono">
        <Link href="/pricing" className="hover:text-terra">Pricing</Link>
        <Link href="/refund-policy" className="hover:text-terra">Refund policy</Link>
        <Link href="/terms" className="hover:text-terra">Terms</Link>
      </div>
    </main>
  );
}
