# 2026 IRS Form 6765 Section G, IRC §174A & FASB ASU 2025-06 — Open Formula Reference

[![mcptry](https://mcptry.com/badge/io.github.cedarstone-ventures/capledger)](https://mcptry.com/servers/io.github.cedarstone-ventures/capledger)

A clean, zero-dependency computational reference and verification suite for U.S. software teams, Controllers, and CPAs reconciling engineering effort across:
1. **IRS Form 6765 Section G (TY 2026+):** `80% / Top-50` Business Component ranking (`Cols 49a–56`), small-filer exception screen (`≤ $1.5M` controlled-group QRE **and** `≤ $50M` prior 3-tax-year average annual gross receipts under `IRC §448(c)(3)`, or eligible `§41(h)` payroll credit election on an original return), `14%` ASC vs. mandatory `6%` rate (`IRC §41(c)(4)(B)` when any of the 3 prior tax years had `$0` QREs), and `§280C(c)` `79%` reduced-credit basis.
2. **IRC §174A Domestic Deduction vs. Foreign IRC §174 15-Year Amortization:** Exact midpoint amortization weights (`Year 1: 1/30`, `Years 2–15: 1/15`, `Year 16: 1/30`, summing strictly to `100.00%`).
3. **FASB ASU 2025-06 / ASC 350-40 Software Capitalization:** Management-authorization + probable-completion capitalization window (effective for annual periods beginning after Dec. 15, 2027; early adoption permitted) and balanced contra-expense GL journal entry (`Dr 17150 / Cr 60190`).

## Interactive Tools & Free Unlocked 8-Tab Excel Workbook
- **Browser-Local R&D Tax Credit & Fee Calculator (Zero Uploads):** https://capledger.cedarstonellc.com/calculator
- **Free Unlocked 8-Tab CPA Excel Audit Pack (.xlsx) & 12-Point 2026 Close Checklist (.pdf):** https://capledger.cedarstonellc.com/vault
- **Plain-English 2026 Statutory Guide:** https://capledger.cedarstonellc.com/guide
- **Zero-Egress Atlassian Forge Architecture (Jira Cloud):** https://capledger.cedarstonellc.com/security
- **Zero-Auth Remote MCP Server (Official MCP Registry):** https://capledger.cedarstonellc.com/mcp (`io.github.cedarstone-ventures/capledger`)

## Run the Deterministic Formula Verification Check
```bash
node verify_form6765_rules.mjs
```

## Non-CPA Boundary Notice
Published by **Cedarstone Ventures LLC** (Newark, NJ) as an open computational reference for software finance teams and licensed CPAs. Nothing in this repository constitutes legal, tax, or accounting advice.

## License
MIT
