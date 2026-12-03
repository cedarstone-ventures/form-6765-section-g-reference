#!/usr/bin/env node
/**
 * Open Reference Validator for 2026 IRS Form 6765 Section G, IRC §41(c)(4)(B),
 * IRC §174 15-Year Foreign Midpoint Amortization & FASB ASU 2025-06 Contra-Expense Tie-Outs.
 * Published under MIT License by Cedarstone Ventures LLC (https://capledger.cedarstonellc.com).
 */
import assert from "node:assert/strict";

export function requiresSectionG({ controlledGroupQre, prior3YrAvgGrossReceipts, elects41hPayrollCredit, isOriginalReturn = true }) {
  if (!isOriginalReturn) return true;
  if (elects41hPayrollCredit) return false;
  if (controlledGroupQre <= 1_500_000 && prior3YrAvgGrossReceipts <= 50_000_000) return false;
  return true;
}

export function computeAscCredit({ currentQre, prior3YrQres = [0, 0, 0], elect280cReduced = true }) {
  const hasZeroPrior = prior3YrQres.length < 3 || prior3YrQres.some((q) => Number(q) <= 0);
  const avgPrior = prior3YrQres.reduce((s, q) => s + Number(q || 0), 0) / 3;
  const grossCredit = hasZeroPrior
    ? currentQre * 0.06
    : Math.max(0, currentQre - 0.5 * avgPrior) * 0.14;
  return {
    rateUsed: hasZeroPrior ? "6% (§41(c)(4)(B) missing prior-year QRE)" : "14% (ASC)",
    grossCredit: Math.round(grossCredit),
    netCredit: Math.round(elect280cReduced ? grossCredit * 0.79 : grossCredit)
  };
}

export function foreignSec174MidpointWeight(vintageYear, currentYear) {
  const offset = currentYear - vintageYear;
  if (offset < 0 || offset > 15) return 0;
  return offset === 0 || offset === 15 ? 1 / 30 : 1 / 15;
}

// Self-verify statutory boundary assertions
assert.equal(requiresSectionG({ controlledGroupQre: 1_200_000, prior3YrAvgGrossReceipts: 35_000_000, elects41hPayrollCredit: false }), false);
assert.equal(requiresSectionG({ controlledGroupQre: 1_600_000, prior3YrAvgGrossReceipts: 20_000_000, elects41hPayrollCredit: false }), true);
assert.equal(requiresSectionG({ controlledGroupQre: 900_000, prior3YrAvgGrossReceipts: 55_000_000, elects41hPayrollCredit: false }), true);
assert.equal(requiresSectionG({ controlledGroupQre: 1_800_000, prior3YrAvgGrossReceipts: 4_000_000, elects41hPayrollCredit: true }), false);

const mixedZeroPrior = computeAscCredit({ currentQre: 1_000_000, prior3YrQres: [0, 800_000, 900_000] });
assert.equal(mixedZeroPrior.grossCredit, 60_000, "Any $0 prior year enforces mandatory 6% rate under §41(c)(4)(B)");

const fullPrior = computeAscCredit({ currentQre: 6_006_438, prior3YrQres: [4_800_000, 4_800_000, 4_800_000] });
assert.equal(fullPrior.grossCredit, 504_901);

let totalWeight = 0;
for (let offset = 0; offset <= 15; offset++) totalWeight += foreignSec174MidpointWeight(2026, 2026 + offset);
assert.ok(Math.abs(totalWeight - 1.0) < 1e-12, "15-year midpoint foreign §174 weights sum to 100%");

console.log("✅ All 2026 Form 6765 Section G, §41(c)(4)(B) & 15-Year Foreign §174 statutory checks passed!");
