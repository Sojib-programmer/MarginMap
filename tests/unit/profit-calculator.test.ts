import { describe, expect, it } from "vitest";

import { calculateProfit, type ProfitCalculatorInput } from "@/lib/profit-calculator";

const base: ProfitCalculatorInput = {
  salePrice: 180,
  shippingCharged: 12,
  purchaseCost: 100,
  shippingPaid: 10,
  packagingOther: 2,
  taxCollected: 0,
  marketplaceFeePct: 13.25,
  fixedFee: 0.3,
  promotedPct: 0,
  returnsReservePct: 0,
};

describe("calculateProfit", () => {
  it("computes true profit after fees and all seller costs", () => {
    const result = calculateProfit(base);
    expect(result.totalFees).toBeCloseTo(25.74, 2);
    expect(result.netPayout).toBeCloseTo(166.26, 2);
    expect(result.trueProfit).toBeCloseTo(54.26, 2);
    expect(result.marginPct).toBeCloseTo(28.26, 2);
    expect(result.roiPct).toBeCloseTo(48.45, 2);
    expect(result.breakEvenBuyPrice).toBeCloseTo(154.26, 2);
  });

  it("counts tax collected in the fee base only, never as revenue", () => {
    const withTax = calculateProfit({ ...base, taxCollected: 15 });
    const withoutTax = calculateProfit(base);
    expect(withTax.feeBase).toBe(207);
    expect(withTax.totalFees - withoutTax.totalFees).toBeCloseTo(15 * 0.1325, 6);
    expect(withTax.trueProfit).toBeLessThan(withoutTax.trueProfit);
  });

  it("applies promoted fees and a returns reserve", () => {
    const result = calculateProfit({ ...base, promotedPct: 2, returnsReservePct: 5 });
    expect(result.totalFees).toBeCloseTo(192 * 0.1525 + 0.3, 6);
    expect(result.returnsReserve).toBeCloseTo(9.6, 6);
    expect(result.trueProfit).toBeCloseTo(192 - result.totalFees - 9.6 - 112, 6);
  });

  it("break-even sale price really breaks even when plugged back in", () => {
    const input = { ...base, taxCollected: 8, promotedPct: 2, returnsReservePct: 5 };
    const { breakEvenSalePrice } = calculateProfit(input);
    expect(breakEvenSalePrice).not.toBeNull();
    const check = calculateProfit({ ...input, salePrice: breakEvenSalePrice ?? 0 });
    expect(check.trueProfit).toBeCloseTo(0, 6);
  });

  it("returns null break-even sale price when deductions reach 100%", () => {
    const result = calculateProfit({ ...base, marketplaceFeePct: 95, returnsReservePct: 5 });
    expect(result.breakEvenSalePrice).toBeNull();
  });

  it("sanitizes negative and non-finite inputs to zero", () => {
    const result = calculateProfit({
      ...base,
      salePrice: Number.NaN,
      purchaseCost: -50,
    });
    expect(result.totalCost).toBe(12);
    expect(Number.isFinite(result.trueProfit)).toBe(true);
  });
});
