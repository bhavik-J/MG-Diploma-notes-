# Corporate Finance (MS2205) — Short Notes, Weeks 1–12

Quick revision. ★ = asked in a practice, graded or activity question. Detail is in the [full notes](full-notes-weeks-1-12.md).

**Contents**

- [Week 1 — Foundations and time value of money](#week-1--foundations-and-time-value-of-money)
- [Week 2 — Annuities and bonds](#week-2--annuities-and-bonds)
- [Week 3 — Interest-rate risk](#week-3--interest-rate-risk)
- [Week 4 — Stocks and valuation](#week-4--stocks-and-valuation)
- [Week 5 — Capital budgeting techniques](#week-5--capital-budgeting-techniques)
- [Week 6 — When techniques conflict, and relevant cash flows](#week-6--when-techniques-conflict-and-relevant-cash-flows)
- [Week 7 — Project free cash flow and bid price](#week-7--project-free-cash-flow-and-bid-price)
- [Week 8 — Measuring returns](#week-8--measuring-returns)
- [Week 9 — Returns on assets and diversification](#week-9--returns-on-assets-and-diversification)
- [Week 10 — Portfolio variance, systematic risk, beta and CAPM](#week-10--portfolio-variance-systematic-risk-beta-and-capm)
- [Week 11 — Cost of capital](#week-11--cost-of-capital)
- [Week 12](#week-12)

## Week 1 — Foundations and time value of money

- **Goal:** maximise **shareholder wealth**, not one year's profit.
- **Three decisions:** capital budgeting (what to buy), capital structure (debt vs equity), working capital (day to day).
- **CFO** → **Treasurer** (cash, funding) and **Controller** (accounts, tax, audit).
- **Primary market** = new issue, company gets money. **Secondary** = investors trade, company gets nothing.
- FV = PV(1 + r)^t · PV = FV ÷ (1 + r)^t · r = (FV/PV)^(1/t) − 1 · Rule of 72: years ≈ 72 ÷ r%.
- ★ Higher discount rate → lower PV.
- **EAR** = (1 + APR/m)^m − 1. 12% monthly → 12.68%.
- **EMI** = ordinary annuity: r = APR/12, n = months. Early EMIs are mostly interest.
- Add cash flows only after moving them to the **same date**.

## Week 2 — Annuities and bonds

- PV annuity = C[1 − (1 + r)^−n]/r · FV annuity = C[(1 + r)^n − 1]/r · **Annuity due** = ordinary × (1 + r).
- Perpetuity = C/r · Growing perpetuity = C₁/(r − g).
- ★ First ask: PV or FV? End or beginning of period?
- **Bond price** = PV of coupons + PV of face value, at the **market** yield.
- ★ Current yield = coupon ÷ price (80 ÷ 900 = 8.89%).

| Coupon vs market | Trades at | Order |
| --- | --- | --- |
| Higher | Premium | Coupon > current yield > YTM |
| Equal | Par | All equal |
| Lower | Discount | Coupon < current yield < YTM |

## Week 3 — Interest-rate risk

- ★ **Yields up → prices down.** The coupon never changes.
- ★ More risk: **longer maturity, lower coupon**. Rates expected to rise → hold short, high-coupon bonds.
- **YTM** = rate that makes PV of all flows = price. It includes gain or loss at maturity; current yield does not.
- 1 bp = 0.01%. Normal yield curve slopes up.
- **Fisher:** (1 + R) = (1 + r)(1 + h). 12% nominal, 7% inflation → 4.67% real (shortcut 5%).
- Bondholders = creditors: interest and principal, no vote.

## Week 4 — Stocks and valuation

| Measure | Formula |
| --- | --- |
| Market cap | Shares × price |
| Enterprise value | Market cap + debt − cash |
| EPS | Earnings ÷ **weighted-average** shares |
| P/E | Price ÷ EPS |
| Dividend yield | Dividend ÷ price (trailing = past, forward = expected) |

- ★ Weighted shares: 20 cr for 6 months + 30 cr for 6 months = 25 cr.
- **Gordon:** P₀ = D₁/(r − g). ★ "Just paid" = D₀ → grow it first. Zero growth: D/r.
- **P/E method:** price ≈ EPS × peer P/E. A higher P/E often means expected growth, not a guarantee.
- **IPO:** book building within a price band. Premium = issue price − face value. Pari passu = ranks equally.
- ★ Shareholders cannot withdraw money from the company; they sell to someone else.

## Week 5 — Capital budgeting techniques

*Example: −10,000; 2,000, 4,000, 3,000, 3,000, 10,000 at 10%.*

| Technique | Accept if | Example | Weakness |
| --- | --- | --- | --- |
| Payback | < target | 3 + 1,000/3,000 = 3.33 years | Ignores time value and later flows |
| **NPV** | > 0 | ₹5,636 | Needs a discount rate |
| IRR | > required return | About 26% | Misleads in Week 6 cases |
| PI | > 1 | 1.56 | Ignores size |

- PI = 1 + NPV ÷ investment. NPV = 0 → PI = 1 → IRR = required return.
- IRR by hand: r₁ + NPV₁/(NPV₁ − NPV₂) × (r₂ − r₁).
- Excel: `=NPV(rate, Year1:YearN) + Year0`.
- NPV is best for shareholder wealth, because it is in rupees.

## Week 6 — When techniques conflict, and relevant cash flows

**IRR pitfalls**

- Borrowing (+ then −): want a **low** IRR; NPV **rises** with r.
- ★ Signs change twice → up to two IRRs. Do not average; **use NPV**.

**Constraints**

| Situation | Do |
| --- | --- |
| Limited budget | Feasible **combination** with the highest **total NPV** (not PI ranking) |
| Mutually exclusive | Higher **NPV** |
| Unequal lives, repeated | Higher **EAA** = NPV ÷ PVAF |
| No discount rate | **Crossover rate** = IRR of (A − B) |
| Actual dates | `XIRR` |

**★ Six rules**

1. Ignore sunk costs (feasibility study).
2. Only incremental flows.
3. Include opportunity cost at **today's** value.
4. Include working capital, and recover it at the end.
5. Ignore interest: it is in the discount rate.
6. Include synergy (+) and cannibalisation (−).

## Week 7 — Project free cash flow and bid price

**FCF = OCF + capex flows + ΔNWC flows**

- **OCF = EBIT(1 − t) + depreciation.** EBIT = revenue − costs − depreciation. No interest.
- **After-tax salvage** = price − t × (price − book value). Book value 0 → price × (1 − t).
- **NWC:** up → outflow; down → inflow; all of it comes back at the end. Use the **change**, not the level.
- Releases NWC at the start → + at Year 0, **−** at the end.
- ★ Portal: outflows are entered as negatives.

*Automation: cost 1,00,000 over 5 years, savings 30,000, salvage 15,000, NWC 8,000, tax 25%, 10% → OCF 27,500; Year 0 −1,08,000; Year 5 46,750; NPV ₹8,199; IRR 12.71%.*

**Bid price (NPV = 0, backwards):** Year 0 → terminal flow → required OCF = (initial − PV terminal) ÷ PVAF → EBIT = (OCF − dep)/(1 − t) → sales = EBIT + dep + costs → ÷ units. GreenFleet: ₹29,856.62.

## Week 8 — Measuring returns

- **Investment** expects a future return; an **expense** is used up.
- **HPR** = (end − start + income) ÷ start.
- **Annualised** = (1 + HPR)^(12/months) − 1. ★ Compound; never just divide. 21% over 3 years → 6.56%, not 7%.
- ₹1,200 → ₹1,080 + ₹30 in 9 months → −7.5%, annualised −9.87%.
- Multiply per-share dividends by shares and monthly rent by months first.
- Several dated flows → `XIRR`.

## Week 9 — Returns on assets and diversification

**Four assets, four ways to earn**

| Asset | Return comes from | Main risk |
| --- | --- | --- |
| Bank deposit | Interest | Low market risk; rate, liquidity terms |
| Bond | Coupon + price change | Credit, interest-rate |
| Equity | Price gain + dividend (not guaranteed) | High volatility |
| Mutual fund | Change in NAV + distribution | Depends on holdings (Riskometer) |

**Deposits:** rate depends on tenure, size, bank's funding needs and competition, compounding, tax and withdrawal terms. Longest tenure is not always the highest rate. Small finance banks may pay more to attract funds. DICGC insures up to ₹5 lakh per depositor per bank (principal + interest).

**Bonds:** yields differ by maturity (positive yield curve: longer = higher), credit rating (AAA 7.0% < AA < A < BBB 9.0%), expected inflation and liquidity. Yield ≠ coupon rate. Types: corporate, G-Sec, SDL, T-bills (discount), Sovereign Gold Bonds, securitised debt. An FD is a deposit contract, not a traded bond.
- 1 basis point = 0.01%; 7.00% → 7.25% = 25 bps.
- Arbitrage: buy the same asset cheap (₹98) and sell it dear (₹100) → ₹2 before costs.

**Mutual funds:** large-, mid-, small-, flexi-cap; debt, hybrid, index, ETF. ★ Riskometer (Low → Very High, SEBI-mandated) shows the risk level, not a guaranteed return. "Very High" = bigger swings and possible losses.

**Return formulas**

- HPR = (Ending − Beginning + Income) / Beginning. ₹1,00,000 → ₹1,07,000 = 7%.
- Equity total return = (Sell − Buy + Dividend) / Buy. 10 shares ₹200 → ₹240 + ₹5 dividend = 20% + 2.5% = 22.5%.
- MF return = (End NAV − Start NAV + Distribution) / Start NAV. ₹20 → ₹23 = 15%.
- Annualised = (1 + HPR)^(12/months) − 1, or ^(365/days). 12% over 18 months → 7.85% a year.
- Property example: ₹40 L flat, rent ₹2.64 L, sold at ₹44 L after 15 months → 16.6% total, 13.08% a year.
- A return below one year annualises up; over several years it annualises down (60% over 7 years = 6.94% a year).

**Diversification** — combine assets that do not move together. Reduces company-specific risk, not market risk.

**★ Expected return and portfolio risk (scenario method)**

1. Expected return of each stock = Σ P × R.
2. Portfolio return in each scenario = w_A·R_A + w_B·R_B.
3. E(R_p) = Σ P × R_p.
4. Variance = Σ P × (R_p − E(R_p))² (use decimals).
5. SD = √variance.

Worked (70% X, 30% Y; good 0.7: 25%, −5%; poor 0.3: −15%, 40%):
E(X) = 13%, E(Y) = 8.5%; portfolio 16% (good), 1.5% (poor); E(R_p) = 11.65%; variance = 0.7(0.0435)² + 0.3(−0.1015)² = 0.00441525; SD = 6.64%.

★ Other graded answers: 60/40 P,Q → E(R_p) 14.8%, variance 0.007776, SD 8.82%. 40/60 R,S → E(R_p) 14.5%, variance 0.004225, SD 6.5%.

- ★ Enter variance as a decimal to enough places (0.00441525, not 0.0044 — that was marked wrong).
- ★ Variance 0.0225 → SD 15%. Same expected return: lower variance = less risky.
- ★ Actual ≠ expected return is normal: expected return is a probability-weighted average.

**Covariance and correlation**

- Cov = Σ P (R_A − E(R_A))(R_B − E(R_B)). ★ Positive = move together; ★ negative gives the biggest diversification benefit.
- Correlation ρ = Cov / (σ_A σ_B), from −1 to +1. Lower ρ = more risk reduction (−1 = maximum).
- **σ_p² = w_A²σ_A² + w_B²σ_B² + 2w_A w_B ρ σ_A σ_B.** Portfolio SD is not the weighted average of the SDs (unless ρ = +1).

## Week 10 — Portfolio variance, systematic risk, beta and CAPM

- ★ 60% A (σ 20%), 40% B (σ 10%), ρ = −0.5: 0.0144 + 0.0016 − 0.0048 = 0.0112 → σ_p = 10.58%.
- **Total risk = systematic (market, can't diversify away) + unsystematic (company-specific, diversifiable).** Only systematic risk is rewarded.
- **Beta** = sensitivity to the market. β = 1 moves with the market; ★ 0.8 less sensitive; ★ 1.6 more sensitive (not "always 1.6× the market"); risk-free β = 0.
- ★ Market falls 10%, β 1.4 → stock about −14%.
- ★ Portfolio beta = weighted average. 50/50 of 1.14 and 0.52 → 0.83. 40%×1.5 + 35%×0.8 + 25%×0 = 0.88 (< 1, less risky than the market).
- ★ Simple sensitivity check: stock HPR 15% vs market HPR 5% → more sensitive.
- **CAPM:** E(R) = R_f + β (R_m − R_f).
  - ★ Market risk premium = R_m − R_f = 14% − 6% = 8%.
  - ★ 5% + 0.7 × 8% = 10.6%. 8% + 1.2 × 7.5% = 17%.
- ★ **Security Market Line (SML)** plots expected return against beta (not SD). Stocks above the SML are undervalued; below, overvalued.
- **Variance matrix:** n assets → n² terms = n variances + (n² − n) covariances.
- **50/50, both SD 10%:** ρ = +1 → 10%; 0 → 7.1%; −1 → 0%.
- 60/40, SDs 20% and 15%, ρ 0.5 → variance 0.0252, SD 15.87%.
- **Beta = slope** of stock return on market return, not the intercept.
- **Two CAPM equations:** subtract them. β 1.4 → 15%, β 0.9 → 11.5% → premium 7%, R_f 5.2%, R_m 12.2%.
- **Valuation:** offers 13%, needs 14.8% → overvalued. Offers 12%, needs 10.6% → undervalued.

## Week 11 — Cost of capital

| Cost | Formula | Example |
| --- | --- | --- |
| Equity, DDM | D₁/P₀ + g | 3.15/50 + 5% = 11.3% |
| Equity, CAPM | R_f + β(R_m − R_f) | 6 + 1.2 × 5 = 12% |
| Debt, after tax | K_d(1 − T) | 10% × 0.8 = 8% |
| **WACC** | K_e·E/V + K_d(1 − T)·D/V | 14% × 0.6 + 8% × 0.4 = 11.6% |

- Use **D₁**. DDM fails with no dividend. Both estimates close → average.
- K_d = **YTM today**, not the coupon. Only debt gets the tax saving.
- Weights = **market values**. E = shares × price.
- WACC = hurdle rate for projects of **similar risk**.
- **Flotation:** raise = need ÷ (1 − f). Need 20, f 10% → **22.22**, not 22.
- f_A = (E/V)f_E + (D/V)f_D. Adjust the investment **or** the cost of equity, never both.
- **Galaxy:** WACC 12.3%, f_A 7.6%, investment 43.29, PV 6.5/0.123 = 52.85 → NPV **₹9.56 crore**.

## Week 12

No content on the course page. Corporate Finance ends at Week 11.
