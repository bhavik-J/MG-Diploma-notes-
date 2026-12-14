# Corporate Finance Weeks 9–10 — Short Notes

Returns, risk, diversification and CAPM. ★ = asked in a graded question.
Sources: "Assets, Investment and Returns" and "Returns, Risk & Diversification" slides, the instructor's return and portfolio-variance numericals, the two Quiz 2 practice papers, and the Week 9 and 10 graded assignments (reviewed). The course has no Week 11 content yet. Week 10's beta and CAPM part has no slides; it follows the assignment and standard theory.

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

**Basics ("Assets, Investment and Returns" deck):** an expense is spending for current use; an investment commits money today for expected future benefits. Assets are tangible (physical) or financial (a claim or contract). Always identify the holding period before reading a return: 15% in 6 months beats 15% in 2 years.

**Return formulas**

- Absolute return = (Ending value − Initial investment + Income) / Initial investment × 100. ₹10,000 → ₹11,200 + ₹300 dividend = 15%. Held 18 months → (1.15)^(12/18) − 1 = 9.77% a year.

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

## Quiz 2 practice papers — question patterns

The two practice papers the instructor posted (Set 1 and Set 2) mostly test Weeks 5–8 capital budgeting, plus Week 9 returns. Each pattern below appears in both sets with different numbers. Answers are the instructor's unless marked *(checked)*, where I recomputed one that was missing or wrong.

| Pattern | Rule | Worked answer |
| --- | --- | --- |
| Payback period | Add inflows until the investment is recovered; fraction = amount still needed ÷ next year's inflow | ₹7,20,000; inflows 2.1, 2.4, 1.8, 1.5 L → 6.3 L after 3 yrs, 0.9/1.5 = 0.6 → **3.6 years** |
| Capital rationing, one period | Try every combination within budget (projects are indivisible); pick the highest total NPV | Budget ₹9 L, A 6/3.0, B 5/2.6, C 4/2.2, D 3/1.4 → **B + C, NPV ₹4.8 L** |
| Capital rationing, two periods | Each combination must fit **both** years' budgets; mutually exclusive projects can't go together | Year 0 ₹7 L / Year 1 ₹3 L → **B + D, NPV ₹3.9 L** (Set 1) |
| Multiple IRRs | Cash-flow signs change twice (−, +, −) → up to two IRRs | −1,000 / +2,300 / −1,320 → **10% and 20%** |
| Net working capital | ΔInventory + ΔReceivables − ΔPayables | 90,000 + 60,000 − 40,000 = **₹1,10,000** |
| Unequal lives (EAA) | EAA = NPV ÷ PV annuity factor for that machine's own life; pick the higher EAA | NPV 28,000 (3 yrs) vs 40,000 (5 yrs) at 8% → 10,864 vs 10,018 → **Machine A** |
| Operating cash flow | OCF = EBIT(1 − t) + Depreciation; ignore interest (it belongs to financing) | Sales 24 L − 9 L − 3 L − dep 2 L = 10 L; × 0.75 + 2 L = **₹9.5 L** |
| Initial investment | Opportunity cost of land at **market value** + machinery + installation + working capital; ignore sunk costs (last year's study) | 12 L land + 6 L + 0.4 L + 0.6 L = **₹19 L** |
| Replacement | New cost + installation − sale value of old machine today | 10 L + 1 L − 3 L = **₹8 L** |
| Full project NPV | Dep = cost ÷ life; OCF as above; after-tax salvage = salvage × (1 − t); terminal CF = after-tax salvage + WC back; NPV = OCF × PVAF + terminal × PVF − initial | Machinery 10 L, WC 1.2 L, revenue 8 L, costs 3.5 L, 4 yrs, salvage 2 L, 25%, 12% → OCF 4 L, terminal 2.7 L, **NPV ₹2,66,505** |
| Profitability index | PI = (Investment + NPV) ÷ Investment | A 5 L / 2 L → 1.40; B 4 L / 1.8 L → **1.45, B wins** |
| Bid price / max price | Maximum price = PV of inflows + PV of salvage (NPV = 0) | 1.5 L × 2.4869 + 40,000 × 0.7513 = **₹4,03,087** |
| Absolute return with dividends | (Sale + all dividends − purchase) ÷ purchase | 100 sh: buy ₹200, dividends ₹4 + ₹6, sell ₹230 → **20%** |
| Annualise a multi-year return | (1 + total)^(1/years) − 1 | 21% over 3 yrs → **6.56%** |

Corrections and gaps in the papers:
- Set 2 full NPV (machinery ₹7.2 L): OCF 2,94,375 × 3.1699 + 1,25,000 × 0.6830 − 8,00,000 = **₹2,18,514** *(checked; the paper says 1,91,000)*.
- Set 2 second full NPV (left unfinished): OCF ₹3,52,000, after-tax salvage ₹1,05,000, terminal ₹1,95,000 → NPV ≈ **₹1,43,053** *(checked)*.
- Set 2 rationing questions left blank *(checked)*: 7 L / 3 L budget → B + D, NPV ₹4.4 L; 8 L / 3 L → B + D, ₹4.6 L; ₹10 L budget → A + C, ₹5.3 L; ₹9 L budget → B + C + D, ₹5.0 L.
- Set 2 EAA: X 11,853 vs Y 11,674 → **X**; A 8,441 vs B 9,243 → **B**.
- Set 2 absolute return (120 shares): (21,600 + 1,200 − 18,000) ÷ 18,000 = **26.67%** (paper rounds to 26.69).
