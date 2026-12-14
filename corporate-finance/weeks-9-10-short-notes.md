# Corporate Finance Weeks 9–10 — Short Notes

Returns, risk, diversification and CAPM. ★ = asked in a graded question.
Sources: "Returns, Risk & Diversification" slides, the instructor's return and portfolio-variance numericals, and the Week 9 and 10 graded assignments (reviewed). The course has no Week 11 content yet. Week 10's beta and CAPM part has no slides; it follows the assignment and standard theory.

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
