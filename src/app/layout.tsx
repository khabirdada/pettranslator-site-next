import type { Metadata } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

// Pin font resources locally so production builds do not need Google Fonts.
const newsreader = localFont({
  variable: "--font-newsreader", display: "swap",
  src: [
    { path: "../../node_modules/@fontsource/newsreader/files/newsreader-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../node_modules/@fontsource/newsreader/files/newsreader-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../../node_modules/@fontsource/newsreader/files/newsreader-latin-400-italic.woff2", weight: "400", style: "italic" },
    { path: "../../node_modules/@fontsource/newsreader/files/newsreader-latin-500-italic.woff2", weight: "500", style: "italic" },
  ],
});
const jakarta = localFont({
  variable: "--font-plus-jakarta", display: "swap",
  src: [
    { path: "../../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
});
const jetbrainsMono = localFont({
  variable: "--font-jetbrains-mono", display: "swap",
  src: [
    { path: "../../node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pettranslator.ai"),
  title: {
    // Default homepage title — bumped to ~62 chars so it lands inside
    // the 55–65 SERP-display sweet spot. Was 54 chars, which Bing
    // Webmaster flagged as "too short" because below ~55 leaves SERP
    // real estate unused. Includes the audience phrase ("dog and cat
    // owners") so the title alone qualifies the click intent.
    default: "PetTranslator.ai — Behavioral analysis for dog and cat owners",
    template: "%s | PetTranslator.ai",
  },
  // Kept ≤155 chars so Google doesn't truncate mid-sentence in SERP.
  description:
    "AI behavioral analysis for dog and cat owners. Upload a photo or short video to get observed markers, behavioral context, and an action plan.",
  openGraph: {
    title: "PetTranslator.ai — Understand your pet, scientifically",
    description:
      "Structured AI behavioral-observation reports for dog and cat owners from a photo or short video.",
    url: "https://pettranslator.ai",
    siteName: "PetTranslator.ai",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.png"],
  },
  icons: {
    icon: [
      { url: "/assets/favicon-32.png", sizes: "32x32" },
      { url: "/assets/icon-192.png", sizes: "192x192" },
    ],
    apple: "/assets/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  // Search-engine ownership verifications. Emitted on every page so
  // each crawler can confirm domain ownership regardless of which
  // route it hits first. Next.js renders `verification.google` as
  // <meta name="google-site-verification" content="...">, and
  // `verification.other` renders as <meta name="<key>" content="<value>">.
  verification: {
    google: "Um0HLWYCslyg8uCAcq8zJMDzyDFYoREZeRXPjJ0lHSY",
    other: {
      "msvalidate.01": "95423789E7D9A15323FEBDD470C2A2CF",
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        {/* Cloudflare Web Analytics — free forever, no cookies, no PII,
            no Google. Privacy-policy-aligned ("no GA by default").
            Single beacon (~7 KB defer-loaded). Tracks page views, unique
            visitors, referrers, country, device — but NOT outbound link
            clicks or file downloads (those are Plausible-only). For
            launch-stage analytics this is enough; we can layer
            event-level tracking later if needed.
            One token for both pettranslator.ai + app.pettranslator.ai
            so the same Cloudflare dashboard shows both subdomains. */}
        <script
          defer
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "4d51d6d7b6cd4407a557472f367fd630"}'
        />
      </head>
      <body>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-0C5Q1PW08V"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-0C5Q1PW08V');`}
        </Script>
        {/* Sitewide Schema.org graph — Organization + WebSite + WebApplication.
            Three entities, cross-referenced via @id, in one JSON-LD block.
            Google prefers a single @graph over multiple <script> blocks.

            The WebApplication node carries the Wikidata anchor
            (Q140167480 for PetTranslator.ai, Q140157373 for the founder).
            That anchor is what lets Google Knowledge Graph, ChatGPT,
            Claude, Perplexity, and Gemini resolve the brand name to a
            structured entity instead of treating it as ambiguous text —
            the strongest E-E-A-T signal we can ship without a Wikipedia
            article.

            SoftwareApplication + Offers schema still lives on /pricing
            because it's offer-specific (price, currency, availability).
            The WebApplication node here is the *identity* layer; the
            /pricing node is the *commerce* layer. They coexist. */}
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://pettranslator.ai/#organization",
                  name: "PetTranslator.ai",
                  url: "https://pettranslator.ai/",
                  logo: "https://pettranslator.ai/assets/icon-512.png",
                  email: "hello@pettranslator.ai",
                  description:
                    "Premium AI-powered behavioral analysis for dog and cat owners.",
                  founder: { "@id": "https://journal.elelaf.com/about/#reviewer-person" },
                },
                {
                  "@type": "WebSite",
                  "@id": "https://pettranslator.ai/#website",
                  url: "https://pettranslator.ai/",
                  name: "PetTranslator.ai",
                  publisher: { "@id": "https://pettranslator.ai/#organization" },
                  inLanguage: "en-US",
                },
                {
                  "@type": "WebApplication",
                  "@id": "https://pettranslator.ai/#application",
                  name: "PetTranslator.ai",
                  url: "https://pettranslator.ai/",
                  description:
                    "AI behavioral analysis for dog and cat owners. Upload a photo or short video to get observed markers, behavioral context, and an action plan.",
                  applicationCategory: "LifestyleApplication",
                  operatingSystem: "All",
                  foundingDate: "2026",
                  creator: { "@id": "https://journal.elelaf.com/about/#reviewer-person" },
                  // Compact AggregateOffer summarizing the 3 tiers at the
                  // identity layer. Detailed per-tier Offer schema lives
                  // on /pricing where it belongs commercially. The layout
                  // version unlocks pricing-snippet rich results across
                  // every page that mounts this graph.
                  offers: {
                    "@type": "AggregateOffer",
                    priceCurrency: "USD",
                    lowPrice: "0",
                    highPrice: "9.99",
                    offerCount: "3",
                    availability: "https://schema.org/InStock",
                    url: "https://pettranslator.ai/pricing",
                  },
                  // sameAs: Wikidata anchor + every owned social profile.
                  // Google Knowledge Graph reads this graph to merge the
                  // brand entity — each platform's profile cross-confirms
                  // the others. Ordering: Wikidata first (canonical),
                  // then social by audience size.
                  sameAs: [
                    "https://www.wikidata.org/wiki/Q140167480",
                    "https://www.linkedin.com/company/pettranslator-ai",
                    "https://x.com/Petranslatorai",
                    "https://www.facebook.com/Pettranslatorai/",
                    "https://www.pinterest.com/pettranslatorai/",
                    "https://pettranslatorai.substack.com/",
                    "https://www.quora.com/profile/Pet-Translator-Ai",
                    "https://www.reddit.com/user/Vegetable-Sherbet-14/",
                  ],
                },
                {
                  "@type": "Person",
                  "@id": "https://journal.elelaf.com/about/#reviewer-person",
                  name: "Khabir Uddin",
                  url: "https://journal.elelaf.com/about/",
                  sameAs: ["https://www.wikidata.org/wiki/Q140157373"],
                },
              ],
            }),
          }}
        />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
