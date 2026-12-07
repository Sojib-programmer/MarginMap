export interface ProfitCalculatorInput {
  salePrice: number;
  shippingCharged: number;
  purchaseCost: number;
  shippingPaid: number;
  packagingOther: number;
  /** Tax collected from the buyer. Counts in the fee base only; it is not revenue. */
  taxCollected: number;
  marketplaceFeePct: number;
  fixedFee: number;
  promotedPct: number;
  /** Reserve held back for returns, as a percentage of sale price + shipping charged. */
  returnsReservePct: number;
}

export type ProfitVerdict = "Buy" | "Watch" | "Pass";

export interface ProfitCalculatorResult {
  grossProceeds: number;
  feeBase: number;
  marketplaceFees: number;
  promotedFees: number;
  fixedFee: number;
  totalFees: number;
  returnsReserve: number;
  netPayout: number;
  totalCost: number;
  trueProfit: number;
  marginPct: number;
  roiPct: number;
  /** Highest purchase cost that still breaks even at the entered sale price. */
  breakEvenBuyPrice: number;
  /** Sale price needed to break even, or null when percentage deductions reach 100%. */
  breakEvenSalePrice: number | null;
  /** Verdict from entered numbers only; this is not sold-comps evidence. */
  verdict: ProfitVerdict;
  verdictReason: string;
}

const nonNegative = (value: number) => (Number.isFinite(value) && value > 0 ? value : 0);

export function calculateProfit(input: ProfitCalculatorInput): ProfitCalculatorResult {
  const salePrice = nonNegative(input.salePrice);
  const shippingCharged = nonNegative(input.shippingCharged);
  const purchaseCost = nonNegative(input.purchaseCost);
  const shippingPaid = nonNegative(input.shippingPaid);
  const packagingOther = nonNegative(input.packagingOther);
  const taxCollected = nonNegative(input.taxCollected);
  const fixedFee = nonNegative(input.fixedFee);
  const marketplaceRate = nonNegative(input.marketplaceFeePct) / 100;
  const promotedRate = nonNegative(input.promotedPct) / 100;
  const feeRate = marketplaceRate + promotedRate;
  const returnsRate = nonNegative(input.returnsReservePct) / 100;

  const grossProceeds = salePrice + shippingCharged;
  const feeBase = grossProceeds + taxCollected;
  const marketplaceFees = feeBase * marketplaceRate;
  const promotedFees = feeBase * promotedRate;
  const totalFees = marketplaceFees + promotedFees + fixedFee;
  const returnsReserve = grossProceeds * returnsRate;
  const netPayout = grossProceeds - totalFees - returnsReserve;
  const totalCost = purchaseCost + shippingPaid + packagingOther;
  const trueProfit = netPayout - totalCost;

  const keepRate = 1 - feeRate - returnsRate;
  const breakEvenSalePrice =
    keepRate > 1e-9
      ? (totalCost + fixedFee + taxCollected * feeRate) / keepRate - shippingCharged
      : null;

  const marginPct = grossProceeds > 0 ? (trueProfit / grossProceeds) * 100 : 0;
  const roiPct = totalCost > 0 ? (trueProfit / totalCost) * 100 : 0;
  const verdict: ProfitVerdict =
    trueProfit <= 0 ? "Pass" : marginPct >= 15 && roiPct >= 25 ? "Buy" : "Watch";
  const verdictReason =
    verdict === "Buy"
      ? "Profit clears 15% margin and 25% ROI on your entered numbers."
      : verdict === "Watch"
        ? "Profit is positive but thin against the 15% margin / 25% ROI bar."
        : "Entered numbers do not leave a profit after fees and costs.";

  return {
    grossProceeds,
    feeBase,
    marketplaceFees,
    promotedFees,
    fixedFee,
    totalFees,
    returnsReserve,
    netPayout,
    totalCost,
    trueProfit,
    marginPct,
    roiPct,
    breakEvenBuyPrice: netPayout - shippingPaid - packagingOther,
    breakEvenSalePrice,
    verdict,
    verdictReason,
  };
}
