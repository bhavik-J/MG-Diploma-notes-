# Corporate Finance (MS2205) — Weeks 1–4 Study Guide

Weeks 1–4 of Corporate Finance build one idea: every asset (a deposit, a loan, a bond, a share) is worth the present value of its future cash flows at the return investors require. Each week below has a summary, what its graded assignment tested, and a short quiz, with the answer key at the end.

**Sources:** the lesson videos on the portal have no transcripts, so these notes come from the course's own activity assignments (every lesson in Weeks 1–4), the practice assignments, and your submitted graded assignments 1–4. The quizzes are new questions written for this guide; none are copied from the graded assignments.

## Formula sheet

| Use it for | Formula |
| --- | --- |
| Future value | FV = PV × (1 + r)^t |
| Present value | PV = FV ÷ (1 + r)^t |
| Rate from PV and FV | r = (FV/PV)^(1/t) − 1 |
| Rule of 72 | Years to double ≈ 72 ÷ rate% |
| Effective annual rate | EAR = (1 + APR/m)^m − 1 |
| PV of ordinary annuity | C × \[1 − (1 + r)^−n\] ÷ r |
| FV of ordinary annuity | C × \[(1 + r)^n − 1\] ÷ r |
| Annuity due | Ordinary annuity value × (1 + r) |
| Perpetuity / growing perpetuity | C ÷ r / C₁ ÷ (r − g) |
| Bond price | Coupon × annuity factor + Face ÷ (1 + r)^n |
| Current yield | Annual coupon ÷ price |
| Fisher (exact / approx.) | (1 + R) = (1 + r)(1 + h) / R ≈ r + h |
| Gordon growth model | P₀ = D₁ ÷ (r − g), with D₁ = D₀(1 + g) |
| P/E valuation | Price ≈ EPS × peer P/E |
| Enterprise value | Market cap + debt − cash |

## Week 1 — Foundations and the time value of money

Week 1 sets up what corporate finance is for (maximising shareholder wealth) and the single tool behind everything else in the course: moving money through time with compounding and discounting.

### Business forms and the finance function

- **Forms of business:** a sole proprietorship is simple but limited in raising capital; a partnership shares capital and expertise (suits professionals such as architects); companies (private and public limited) are incorporated under the Ministry of Corporate Affairs and can raise large capital.
- **Who does what:** the Board appoints the **CEO** to coordinate all functions. The **CFO** heads finance, usually with two arms: the **Treasurer** (cash management, arranging short- and long-term finance, investing surplus cash in short-term securities) and the **Controller** (accounting, reporting, tax, audit).
- **The three core decisions:**
  - **Capital budgeting** — long-term investments (plant, projects). Needs special care because the amounts are large, the commitment is long and future cash flows are uncertain.
  - **Capital structure** — the mix of debt and equity. Different sources carry different costs and risks.
  - **Working capital management** — day-to-day cash, inventory, receivables and payables. Example: longer customer credit (30 → 60 days) plus more inventory raises the working-capital requirement.

### Goals and markets

- The primary goal is **maximising shareholders' wealth** (the market value of equity), not sales, production or profit in a single year.
- **Primary market:** securities are issued for the first time (an IPO). **Secondary market:** existing securities trade between investors on an exchange.
- **Retained earnings** (profits kept instead of paid as dividends) are an internal source of finance.

### Time value of money

Money today is worth more than the same amount later, because it can be invested to earn a return. **Compounding** moves money forward; **discounting** brings it back to today.

```latex
FV = PV(1+r)^t \qquad PV = \frac{FV}{(1+r)^t}
```

- Example: ₹5,000 at 10% for 2 years → 5,000 × 1.1² = ₹6,050.
- **Discount rate** = the required rate of return: the minimum return an investor expects. A higher discount rate gives a lower present value.
- **Solving for r:** r = (FV/PV)^(1/t) − 1. ₹10,000 growing to ₹12,100 in 2 years → 10%.
- **Rule of 72:** years to double ≈ 72 ÷ rate (%). Doubling in 6 years → about 12%.
- **Comparing options:** convert both to the same date. ₹30,000 in 2 years at 8% is worth 30,000 ÷ 1.08² = ₹25,720 today, which beats ₹25,000 now.

### Multiple cash flows

Cash flows at different dates can only be added after moving them to the same point in time. FV at end of year 3 of ₹5,000, ₹7,000, ₹9,000 (years 1–3) at 10% = 5,000(1.1)² + 7,000(1.1) + 9,000.

