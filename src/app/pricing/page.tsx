// Marketing-side pricing page. The actual checkout flow lives on the
// app subdomain (Stripe-powered). This page exists to rank for "pet
// behavior analysis pricing" queries, communicate the offer pre-signup,
// and feed AI search engines (ChatGPT/Perplexity/AI Overviews) the
// structured Offer + FAQ data they need to cite specific prices.
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  // Extended from "Pricing — Free, Premium, Pro" (46-char SERP title)
  // to a 44-char base that becomes ~63 chars after the template suffix
  // — moves into the 55–65 sweet spot Bing flagged. Adds the product
  // category ("AI behavioral analysis") so SERP listing qualifies
  // intent without needing to click.
  title: "Pricing — 3 plans for AI behavioral analysis",
  description:
    "3 free analyses. Premium $4.99/mo or $39.99/yr — 30/mo. Pro $9.99/mo or $79.99/yr — 75/mo, 15 pets, vet PDF, priority queue.",
  alternates: { canonical: "/pricing" },
};

const ORG_ID = "https://pettranslator.ai/#organization";
const APP_ID = "https://pettranslator.ai/#software";

// SoftwareApplication + 4 Offers + FAQPage + BreadcrumbList.
// Pro added as a 4th Offer (the existing 3 are Free + Premium monthly +
// Premium annual). All AI search engines + Google rich snippets pick
// this up directly.
const pricingSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": APP_ID,
      name: "PetTranslator.ai",
      applicationCategory: "LifestyleApplication",
      operatingSystem: "Web",
      url: "https://app.pettranslator.ai/",
      description:
        "Multimodal AI behavioral analysis for dog and cat owners. Upload a photo or short video for observed markers, behavioral context, and an owner action plan.",
      offers: [
        {
          "@type": "Offer",
          name: "Free — 3 behavioral analyses (lifetime)",
          price: "0.00",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          url: "https://app.pettranslator.ai/analyze",
        },
        {
          "@type": "Offer",
          name: "Premium — Monthly",
          price: "4.99",
          priceCurrency: "USD",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: "4.99",
            priceCurrency: "USD",
            billingDuration: "P1M",
            referenceQuantity: { "@type": "QuantitativeValue", value: 30, unitText: "analyses" },
          },
          availability: "https://schema.org/InStock",
          url: "https://app.pettranslator.ai/pricing",
        },
        {
          "@type": "Offer",
          name: "Premium — Annual (33% off)",
          price: "39.99",
          priceCurrency: "USD",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: "39.99",
            priceCurrency: "USD",
            billingDuration: "P1Y",
          },
          availability: "https://schema.org/InStock",
          url: "https://app.pettranslator.ai/pricing",
        },
        {
          "@type": "Offer",
          name: "Pro — Monthly",
          price: "9.99",
          priceCurrency: "USD",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: "9.99",
            priceCurrency: "USD",
            billingDuration: "P1M",
            referenceQuantity: { "@type": "QuantitativeValue", value: 75, unitText: "analyses" },
          },
          availability: "https://schema.org/InStock",
          url: "https://app.pettranslator.ai/pricing",
        },
        {
          "@type": "Offer",
          name: "Pro — Annual (33% off)",
          price: "79.99",
          priceCurrency: "USD",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: "79.99",
            priceCurrency: "USD",
            billingDuration: "P1Y",
          },
          availability: "https://schema.org/InStock",
          url: "https://app.pettranslator.ai/pricing",
        },
      ],
      publisher: { "@id": ORG_ID },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://pettranslator.ai/" },
        { "@type": "ListItem", position: 2, name: "Pricing", item: "https://pettranslator.ai/pricing" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What's the difference between Premium and Pro?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Premium ($4.99/mo or $39.99/yr) covers 30 behavioral analyses per month across up to 5 pet profiles and includes PDF exports. Pro ($9.99/mo or $79.99/yr) covers 75 analyses per month across up to 15 pet profiles, plus vet-ready PDF exports and a priority analysis queue. Pro is built for breeders, multi-pet households, fosters, and shelter volunteers.",
          },
        },
        {
          "@type": "Question",
          name: "How does PetTranslator's free tier work?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Try one guest photo without signing in. A free account includes three saved analyses for the lifetime of the account. The free analyses use the same AI reasoning as Premium and Pro; the tiers differ in volume, not in quality.",
          },
        },
        {
          "@type": "Question",
          name: "Can I cancel my subscription anytime?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. One click in your account settings cancels your subscription. You keep access through the end of the billing period you've already paid for. No questions asked.",
          },
        },
        {
          "@type": "Question",
          name: "Is there a refund if I'm not satisfied?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes — within 7 days of your first charge, email refund@pettranslator.ai and we'll refund in full. Applies to Premium and Pro.",
          },
        },
        {
          "@type": "Question",
          name: "Is my pet's photo used to train AI models?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. PetTranslator runs on Anthropic's API under enterprise privacy terms — your uploads are never used to train AI models.",
          },
        },
        {
          "@type": "Question",
          name: "Can I upgrade or downgrade between Premium and Pro?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Changes take effect on the next billing cycle. Upgrading from Premium to Pro gives you the higher analysis count immediately; downgrading from Pro to Premium happens at the end of your current paid period.",
          },
        },
      ],
    },
  ],
};

