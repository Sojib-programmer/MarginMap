import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

import { CTABand, PageHero } from "@/components/marketing";
import { calculateProfit } from "@/lib/profit-calculator";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/_marketing/fee-calculator")({
  head: () =>
    pageHead({
      path: "/fee-calculator",
      title: "Reselling Profit Calculator (eBay, Amazon, Shopify) — MarginMap",
      description:
        "Free reselling profit calculator: marketplace fees, promoted listings, shipping, packaging, tax and returns reserve — true profit, margin, ROI and break-even buy price. No sign-up.",
    }),
  component: FeeCalculatorPage,
});

interface MarketplacePreset {
  id: string;
  name: string;
  defaultRatePct: number;
  fixedFee: number;
  note: string;
}

const MARKETPLACES: MarketplacePreset[] = [
  {
    id: "ebay",
    name: "eBay",
    defaultRatePct: 13.6,
    fixedFee: 0.3,
    note: "Typical final value fee for most categories, plus a per-order fixed fee. Store subscriptions and category-specific rates differ.",
  },
  {
    id: "amazon",
    name: "Amazon",
    defaultRatePct: 15,
    fixedFee: 0,
    note: "Referral fees typically range from 8% to 15% by category. FBA fulfillment, storage, and closing fees are not included here.",
  },
  {
    id: "shopify",
    name: "Shopify",
    defaultRatePct: 2.9,
    fixedFee: 0.3,
    note: "Card processing on a typical plan. Shopify does not charge a referral fee, but the subscription itself and third-party payment surcharges are excluded.",
  },
];

const fmt = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });
const fmtPct = (n: number) => `${n.toFixed(1)}%`;

const inputCls =
  "w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary";

function MoneyField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block text-xs text-muted-foreground">
      {label}
      <input
        type="number"
        min="0"
        inputMode="decimal"
        className={inputCls}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