- **Annuity:** equal cash flows at regular intervals for a fixed period. **Perpetuity:** equal cash flows forever. **Growing annuity:** payments rise at a constant rate g.

### EAR, APR and loan amortisation

A quoted (nominal) rate of 7% compounded quarterly means 7%/4 is credited each quarter. Because interest earns interest within the year, the **effective annual rate** is higher than the quoted rate, and it rises as compounding becomes more frequent.

```latex
EAR = \left(1 + \frac{APR}{m}\right)^m - 1
```

12% compounded monthly → (1.01)¹² − 1 = 12.68%.

An **EMI** is a fixed monthly payment that repays a loan over a set term. It is an ordinary annuity (equal payments at the end of each period). Early EMIs are mostly interest; the principal share grows each month.

### What Graded Assignment 1 tested

15 scenario questions (you scored 15/15). Roughly half were concepts: treasury vs controller duties, CEO vs CFO roles, the operating-cycle gap that drives working-capital needs (90-day customer credit vs 30-day supplier credit), spotting capital budgeting plus capital structure in one case, and wealth vs profit maximisation. The rest were TVM numbers: the change in PV when the discount rate moves from 8% to 12%, solving for the number of years or the rate from PV and FV, the PV of a perpetuity, and a lump sum needed today for a future target. One match-the-following paired TVM, ordinary annuity, perpetuity and growing annuity with their definitions.

### Week 1 quiz

1. Kavya can take ₹40,000 today or ₹48,000 in 3 years. Her required return is 7%. Which should she choose, and why?
2. A bank quotes 9% compounded monthly. What is the effective annual rate?
3. ₹2,000, ₹4,000 and ₹6,000 arrive at the end of years 1, 2 and 3. At 10%, what is their present value?
4. Using the Rule of 72, roughly how long does money take to double at 9%?
5. A firm extends customer credit from 45 to 90 days. Which of the three finance decisions does this belong to, and what happens to its funding need?
6. Selling shares you bought in an IPO on the NSE happens in which market?

## Week 2 — Annuities, perpetuities and bond valuation

Week 2 turns Week 1's single cash flows into formulas for regular streams, then uses them to price a bond: a coupon annuity plus a lump-sum repayment.

### Annuities and perpetuities

First ask two questions: is it a **present value** ("worth today", "maximum to invest", "corpus needed") or a **future value** ("accumulated", "available after the last deposit")? And are payments at the **end** (ordinary annuity) or the **beginning** (annuity due) of each period?

```latex
PV_{annuity} = C \cdot \frac{1 - (1+r)^{-n}}{r} \qquad FV_{annuity} = C \cdot \frac{(1+r)^n - 1}{r}
```

- **Annuity due** = ordinary annuity × (1 + r). Each payment gets one extra period of interest, so with a positive rate an annuity due is always worth more (PV and FV).
- **Sinking fund / required deposit:** rearrange the FV formula for C. Example: ₹10,00,000 in 8 years at 6% needs about ₹1,01,036 a year.
- **Retirement corpus:** PV of the withdrawals. ₹1,20,000 a year for 18 years at 8% needs about ₹11.25 lakh.
- **Monthly problems:** use r = APR/12 and n = months (e.g. 12% APR → 1% per month).

```latex
PV_{perpetuity} = \frac{C}{r} \qquad PV_{growing\ perpetuity} = \frac{C_1}{r - g}
```

### Bonds

A bond is a loan to the issuer. Bondholders get interest and their principal back. They do not get ownership or voting rights.

- **Face (par) value:** repaid at maturity. **Coupon rate:** fixed % of face value. **Coupon** = face × coupon rate (₹5,000 at 10% → ₹500 a year, plus ₹5,000 in the final year).
- **Price** = PV of the coupon annuity + PV of the face value, discounted at the market yield.

```latex
P = C \cdot \frac{1 - (1+r)^{-n}}{r} + \frac{F}{(1+r)^n}
```

- **Current yield** = annual coupon ÷ market price. ₹80 coupon on a ₹900 price → 8.89%.
- **The core rule:** when market yields rise, prices of existing bonds fall. The coupon never changes; the price adjusts until the old bond's yield matches new bonds.

| Coupon vs market rate | Bond trades at | Ordering of yields |
| --- | --- | --- |
| Coupon > market rate | Premium (above face) | Coupon > current yield > YTM |
| Coupon = market rate | Par (face value) | All equal |
| Coupon < market rate | Discount (below face) | Coupon < current yield < YTM |