export default function PricingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingSchema) }}
      />

      <main className="mx-auto max-w-6xl px-6 py-12 sm:py-20">
        <nav className="label mb-4 flex gap-2 text-slate-soft" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-terra">Home</Link>
          <span>/</span>
          <span className="text-slate">Pricing</span>
        </nav>

        <p className="label mb-3">§ Pricing</p>
        <h1 className="mb-4">
          Read your pet, <em className="text-terra">properly</em>.
        </h1>
        <p className="text-slate text-lg max-w-prose mb-8">
          Try a photo without signing in. Create a free account for three saved analyses, including videos. Download one saved report as a PDF for $2.99 without a subscription. Premium and Pro include PDF exports.
        </p>

        <div className="grid sm:grid-cols-3 gap-6 mb-10">
          {/* FREE */}
          <div className="border border-rule rounded-3xl p-7 bg-paper-light flex flex-col">
            <h2 className="label mb-3 font-mono normal-case tracking-wider text-slate-soft">
              Free
            </h2>
            <div className="mb-6">
              <span className="font-serif text-4xl">$0</span>
              <span className="text-slate text-sm font-mono ml-1">/ forever</span>
            </div>
            <ul className="space-y-3 text-sm mb-8 flex-1">
              {[
                "3 behavioral analyses (lifetime)",
                "1 pet profile",
                "Full biometric markers report",
                "30-day result history",
                "Same AI model as paid tiers",
              ].map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <span className="text-terra font-mono text-xs mt-1">✓</span>
                  <span className="text-ink">{feat}</span>
                </li>
              ))}
            </ul>
            <a
              href="https://app.pettranslator.ai/analyze"
              className="btn btn-light w-full justify-center"
            >
              Try one photo free →
            </a>
          </div>

          {/* PREMIUM — recommended */}
          <div className="border-2 border-terra rounded-3xl p-7 bg-paper-light flex flex-col relative">
            <span className="absolute -top-3 left-7 inline-flex items-center bg-terra text-paper-light text-xs font-mono uppercase tracking-wider px-3 py-1 rounded-full">
              Premium
            </span>
            <h2 className="label mb-3 font-mono normal-case tracking-wider text-slate-soft">
              For consistent insight
            </h2>
            <div className="mb-2 flex items-baseline gap-1.5">
              <span className="font-serif text-4xl">$4.99</span>
              <span className="text-slate text-sm font-mono">/ month</span>
            </div>
            <p className="text-xs text-slate-soft font-mono mb-6">
              or $39.99/year — 33% discount, $3.33/mo equivalent
            </p>
            <ul className="space-y-3 text-sm mb-8 flex-1">
              {[
                "30 behavioral analyses per month",
                "Up to 5 pet profiles",
                "Vet-ready PDF exports",
                "Behavioral trends & journal",
                "30-day result history",
                "Same AI model as Free",
              ].map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <span className="text-terra font-mono text-xs mt-1">✓</span>
                  <span className="text-ink">{feat}</span>
                </li>
              ))}
            </ul>
            <a
              href="https://app.pettranslator.ai/pricing?intent=premium&interval=monthly"
              className="btn w-full justify-center"
            >
              Get Premium →
            </a>
            <p className="label mt-3 text-xs text-slate-soft">
              Monthly or annual · cancel anytime
            </p>
          </div>

          {/* PRO — power-user tier */}
          <div className="border border-rule rounded-3xl p-7 bg-paper-light flex flex-col">
            <h2 className="label mb-3 font-mono normal-case tracking-wider text-slate-soft">
              Pro
            </h2>
            <div className="mb-2 flex items-baseline gap-1.5">
              <span className="font-serif text-4xl">$9.99</span>
              <span className="text-slate text-sm font-mono">/ month</span>
            </div>
            <p className="text-xs text-slate-soft font-mono mb-6">
              or $79.99/year — 33% discount, $6.66/mo equivalent
            </p>
            <ul className="space-y-3 text-sm mb-8 flex-1">
              {[
                "75 behavioral analyses per month",
                "Up to 15 pet profiles",
                "Everything in Premium",
                "Priority analysis queue",
                "Vet-ready PDF exports",
              ].map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <span className="text-terra font-mono text-xs mt-1">✓</span>
                  <span className="text-ink">{feat}</span>
                </li>
              ))}
            </ul>
            <a
              href="https://app.pettranslator.ai/pricing?intent=pro&interval=monthly"
              className="btn btn-light w-full justify-center"
            >
              Get Pro →
            </a>
            <p className="label mt-3 text-xs text-slate-soft">
              Monthly or annual · cancel anytime
            </p>
          </div>
        </div>

        {/* The four-row trust strip — same FAQ surfaced via schema above */}
        <section className="border-t border-rule pt-8 grid sm:grid-cols-2 gap-x-8 gap-y-6 text-sm mb-12">
          <div>
            <h3 className="font-semibold mb-1">7-day refund window</h3>
            <p className="text-slate leading-relaxed">
              Email <a className="text-terra hover:underline" href="mailto:refund@pettranslator.ai">refund@pettranslator.ai</a> within 7 days of your first charge for a full refund.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-1">Cancel anytime, one click</h3>
            <p className="text-slate leading-relaxed">
              Cancel in your account settings. Access continues through the period you've already paid for — no clawback.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-1">Your data isn't training material</h3>
            <p className="text-slate leading-relaxed">
              Anthropic processes uploads under enterprise privacy terms — your content is never used to train AI models. Logs auto-purge.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-1">Same AI on every tier</h3>
            <p className="text-slate leading-relaxed">
              Free, Premium, and Pro use the same Claude Sonnet 4.6 model and prompt. The tiers differ in volume — never in reasoning quality.
            </p>
          </div>
        </section>

        {/* COMPARISON TABLE */}
        <section className="border-t border-rule pt-8 mb-12">
          <h2 className="label mb-5 font-mono normal-case tracking-wider text-slate-soft">
            What's actually different
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-rule text-left">
                  <th className="py-3 font-medium text-slate">Capability</th>
                  <th className="py-3 font-medium text-slate">Free</th>
                  <th className="py-3 font-medium text-terra">Premium</th>
                  <th className="py-3 font-medium text-ink">Pro</th>
                </tr>
              </thead>
              <tbody className="text-slate">
                {[
                  ["Analyses", "3 lifetime", "30 / month", "75 / month"],
                  ["Pet profiles", "1", "Up to 5", "Up to 15"],
                  ["AI model", "Sonnet 4.6", "Sonnet 4.6", "Sonnet 4.6"],
                  ["Biometric markers report", "Full", "Full", "Full"],
                  ["Owner action plan (Do/Avoid)", "Yes", "Yes", "Yes"],
                  ["Confidence calibration", "Yes", "Yes", "Yes"],
                  ["History retention", "30 days", "Unlimited", "Unlimited"],
                  ["Behavioral trends across uploads", "—", "Yes", "Yes"],
                  ["Vet-ready PDF export", "$2.99 each", "Included", "Included"],
                  ["Priority analysis queue", "—", "—", "Yes"],
                  ["Daily safety ceiling", "—", "10 / day", "25 / day"],
                  ["Billing", "—", "Monthly or Annual", "Monthly or Annual"],
                ].map(([label, free, prem, pro]) => (
                  <tr key={label} className="border-b border-rule/50">
                    <td className="py-3">{label}</td>
                    <td className="py-3">{free}</td>
                    <td className="py-3 text-ink">{prem}</td>
                    <td className="py-3 text-ink font-medium">{pro}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-soft font-mono">
          <Link href="/refund-policy" className="hover:text-terra">Refund policy</Link>
          <Link href="/terms" className="hover:text-terra">Terms</Link>
          <Link href="/privacy" className="hover:text-terra">Privacy</Link>
          <a href="mailto:hello@pettranslator.ai" className="hover:text-terra">hello@pettranslator.ai</a>
        </div>
      </main>
    </>
  );
}