function ProfitCalculator() {
  const [presetId, setPresetId] = useState("ebay");
  const preset = MARKETPLACES.find((m) => m.id === presetId) as MarketplacePreset;
  const [salePrice, setSalePrice] = useState("180");
  const [shippingCharged, setShippingCharged] = useState("12");
  const [purchaseCost, setPurchaseCost] = useState("100");
  const [shippingPaid, setShippingPaid] = useState("10");
  const [packagingOther, setPackagingOther] = useState("2");
  const [taxCollected, setTaxCollected] = useState("0");
  const [ratePct, setRatePct] = useState("13.6");
  const [fixedFee, setFixedFee] = useState("0.3");
  const [promotedPct, setPromotedPct] = useState("0");
  const [returnsReservePct, setReturnsReservePct] = useState("0");

  const selectPreset = (next: MarketplacePreset) => {
    setPresetId(next.id);
    setRatePct(String(next.defaultRatePct));
    setFixedFee(String(next.fixedFee));
  };

  const numbers = {
    salePrice: parseFloat(salePrice) || 0,
    shippingCharged: parseFloat(shippingCharged) || 0,
    purchaseCost: parseFloat(purchaseCost) || 0,
    shippingPaid: parseFloat(shippingPaid) || 0,
    packagingOther: parseFloat(packagingOther) || 0,
    taxCollected: parseFloat(taxCollected) || 0,
    marketplaceFeePct: parseFloat(ratePct) || 0,
    fixedFee: parseFloat(fixedFee) || 0,
    promotedPct: parseFloat(promotedPct) || 0,
    returnsReservePct: parseFloat(returnsReservePct) || 0,
  };
  const result = calculateProfit(numbers);

  const outputs: { label: string; value: string; strong?: boolean }[] = [
    { label: "Total fees", value: fmt(result.totalFees) },
    { label: "Net payout", value: fmt(result.netPayout) },
    { label: "True profit", value: fmt(result.trueProfit), strong: true },
    { label: "Margin", value: fmtPct(result.marginPct) },
    { label: "ROI on cost", value: fmtPct(result.roiPct) },
    { label: "Break-even buy price", value: fmt(result.breakEvenBuyPrice) },
    {
      label: "Break-even sale price",
      value: result.breakEvenSalePrice === null ? "—" : fmt(result.breakEvenSalePrice),
    },
  ];

  const waterfall: { label: string; value: number; strong?: boolean }[] = [
    { label: "Sale price + shipping charged", value: result.grossProceeds },
    { label: "Marketplace fees", value: -result.marketplaceFees },
    { label: "Promoted listings", value: -result.promotedFees },
    { label: "Fixed per-order fee", value: -result.fixedFee },
    { label: "Returns reserve", value: -result.returnsReserve },
    { label: "Net payout", value: result.netPayout, strong: true },
    { label: "Purchase cost", value: -numbers.purchaseCost },
    { label: "Shipping you paid", value: -numbers.shippingPaid },
    { label: "Packaging / other", value: -numbers.packagingOther },
    { label: "True profit", value: result.trueProfit, strong: true },
  ];

  return (
    <section aria-labelledby="profit-calculator-heading" className="panel p-5">
      <h2 id="profit-calculator-heading" className="text-sm font-semibold">
        {preset.name} profit calculator
      </h2>
      <div
        className="mt-3 inline-flex rounded-md border border-border p-1"
        role="group"
        aria-label="Marketplace"
      >
        {MARKETPLACES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => selectPreset(m)}
            aria-pressed={presetId === m.id}
            className={
              presetId === m.id
                ? "rounded-sm bg-primary px-3 py-1 text-xs font-medium text-primary-foreground"
                : "rounded-sm px-3 py-1 text-xs font-medium text-muted-foreground"
            }
          >
            {m.name}
          </button>
        ))}
      </div>
      <p className="mt-2 text-xs text-muted-foreground">{preset.note}</p>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <MoneyField label="Sale price (USD)" value={salePrice} onChange={setSalePrice} />
        <MoneyField
          label="Shipping charged to buyer (USD)"
          value={shippingCharged}
          onChange={setShippingCharged}
        />
        <MoneyField label="Purchase cost (USD)" value={purchaseCost} onChange={setPurchaseCost} />
        <MoneyField
          label="Shipping you paid (USD)"
          value={shippingPaid}
          onChange={setShippingPaid}
        />
        <MoneyField
          label="Packaging / other costs (USD)"
          value={packagingOther}
          onChange={setPackagingOther}
        />
        <MoneyField
          label="Tax collected from buyer (USD, fee base only)"
          value={taxCollected}
          onChange={setTaxCollected}
        />
        <MoneyField label="Marketplace fee (%)" value={ratePct} onChange={setRatePct} />
        <MoneyField label="Fixed per-order fee (USD)" value={fixedFee} onChange={setFixedFee} />
        <MoneyField label="Promoted listings (%)" value={promotedPct} onChange={setPromotedPct} />
        <MoneyField
          label="Returns reserve (% of sale + shipping charged)"
          value={returnsReservePct}
          onChange={setReturnsReservePct}
        />
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-border pt-4 text-sm sm:grid-cols-3 lg:grid-cols-4">
        {outputs.map((o) => (
          <div key={o.label}>
            <dt className="label-meta">{o.label}</dt>
            <dd className={`num mt-1 font-semibold ${o.strong ? "text-primary" : ""}`}>
              {o.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-5 border-t border-border pt-4">
        <p className="text-sm">
          <span className="label-meta">Calculator verdict</span>{" "}
          <strong className="text-primary">{result.verdict}</strong>
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {result.verdictReason} From your entered numbers only — not sold-comps evidence.
        </p>
        <dl className="mt-3 space-y-1 text-sm">
          {waterfall.map((line) => (
            <div key={line.label} className="flex items-baseline justify-between gap-4">
              <dt className={line.strong ? "font-semibold" : "text-muted-foreground"}>
                {line.label}
              </dt>
              <dd className={`num ${line.strong ? "font-semibold text-primary" : ""}`}>
                {line.value < 0 ? `−${fmt(Math.abs(line.value))}` : fmt(line.value)}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        True profit is what remains after marketplace and promoted fees, your purchase cost,
        shipping you paid, packaging and a returns reserve. Tax collected from the buyer is not
        revenue — it only enlarges the amount fees are charged on.
      </p>
    </section>
  );
}

function FeeCalculatorPage() {
  return (
    <>
      <PageHero
        kicker="Free tool · no sign-up"
        title="Reselling profit calculator"
        lede="Check the real profit before you buy stock: sale price minus marketplace fees, promoted listings, shipping, packaging and returns. See margin, ROI and the highest buy price that still breaks even."
      />
      <div className="mx-auto max-w-4xl space-y-6 px-4 py-14">
        <ProfitCalculator />
        <p className="text-sm text-muted-foreground">
          Rates shown are typical published figures and change over time — verify against the
          marketplace's current rate card before making a buying decision. MarginMap adds landed
          cost, sold-comps analysis, and a Buy / Watch / Pass verdict per item. See{" "}
          <Link to="/marketplace-fees" className="text-primary underline-offset-2 hover:underline">
            how marketplace fees work
          </Link>{" "}
          or{" "}
          <Link to="/join" className="text-primary underline-offset-2 hover:underline">
            join free early access
          </Link>
          .
        </p>
      </div>
      <CTABand />
    </>
  );
}