### What Graded Assignment 2 tested

10 questions (you scored 10/10). Mostly calculation: FV of a lump sum, the annual deposit needed to reach a target, PV and FV of ordinary annuities, solving for the rate of return, and a monthly-deposit FV at 12% APR compounded monthly. The concept questions covered picking FV of an annuity due, current yield on a bond bought below par, a bond's cash-flow pattern, and which of two coupons gives the higher price at the same discount rate.

### Week 2 quiz

1. A contract pays ₹30,000 at the end of each year for 5 years. At 9%, what is it worth today?
2. Same contract, but each payment arrives at the start of the year. What is it worth today?
3. A company deposits ₹40,000 at the end of every year for 6 years at 8%. How much does it have after the last deposit?
4. A scholarship fund pays ₹12,000 a year forever, starting next year, at 8%. What must be invested today? What if the payments grow 3% a year?
5. A ₹5,00,000 loan at 12% APR is repaid in 36 equal monthly instalments. What is the EMI?
6. A ₹1,000 bond with a 7% annual coupon has 5 years left. The market requires 9%. What is its price, and is it at a premium or a discount?
7. A ₹1,000 bond with an 8% coupon trades at ₹1,040. What is its current yield? Is its YTM above or below 8%?

## Week 3 — Interest rate risk and the bond market

Week 3 explains why bond prices move: yields change with policy rates and inflation, and long, low-coupon bonds feel those changes most.

### Interest rate risk

- **Price and yield move in opposite directions.** If new bonds pay 11%, an old 9% bond only sells if its price falls far enough to give buyers 11%.
- **Longer maturity → more risk.** More of the bond's cash flows are far away and get discounted harder. A 15-year bond falls more than a 3-year bond for the same rate rise.
- **Lower coupon → more risk.** More of the value sits in the distant face-value payment.
- **To reduce interest-rate risk:** prefer shorter maturities and/or higher coupons. Long, low-coupon (or zero-coupon) bonds are the most sensitive.
- **Policy link:** when the RBI raises policy rates, market yields tend to rise and existing bond prices fall. Coupons and face values never change automatically.

### Yields and how they are quoted

- **Current yield** = coupon ÷ price. It ignores the gain or loss at maturity.
- **Yield to maturity (YTM)** = the single discount rate that makes the PV of all coupons plus face value equal the price. A bond bought below par has YTM > current yield > coupon, because it adds a capital gain at maturity.
- **Basis point (bp)** = 0.01 percentage point. +25 bp on 7.00% → 7.25%; −75 bp from 8.40% → 7.65%.
- **Yield curve:** yields plotted against maturity. Upward sloping (normal) means longer bonds currently yield more than shorter ones.
- **Benchmarks:** the US 10-year Treasury yield is watched globally as a reference for long-term borrowing costs and asset values.
- Read quotes carefully: ₹7.07 is a share price, while 7.07% on a bond is a coupon rate or yield.

### Bond market basics

- Bondholders are creditors. They have a right to interest and principal under the bond terms, but no vote for the Board. Unpaid principal stays a liability of the company.
- **Arrangers** structure a bond issue, coordinate participants and reach investors.

### Inflation and real returns (Fisher effect)

```latex
(1+R) = (1+r)(1+h) \qquad R \approx r + h
```

R = nominal rate, r = real rate, h = inflation. Example: 12% nominal with 7% inflation → real = 1.12 ÷ 1.07 − 1 = 4.67% (the shortcut gives 5%). If expected inflation rises, required nominal yields rise and existing bond prices fall.

### What Graded Assignment 3 tested

10 questions (you scored 10/10). Mostly reasoning about interest-rate risk: which bond is safest when rates are expected to rise, why a long bond falls more, strategies to cut exposure, and the rate → price → sensitivity chain for a long, low-coupon bond. It also asked why current yield can sit below YTM, a basis-point move, comparing real returns across two economies, and the Fisher effect on a bond's price. Two were calculations: a bond price with a required return above the coupon, and that bond's current yield.

### Week 3 quiz

1. Two ₹1,000 bonds pay 10% annual coupons and are priced at par. One has 3 years left, the other 10. Yields jump to 12%. What is each new price, and which fell more in percentage terms?
2. A bond yields 7.20%. It rises by 40 bp. What is the new yield?
3. A deposit pays 10% nominal. Inflation is 4%. What is the exact real return?
4. A 5-year ₹1,000 bond with a 9% coupon trades at ₹1,080. Rank its coupon rate, current yield and YTM from highest to lowest.
5. The yield curve is upward sloping. What does that tell you?
6. A ₹1,000 bond with an 8% annual coupon and 3 years left is valued at a 6% required return. What is its price?
7. You expect rates to rise. Which is the safer holding: a 15-year 5% bond or a 4-year 11% bond? Why?

