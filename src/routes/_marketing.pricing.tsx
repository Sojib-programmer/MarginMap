import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { useState } from "react";

import { FaqBlock, PageHero } from "@/components/marketing";
import { Button } from "@/components/ui/button";
import { cadenceLabel, PRICING, priceLabel } from "@/lib/entitlements";
import { faqJsonLdScript, pageHead } from "@/lib/seo";

const FAQ = [
  {
    q: "Is there a free tier?",
    a: "Yes. Free early access is open now: 5 searches a day, up to 3 watchlists, 2 of the 3 marketplace sources, and — during early access — the reseller tools too: deal calculator, sourcing pipeline and CSV export. No card and no charge today.",
  },
  {
    q: "How is Pro priced?",
    a: "Pro is planned at $9.99 per seat monthly, or $99 a year, but paid plans are not open yet and payment comes later. Nothing is charged today. We never take a percentage of your margin — that would give us an incentive to make optimistic numbers look better than they are.",
  },
  {
    q: "What will Business add over Pro?",
    a: "Business is planned, not open yet: up to 5 seats with roles, unlimited watchlists and alerts, 1,000 API calls a month, 90-day history, PDF reports and a shared, append-only workspace activity log.",
  },
  {
    q: "Can I cancel at any time?",
    a: "There is nothing to cancel today: paid checkout is not open and no card is charged. When payment opens, the price, billing period and cancellation terms will be shown before any charge.",
  },
  {
    q: "Who can see my sourcing data?",
    a: "Records belong to a workspace, so other members of that workspace see them according to their role. We never sell your data or use it to build a public dataset.",
  },
];

export const Route = createFileRoute("/_marketing/pricing")({
  head: () => ({
    ...pageHead({
      path: "/pricing",
      title: "Pricing — Free early access, paid plans planned | MarginMap",
      description:
        "Free early access is open now, including reseller tools. Pro ($9.99/month planned) and Business are not open yet — payment comes later, no charge today.",
    }),
    scripts: faqJsonLdScript(FAQ),
  }),
  component: PricingPage,
});

function PricingPage() {
  const [interval, setInterval] = useState<"monthly" | "annual">("monthly");

  return (
    <>
      <PageHero
        kicker="Pricing"
        title="Free early access now. Paid plans later."
        lede="Join free today — reseller tools included during early access, no card, no charge. The paid tiers below are planned prices, not open yet; payment comes later. Never a cut of your margin."
      />

      <div className="mx-auto max-w-6xl px-4 py-14">
        <div
          className="inline-flex rounded-md border border-border p-1"
          role="group"
          aria-label="Billing interval"
        >
          {(["monthly", "annual"] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setInterval(option)}
              aria-pressed={interval === option}
              className={
                interval === option
                  ? "rounded-sm bg-primary px-3 py-1 text-xs font-medium text-primary-foreground"
                  : "rounded-sm px-3 py-1 text-xs font-medium text-muted-foreground"
              }
            >
              {option === "monthly" ? "Monthly" : "Annual"}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-4">
          {PRICING.map((t) => (
            <section
              key={t.id}
              className={
                t.highlight ? "panel border-border-strong p-6 ring-1 ring-primary/40" : "panel p-6"
              }
            >
              <h2 className="label-meta">
                {t.name}
                {t.id !== "free" ? " · planned — not open yet" : " · early access open"}
              </h2>
              <p className="num mt-2 text-3xl font-semibold tracking-tight">
                {priceLabel(t, interval)}
              </p>
              <p className="text-xs text-muted-foreground">
                {cadenceLabel(t, interval)}
                {interval === "annual" && t.annualSavingsPct
                  ? ` · save ${t.annualSavingsPct}%`
                  : ""}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t.tagline}</p>
              <ul className="mt-5 space-y-2">
                {t.features.map((f) => (
                  <li key={f} className="flex gap-2 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-verified" aria-hidden />
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>
              <Button asChild className="mt-6 w-full" variant={t.highlight ? "default" : "outline"}>
                <Link to="/join">Join free early access</Link>
              </Button>
            </section>
          ))}
        </div>

        <p className="mt-4 text-xs text-muted-foreground">
          Paid plans are planned, not open yet. Payment comes later — there is no checkout and no
          charge today. Early-access accounts keep the free reseller tools they signed up with.
        </p>

        <section className="mt-14 max-w-3xl">
          <h2 className="text-xl font-semibold tracking-tight">Pricing questions</h2>
          <div className="mt-4">
            <FaqBlock items={FAQ} />
          </div>
        </section>
      </div>
    </>
  );
}