## Week 4 — Stocks, IPOs and stock valuation

Week 4 moves from debt to equity: what a share gives you, how to read market data, how an IPO is priced, and the two valuation methods the course uses (dividend discount and P/E multiples).

### Equity shares and the stock market

- **Shareholder rights:** vote on specified matters and receive dividends *if declared*. There is no fixed dividend and no right to withdraw your money from the company. You exit by selling to someone else, or through a buyback where permitted. For unlisted shares, an exit is not guaranteed.
- **Pari passu:** new shares rank equally with existing shares of the same class.
- **Primary market** = the company issues new shares (IPO, raises money). **Secondary market** = investors trade existing shares on an exchange (NSE, BSE). The company gets nothing from secondary trades.
- **Angel investor:** an individual who funds an early-stage startup for an ownership stake and often mentors it.
- **Demat account:** holds securities electronically instead of as paper certificates (depositories: NSDL, CDSL). You still need a broker and trading account to trade.

### Reading stock information

| Measure | Formula | Quick example |
| --- | --- | --- |
| Market capitalisation | Shares outstanding × market price | 8 lakh × ₹150 = ₹12 crore |
| Book value of equity | Total assets − total liabilities | ₹50 cr − ₹32 cr = ₹18 cr |
| Enterprise value | Market cap + debt − cash | 500 + 100 − 40 = ₹560 cr |
| Trailing dividend yield | Last 12 months' dividends ÷ price | ₹8 ÷ ₹200 = 4% |
| Forward dividend yield | Expected next 12 months' dividends ÷ price | ₹10 ÷ ₹200 = 5% |
| Basic EPS | Earnings to equity ÷ weighted-average shares | ₹120 cr ÷ 20 cr = ₹6 |
| P/E ratio | Price ÷ EPS (trailing uses past EPS, forward uses forecast EPS) | ₹300 ÷ ₹15 = 20× |

**Trading volume** = the number of shares that changed hands in a session. It is not shares issued or the number of shareholders.

**Weighted-average shares:** weight each share count by the fraction of the year it was outstanding. Example: 20 crore for 6 months and 30 crore for 6 months → 25 crore.

### Initial public offers

- **Promoters** build the company and take it public. They do not guarantee investor profits.
- **Book building:** investors bid within a **price band** (floor to cap), and demand at each price is used to discover the issue price.
- **Premium** = issue price − face value (face ₹10, issue ₹150 → ₹140 premium). Issuing above face value is normal. It says nothing on its own about over- or under-pricing.
- Shares are offered to institutional, non-institutional and retail categories under allocation rules. This widens access but guarantees neither allotment nor profit.
- Exchange websites show the price band, lot size, dates and bid details for live IPOs.
- NSE cannot list on its own exchange because that would be a conflict of interest.
- Higher IPO valuations are supported by fundamentals such as market leadership and industry growth, not by hype or the number of applicants.

### Valuing a stock

**Dividend discount model (DDM).** A share is worth the PV of its future dividends.

```latex
P_0 = \frac{D}{r} \;\text{(zero growth)} \qquad P_0 = \frac{D_1}{r - g} = \frac{D_0(1+g)}{r - g} \;\text{(Gordon growth)}
```

- Watch D₀ vs D₁: "just paid" is D₀, so grow it one year first.
- A higher growth rate raises value. A higher required return lowers it (₹9 forever at 9% = ₹100; at 12% = ₹75).

**P/E multiples (comparable companies).** Price ≈ EPS × the average P/E of truly comparable firms.

- If an IPO's implied P/E is above its peers, the premium needs justifying through growth, profitability and risk.
- Peers with lower growth give a P/E that undervalues a fast-growing company. A higher P/E often reflects expected growth, but it guarantees nothing.

### What Graded Assignment 4 tested

9 questions (you scored 9/9). The concept questions covered exit routes for an angel investor in an unlisted startup, when a public issue is the right route, pari passu, and why one firm earns a higher P/E. The calculations covered trailing vs forward P/E, a comparable-company check of an IPO price, weighted-average shares → EPS → P/E, and Gordon growth from a dividend that was just paid.

### Week 4 quiz

1. A company has 50 lakh shares at ₹240, debt of ₹30 crore and cash of ₹10 crore. Find its market cap and enterprise value.
2. A share trades at ₹400. It paid ₹12 in dividends over the past year and expects to pay ₹14 next year. Find its trailing and forward dividend yields.
3. A company just paid a dividend of ₹5. Dividends grow 6% a year forever and investors require 14%. What is the share worth?
4. A share pays a constant ₹6 dividend forever. What is it worth at a 10% required return, and at 12%?
5. A company's EPS is ₹18 and comparable firms trade at 15× earnings. Its IPO price band is ₹280–₹300. What value does the comparable-company method give, and what does that suggest about the band?
6. A company earned ₹96 crore. It had 10 crore shares for the first 8 months and 16 crore shares for the last 4 months. Find the weighted-average shares and basic EPS.
7. An IPO has a face value of ₹5 and a price band of ₹450–₹480. What is the premium per share if it prices at the cap?
8. You buy shares from another investor on the BSE. Which market is this, and does the company receive any money?

Answer key

Try each quiz before reading these. Figures are rounded to the nearest rupee or 0.01%.

### Week 1

1. PV of ₹48,000 = 48,000 ÷ 1.07³ = **₹39,182**, which is less than ₹40,000. Take the ₹40,000 today.
2. EAR = (1 + 0.09/12)¹² − 1 = **9.38%**.
3. 2,000/1.1 + 4,000/1.1² + 6,000/1.1³ = 1,818 + 3,306 + 4,508 = **₹9,632**.
4. 72 ÷ 9 = **about 8 years**.
5. **Working capital management.** Cash is tied up in receivables for longer, so the working-capital requirement **rises**.
6. **Secondary market.** The IPO allotment itself was the primary market.

### Week 2

1. PV of ordinary annuity = 30,000 × \[1 − 1.09⁻⁵\] / 0.09 = **₹1,16,690**.
2. Annuity due = 1,16,690 × 1.09 = **₹1,27,192**.
3. FV of ordinary annuity = 40,000 × \[1.08⁶ − 1\] / 0.08 = **₹2,93,437**.
4. Level perpetuity: 12,000 ÷ 0.08 = **₹1,50,000**. Growing: 12,000 ÷ (0.08 − 0.03) = **₹2,40,000**.
5. r = 1% a month, n = 36: EMI = 5,00,000 × 0.01 / \[1 − 1.01⁻³⁶\] = **₹16,607** (total interest about ₹97,858).
6. 70 × \[1 − 1.09⁻⁵\]/0.09 + 1,000/1.09⁵ = **₹922**. This is a **discount**, because the coupon (7%) is below the market rate (9%).
7. Current yield = 80 ÷ 1,040 = **7.69%**. The bond is at a premium, so YTM is **below** the current yield, and both are below 8%.

### Week 3

1. 3-year: **₹952** (−4.8%). 10-year: **₹887** (−11.3%). The longer bond fell more.
2. 7.20% + 0.40 = **7.60%**.
3. 1.10 ÷ 1.04 − 1 = **5.77%** (the shortcut gives 6%).
4. Premium bond: **coupon 9% > current yield 8.33% > YTM ≈ 7.05%**.
5. Longer-maturity bonds currently offer **higher yields** than shorter ones.
6. 80 × \[1 − 1.06⁻³\]/0.06 + 1,000/1.06³ = **₹1,053** (a premium, since 8% > 6%).
7. **The 4-year 11% bond.** Shorter maturity and a higher coupon both mean lower price sensitivity to rate rises.

### Week 4

1. Market cap = 50 lakh × ₹240 = **₹120 crore**. EV = 120 + 30 − 10 = **₹140 crore**.
2. Trailing = 12 ÷ 400 = **3%**. Forward = 14 ÷ 400 = **3.5%**.
3. D₁ = 5 × 1.06 = 5.30. P = 5.30 ÷ (0.14 − 0.06) = **₹66.25**.
4. 6 ÷ 0.10 = **₹60**. 6 ÷ 0.12 = **₹50**.
5. 18 × 15 = **₹270**. The whole band sits above this, so the company must justify the premium with growth, profitability or lower risk.
6. Weighted shares = 10 × 8/12 + 16 × 4/12 = **12 crore**. EPS = 96 ÷ 12 = **₹8**.
7. 480 − 5 = **₹475** per share.
8. **Secondary market.** The company receives **nothing**; the money goes to the selling investor.
