# Corporate Finance (MS2205) — Full Notes, Weeks 1–12

Every concept with worked numbers. ★ = asked in a practice, graded or activity question. The course page has no Week 12 content; it ends at Week 11.

*Built from: course activity, practice and graded assignments (Weeks 1–4), lecture transcripts and assignments (Weeks 5–8), and lecture slides with the instructor's numericals (Weeks 9–11). Answers marked "worked out here" are not official.*

**Contents**

- [Week 1 — Foundations and the time value of money](#week-1--foundations-and-the-time-value-of-money)
- [Week 2 — Annuities, perpetuities and bond valuation](#week-2--annuities-perpetuities-and-bond-valuation)
- [Week 3 — Interest rate risk and the bond market](#week-3--interest-rate-risk-and-the-bond-market)
- [Week 4 — Stocks, IPOs and stock valuation](#week-4--stocks-ipos-and-stock-valuation)
- [Week 5 — Capital budgeting techniques](#week-5--capital-budgeting-techniques)
- [Week 6 — IRR pitfalls, constraints and relevant cash flows](#week-6--irr-pitfalls-constraints-and-relevant-cash-flows)
- [Week 7 — Project free cash flow and bid price](#week-7--project-free-cash-flow-and-bid-price)
- [Week 8 — Understanding investments and measuring returns](#week-8--understanding-investments-and-measuring-returns)
- [Week 9 — Returns on assets, risk and diversification](#week-9--returns-on-assets-risk-and-diversification)
- [Week 10 — Portfolio variance, beta and CAPM](#week-10--portfolio-variance-beta-and-capm)
- [Week 11 — Cost of capital](#week-11--cost-of-capital)
- [Week 12](#week-12)
- [Appendix A — Formula sheet](#appendix-a--formula-sheet)
- [Appendix B — Assignment traps and Week 7 graded solutions](#appendix-b--assignment-traps-and-week-7-graded-solutions)
- [Appendix C — Answer key to the Weeks 1–4 quizzes](#appendix-c--answer-key-to-the-weeks-14-quizzes)
- [Appendix D — Self-test for Weeks 5–8](#appendix-d--self-test-for-weeks-58)
- [Appendix E — Quiz 2 practice-paper patterns](#appendix-e--quiz-2-practice-paper-patterns)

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

15 scenario questions. Roughly half were concepts: treasury vs controller duties, CEO vs CFO roles, the operating-cycle gap that drives working-capital needs (90-day customer credit vs 30-day supplier credit), spotting capital budgeting plus capital structure in one case, and wealth vs profit maximisation. The rest were TVM numbers: the change in PV when the discount rate moves from 8% to 12%, solving for the number of years or the rate from PV and FV, the PV of a perpetuity, and a lump sum needed today for a future target. One match-the-following paired TVM, ordinary annuity, perpetuity and growing annuity with their definitions.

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

10 questions. Mostly calculation: FV of a lump sum, the annual deposit needed to reach a target, PV and FV of ordinary annuities, solving for the rate of return, and a monthly-deposit FV at 12% APR compounded monthly. The concept questions covered picking FV of an annuity due, current yield on a bond bought below par, a bond's cash-flow pattern, and which of two coupons gives the higher price at the same discount rate.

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

10 questions. Mostly reasoning about interest-rate risk: which bond is safest when rates are expected to rise, why a long bond falls more, strategies to cut exposure, and the rate → price → sensitivity chain for a long, low-coupon bond. It also asked why current yield can sit below YTM, a basis-point move, comparing real returns across two economies, and the Fisher effect on a bond's price. Two were calculations: a bond price with a required return above the coupon, and that bond's current yield.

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

9 questions. The concept questions covered exit routes for an angel investor in an unlisted startup, when a public issue is the right route, pari passu, and why one firm earns a higher P/E. The calculations covered trailing vs forward P/E, a comparable-company check of an IPO price, weighted-average shares → EPS → P/E, and Gordon growth from a dividend that was just paid.

### Week 4 quiz

1. A company has 50 lakh shares at ₹240, debt of ₹30 crore and cash of ₹10 crore. Find its market cap and enterprise value.
2. A share trades at ₹400. It paid ₹12 in dividends over the past year and expects to pay ₹14 next year. Find its trailing and forward dividend yields.
3. A company just paid a dividend of ₹5. Dividends grow 6% a year forever and investors require 14%. What is the share worth?
4. A share pays a constant ₹6 dividend forever. What is it worth at a 10% required return, and at 12%?
5. A company's EPS is ₹18 and comparable firms trade at 15× earnings. Its IPO price band is ₹280–₹300. What value does the comparable-company method give, and what does that suggest about the band?
6. A company earned ₹96 crore. It had 10 crore shares for the first 8 months and 16 crore shares for the last 4 months. Find the weighted-average shares and basic EPS.
7. An IPO has a face value of ₹5 and a price band of ₹450–₹480. What is the premium per share if it prices at the cap?
8. You buy shares from another investor on the BSE. Which market is this, and does the company receive any money?

## Week 5 — Capital budgeting techniques

### 5.0 Refresher from Weeks 1–2

**Time value of money (TVM).** ₹100 today is worth more than ₹100 next year, because today's money can be invested. So you cannot simply add cash flows from different years; first bring them to the same point in time.

**Present value (PV) of one future amount:** PV = CF ÷ (1 + r)^t

- CF = cash flow, r = discount rate per period, t = number of periods.
- Example: ₹4,000 received in Year 2 at 10% → 4,000 ÷ 1.1² = ₹3,305.79.
- 1 ÷ (1 + r)^t is called the **PV factor (PVF)**. At 15%, 3 years: 1 ÷ 1.15³ = 0.6575.

**Present value of an annuity** (the same amount every year for n years):

PV = CF × PVAF, where **PVAF = \[1 − (1 + r)^(−n)\] ÷ r**

- Example: PVAF at 10% for 4 years = 3.1699; at 12% for 4 years = 3.0373; at 15% for 3 years = 2.2832; at 20% for 4 years = 2.5887.
- Use it whenever a project gives an equal operating cash flow each year — it saves discounting year by year.

**Cash flows are assumed to arrive at the END of each year** (unless dates are given). The initial investment is at **Year 0** (today), so it is not discounted.

**Depreciation.** Spreading the cost of a long-lived asset over its life. **Straight-line:** (Cost − Residual value) ÷ Life. When the question says “depreciated to zero”, residual value = 0, so Depreciation = Cost ÷ Life. Depreciation is an accounting expense but **not a cash payment** — it matters only because it lowers taxable profit (the **depreciation tax shield** = Depreciation × tax rate).

**Book value** = Cost − total depreciation charged so far. A fully depreciated asset has book value 0.

**EBIT** = Earnings Before Interest and Tax = Revenue − Operating costs − Depreciation.

**Net working capital (NWC)** = Current assets − Current liabilities (inventory + receivables − payables). Money tied up in day-to-day operations; it comes back when the project ends.

**Required return / discount rate / hurdle rate / cost of capital** — in this course these all mean the minimum return the investors expect from the project; it is the r used for discounting.

### 5.1 What is capital budgeting?

**Definition.** Capital budgeting = evaluating **long-term investment proposals** (buying machinery, a new plant, a new production line, expansion) to decide whether they are financially worth doing. Other names used for the same thing: *capital expenditure (capex)* and *long-term investments*.

**Expense vs capital budgeting decision.** Routine spending (repairs, electricity, day-to-day running) is an operating expense. A large outlay whose benefits come over many years (e.g., ₹80 lakh production line lasting 10 years) needs capital budgeting analysis.

#### Why it matters (the professor's newspaper examples)

| Example | Investment | What it shows |
| --- | --- | --- |
| Stellantis (Jeep, Citroën) in India | ₹4,000 cr over 3 years; aims to triple market share by 2030 | Large, spread over years, strategic goals |
| Lam Research silicon plant | ₹10,000 cr | Investment flows in over several years |
| Vedanta Copper | \~$2.3 bn capex over 3–4 years, India + Saudi Arabia | Capex can span geographies; includes restarting a shut plant |
| Dorf Ketal / Trentar data centre park | ₹30,000 cr, 500 MW, Maharashtra | Needs land, government approvals and clearances |

**Common traits of capital budgeting projects**

- Very **large** investment.
- Spent over **several years** (in exam problems we simplify and put all of it at Year 0).
- Benefits arrive over **many future years**.
- Tied to **strategic goals**; a failure can even bring down the company.
- Involve uncertainty (demand, technology), regulation, government incentives and approvals.

**Exam-style judgement points (activity assignment):**

- Uncertain demand → evaluate cash flows under different demand **scenarios** and assess risk.
- Government tax incentive → first check that it is **legally available** and the project meets its conditions.
- Limited funds, two attractive options → compare cash flows, risks, strategic benefits and resource needs; don't pick by size or split money blindly.

#### The module plan

1. **Techniques** to decide if a project is worth investing in (Week 5–6): Payback, NPV, IRR, Profitability Index.
2. **How to estimate the cash flows** the techniques need (Week 6–7).

**Two standing assumptions:** (1) all costs are incurred at the start (Year 0); (2) each year's cash flow arrives at the end of that year.

#### Running example used in every Week 5 lecture

Initial investment ₹10,000; 5-year life; discount rate 10%.

| Year | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| Cash flow (₹) | −10,000 | 2,000 | 4,000 | 3,000 | 3,000 | 10,000 |

Results you will see below: Payback = 3.33 yrs, NPV = ₹5,636, IRR ≈ 26%, PI = 1.56.

### 5.2 Payback period

**Question it answers:** *How long does it take to recover the initial investment?* (answer is in **years**).

#### Method

1. Add up the cash inflows year by year (cumulative cash flow).
2. Find the year in which the cumulative total first reaches the investment.
3. Payback = years fully needed + (amount still to recover ÷ cash flow of the next year).

If inflows are equal every year: **Payback = Investment ÷ Annual cash inflow**.

#### Worked example (lecture)

| Year | Cash flow | Cumulative |
| --- | --- | --- |
| 1 | 2,000 | 2,000 |
| 2 | 4,000 | 6,000 |
| 3 | 3,000 | 9,000 |
| 4 | 3,000 | 12,000 ← crosses 10,000 |

After Year 3, ₹1,000 is still to be recovered; Year 4 gives ₹3,000, so we need 1,000/3,000 = 1/3 of a year. **Payback = 3.33 years.**

More practice (live-session sheet): ₹250 lakh with inflows 70, 90, 110, 100 → 70 + 90 = 160; remaining 90/110 = 0.82 → **2.82 yrs**. ₹400 lakh with 100, 130, 150, 200 → 3 + 20/200 = **3.10 yrs**. ₹6 lakh with 1.5, 2, 1.8, 1.5 lakh → 3 + 0.7/1.5 = **3.47 yrs**.

#### Decision rule

Set a **target (benchmark) payback**. Accept if project payback < target; reject otherwise. With a 3-year target the example (3.33) is rejected; with a 4-year target it is accepted.

#### Strengths

- **Very simple** — no discount rate needed; popular with small and medium businesses without strong finance teams (surveys: payback is the most widely used method by number of firms).
- Focuses on **liquidity / speed of recovery** — good for initial screening.
- For **short-duration projects** time value hardly matters (e.g., a street vendor who wants money back by evening), so payback is reasonable.
- Favours near-term cash flows → **conservative**; useful where technology changes fast (early recovery reduces exposure to obsolescence).

#### Limitations

- **Ignores the time value of money.**
- **Ignores cash flows after the payback point** — a project with a 4-year payback but huge later inflows can be rejected in favour of a 1-year payback project with less total value (Week 5 GA Q1).
- Example: A and B both cost ₹1,00,000 and give ₹50,000 a year; A for 3 years, B for 5 → same 2-year payback, yet B generates more.
- Doesn't measure value created.

**Discounted payback period** = payback computed on *discounted* cash flows; it fixes the time-value problem (named in the course but not tested in calculations, because it removes payback's simplicity).

### 5.3 NPV and IRR

#### NPV

**Idea:** NPV = present value of benefits − cost. “Net” = net of the initial investment.

**NPV = Σ CFₜ ÷ (1 + r)^t − Initial investment**

Worked example at 10%:

| Year | CF | PV = CF ÷ 1.1^t |
| --- | --- | --- |
| 1 | 2,000 | 1,818.18 |
| 2 | 4,000 | 3,305.79 |
| 3 | 3,000 | 2,253.94 |
| 4 | 3,000 | 2,049.04 |
| 5 | 10,000 | 6,209.21 |
| **Total PV** |  | **15,636.16** |

NPV = 15,636 − 10,000 = **₹5,636**.

**Decision rule:** NPV > 0 → accept (adds shareholder value); NPV < 0 → reject (destroys value). NPV = 0 → technically indifferent, but the professor argues **reject**, because management's goal is to *increase* shareholder value, not merely keep it unchanged (and if cash flows were estimated correctly, nothing has been left out).

**Strengths:** uses time value; uses **all** cash flows over the project's life; gives the **amount of value created** in rupees; the most robust/scientific method (preferred by large firms). **Weakness:** less simple — needs a discount rate and more calculation.

**NPV and the discount rate:** for a conventional project, a higher discount rate makes future inflows worth less, so **NPV falls** as r rises (initial investment doesn't change). Example: 10% → 5,636; 11% → 5,153; 12% → 4,691; 25% → 202. If an analyst finds NPV *rising* with r for a conventional project, recheck the calculation.

Quick checks from assignments:

- ₹20,000 cost, ₹12,000 for 2 years at 10%: 10,909 + 9,917 − 20,000 = **₹826**.
- ₹10,000 cost, ₹6,000 for 2 years at 10%: **₹413**.
- ₹5,000 cost, ₹2,000 for 3 years at 10%: 2,000 × 2.4869 − 5,000 = **−₹26**.

#### IRR

**Definition:** the discount rate at which **NPV = 0**. On a graph of NPV (y-axis) against discount rate (x-axis) — the **NPV profile** — the IRR is where the curve **cuts the x-axis**. It is the project's own percentage return.

In the lecture example, NPV keeps falling as r rises and becomes 0 at about **26%** → IRR ≈ 26%.

**Decision rule (conventional, independent project):** accept if IRR > required return; reject if IRR < required return. (IRR = required return ⇔ NPV = 0.)

**Why IRR is popular:** it is a percentage, which people understand intuitively; an NPV of ₹5,000 alone does not tell you whether you invested ₹500 or ₹5 million.

#### Finding IRR by hand: trial and error + interpolation

1. Compute NPV at a rate where it is positive (r₁, NPV₁).
2. Compute NPV at a slightly higher rate where it is negative (r₂, NPV₂).
3. **IRR ≈ r₁ + \[NPV₁ ÷ (NPV₁ − NPV₂)\] × (r₂ − r₁)** (NPV₂ is negative, so the denominator is the sum of the absolute values).

Worked: ₹600 lakh, inflows 150, 200, 250, 300. NPV @16% = +3.79; @17% = −9.50. IRR = 16% + 3.79/(3.79 + 9.50) × 1% = **16.29%**. Similarly ₹800 lakh with 200, 250, 300, 400 → +7.13 @14%, −11.09 @15% → **14.39%**; ₹1,000 lakh with 300, 350, 400, 450 → +1.98 @17%, −18.84 @18% → **17.10%**.

Simple case: ₹1,000 now, ₹600 at end of each of 2 years → NPV 200 @0%, 41 @10%, ≈0 @13.1%, −83 @20% → IRR ≈ 13.1%.

In Excel: `=IRR(range of cash flows incl. Year 0)`; `=NPV(rate, Year1:YearN) + Year0` (Excel's NPV discounts its first value by one period, so add Year 0 separately).

### 5.4 Profitability index and choosing a technique

**PI = PV of future cash inflows ÷ Initial investment** (benefits ÷ cost: value per rupee invested).

Relationship to NPV: PV of inflows = Investment + NPV, so **PI = 1 + NPV ÷ Investment** and **NPV = (PI − 1) × Investment**.

Lecture example: 15,636 ÷ 10,000 = **1.56**.

**Decision rule:** PI > 1 → accept (NPV > 0); PI = 1 → NPV = 0 (professor: reject); PI < 1 → reject.

Worked (assignments):

| Given | Working | Answer |
| --- | --- | --- |
| Investment 2,00,000; PV inflows 2,50,000 | 2.5 ÷ 2 | 1.25 |
| Investment 5,00,000; NPV 1,00,000 | (5 + 1) ÷ 5 | 1.20 |
| Investment 3,00,000; PVs 1,00,000 + 1,20,000 + 1,30,000 | 3.5 ÷ 3 | 1.17 |
| ₹1,00,000 now, ₹1,21,000 in 2 yrs, 10% | 1,21,000/1.21 = 1,00,000 → 1.00 | NPV = 0 |
| PI 0.90, investment 10,00,000 | NPV = (0.9 − 1) × 10 lakh | −₹1,00,000 |
| Investment 4,00,000, PI 1.15 | PV = 1.15 × 4 lakh | ₹4,60,000 |
| Machine ₹8 lakh, PV ₹9.6 lakh | 9.6/8 = 1.20 > 1 | Accept |

**Advantage:** helps **rank projects when funds are limited** (value per rupee). **Caution:** a higher PI does **not** guarantee the highest total NPV (see capital rationing, Week 6).

#### Which technique should you use?

| Technique | Answers | Unit |
| --- | --- | --- |
| Payback | How fast do I get my money back? | years |
| NPV | How much value does the project create? | ₹ |
| IRR | What % return does it earn? | % |
| PI | How much value per rupee invested? | ratio |

**“Choose the technique that answers the question you are asking.”** (If you ask a shopkeeper the price of a computer and he says “5 years”, the answer doesn't fit the question.) No single method is a holy grail. In practice all four are used: small firms / short projects / limited expertise → payback; large firms / long, capital-heavy projects → NPV, IRR, PI. When objectives are shareholder wealth, NPV is the final judge.

## Week 6 — IRR pitfalls, constraints and relevant cash flows

### 6.1 Drawbacks of IRR

IRR is the most popular method because it is a percentage, but it can mislead in two situations. (Recall: a **conventional** project = one initial outflow followed by inflows, i.e. the sign changes **once**: −, +, +, +.)

#### Pitfall 1 — IRR cannot tell lending from borrowing

| Year | Project A (lending / investing) | Project B (borrowing) |
| --- | --- | --- |
| 0 | −1,000 (pay now) | +1,000 (receive now) |
| 1 | +1,500 (receive) | −1,500 (repay) |
| IRR | 50% | 50% |
| NPV @10% | +364 | −364 |

Both have the same IRR, but the economic meaning is opposite:

- **Lending/investing:** you want the **highest** IRR, and NPV **falls** as the discount rate rises.
- **Borrowing:** you want the **lowest** IRR (cheapest loan), and NPV **rises** as the discount rate rises, because the PV of the future repayment shrinks.

Numerical checks from assignments:

- Borrow ₹10,000, repay ₹12,000 after 1 year (borrower's view: +10,000 − 12,000/(1+r)): NPV = −₹909.09 at 10% → ₹0 at 20%. NPV **increases** as r rises because the PV of the repayment falls.
- Borrow ₹10,000, repay ₹11,000: NPV = −₹476 at 5% → ₹0 at 10%.
- Lend ₹10,000 and get ₹12,100 after 2 years, or borrow ₹10,000 and repay ₹12,100: IRR is **10% for both** (1.1² = 1.21); prefer lending at 10% and borrowing at a lower rate.

**Lesson:** look at the sign of the first cash flow (who pays first) before applying “accept if IRR > r”.

#### Pitfall 2 — Unconventional cash flows → multiple IRRs

**Unconventional** = signs change more than once (−, +, −). Typical real case: **natural resource / mining projects** — invest (−), extract and earn (+), then spend to **restore the site** to its original condition at the end (−).

Lecture example: Year 0 = −60, Year 1 = +155, Year 2 = −100.

| Discount rate | 0% | 10% | 20% | 25% | 30% | 33⅓% | 40% |
| --- | --- | --- | --- | --- | --- | --- | --- |
| NPV | −5.00 | −1.74 | −0.28 | 0 | +0.06 | 0 | −0.31 |

NPV first **rises** with r, crosses zero, then falls and crosses zero again → **two IRRs: 25% and 33⅓%**. Both are mathematically correct, so there is no unique IRR and the IRR rule is ambiguous.

Other examples: (−100, +230, −132) and (−1,000, +2,300, −1,320) and (−3,000, +6,900, −3,960) each have IRRs of **10% and 20%**.

**Rules to remember**

- Each change in sign can add one IRR: the number of sign changes is the **maximum** possible number of positive IRRs (not a guarantee they all exist).
- Do **not** average the IRRs or pick one; do **not** conclude “no IRR”.
- Decide on **NPV at the required return** (e.g., two IRRs but NPV = +₹15,000 at 12% → accept, subject to other constraints).

### 6.2 Decisions under constraints

Two questions run through this section: what to do when **resources are limited**, and what to do when **techniques disagree** (conflict in ranking).

**Project types (know the words):**

- **Independent** — accepting one doesn't affect the others.
- **Mutually exclusive** — choosing one automatically rules out the other (two admission offers; two projects needing the same facility).
- **Indivisible** — must be taken whole; you cannot do 75% of a project.
- **Non-replicable** — each project can be done only once (you cannot do “five Project A’s”).

#### A. Capital rationing (limited budget)

Goal: choose the **feasible combination** of whole projects with the **highest total NPV** within the budget.

Lecture example, budget ₹10,00,000:

| Project | Investment | PI | NPV |
| --- | --- | --- | --- |
| A | 2,00,000 | 2.4 | 2,80,000 |
| B | 2,00,000 | 2.3 | 2,60,000 |
| C | 8,00,000 | 1.7 | 5,60,000 |
| D | 3,00,000 | 1.3 | 90,000 |
| E | 3,00,000 | 1.2 | 60,000 |

- **Ranking by PI:** A, B (4 lakh used) → C needs 8 lakh, only 6 left → skip → D, E. Total NPV = 2.8 + 2.6 + 0.9 + 0.6 = **₹6,90,000**.
- **Ranking by NPV:** C (8 lakh) + A (2 lakh) = 10 lakh. Total NPV = **₹8,40,000** ← better.

**Bottom line:** under capital rationing with indivisible projects, list the feasible combinations and pick the one with the **highest total NPV**. PI ranking is a good screen and works if projects were divisible with one budget, but it can leave money unused or miss the best bundle. IRR ranking has the same problem.

More practice:

| Budget | Projects (investment / NPV) | Best bundle |
| --- | --- | --- |
| ₹10 lakh | A 6/4.0, B 5/3.5, C 4/2.8, D 5/3.0 | A + C = 6.8 (beats B + D 6.5, B + C 6.3) |
| ₹100 lakh | A 100/60, B 50/35, C 50/34, D 40/25 | B + C = 69 |
| ₹100 lakh | A 60/45, B 50/32, C 50/31 | B + C = 63 (A alone 45) |
| ₹8 lakh | A 5/2.5, B 4/2.0, C 3/1.6, D 2/0.9 | A + C = 4.1 |
| ₹9 lakh | A 6/3.0, B 5/2.6, C 4/2.2, D 3/1.4 | B + C = 4.8 |
| ₹12 lakh; C mutually exclusive with A | A 7/4.0, B 5/3.2, C 6/3.8, D 5/3.1 | A + B = 7.2 |
| ₹20 lakh; A & B mutually exclusive | (from GA6) | B + C = 12 (8 + 12 lakh invested) |

**Two-period budgets** (practice paper): Year 0 budget ₹7 lakh, Year 1 budget ₹3 lakh; A and B mutually exclusive. A (4, —, NPV 2.0), B (5, —, 2.7), C (3, 2, 1.5), D (2, 1, 1.2). Check **both** years' budgets: B + D uses 7 and 1 → NPV **3.9** (best); A + C uses 7 and 2 → 3.5. Second version (budgets 8 and 2): B + D = **4.3**.

#### B. Mutually exclusive projects — when rankings conflict, use NPV

**(i) Size disparity** — different investment sizes, same life.

| At 10% | Project A | Project B |
| --- | --- | --- |
| Cash flows | −200 → +300 | −1,500 → +1,900 |
| PI | 1.364 | 1.152 |
| IRR | 50% | ≈27% |
| NPV | 72.73 | **227.27** |

PI and IRR favour A; NPV favours B. Choose **B** (more absolute value), assuming money is available. Same idea: A (100 → 150, IRR 50%, NPV 36.36) vs B (1,000 → 1,300, IRR 30%, NPV 181.82) → B. And A (inv 1 lakh, PV 1.3 lakh, PI 1.30, NPV 30k) vs B (inv 5 lakh, PV 6 lakh, PI 1.20, NPV 1 lakh) → **B**.

**(ii) Time disparity** — same investment, cash flows arrive at different times.

| At 10% | Project A | Project B |
| --- | --- | --- |
| Cash flows | −1,000, 100, 200, 2,000 | −1,000, 650, 650, 650 |
| PI | 1.759 | 1.616 |
| IRR | ≈35% | ≈43% |
| NPV | **758.83** | 616.45 |

IRR favours B (cash comes early); NPV favours A → choose **A**. Assignment version: ₹9,000 now → ₹10,000 in Year 1 (NPV 909) vs ₹12,100 in Year 2 (NPV 2,000) → the later, larger one.

**(iii) Unequal lives** — see C below.

Why NPV wins: it measures the **absolute increase in shareholder wealth** at the right discount rate. IRR and PI are relative measures and ignore scale.

#### C. Unequal lives — Equivalent Annual Annuity (EAA)

If two machines provide the **same service**, have different lives, and will be **replaced repeatedly**, comparing NPVs directly is unfair (the longer one earns over more years). Convert each NPV into an equal yearly amount:

**EAA = NPV ÷ PVAF(r, n) = NPV × r ÷ \[1 − (1 + r)^(−n)\]** → choose the **higher EAA**.

Lecture example (cost ₹1,000 each, r = 10%):

|  | Project A | Project B |
| --- | --- | --- |
| Cash flows | 500 for 3 years | 300 for 6 years |
| PI / IRR | 1.243 / 23% | 1.306 / 20% |
| NPV | 243.43 | 306.58 |
| PVAF | 2.4869 | 4.3553 |
| **EAA** | **97.89** | 70.39 |

B has the higher NPV, but A creates more value **per year** → choose **A**.

More: NPV 27,355 (3 yrs) / 2.4869 = **11,000** vs 37,908 (5 yrs) / 3.7908 = 10,000 → A. NPV 18,182 / 1.7355 = **10,477** vs 31,699 / 3.1699 = 10,000 → A. NPV 30,000 / 3.1699 = **9,464** vs 36,000 / 4.3553 = 8,266 → A. NPV 28,000 / 2.5771 = **10,865** vs 40,000 / 3.9927 = 10,018 → A. NPV 24,868 / 2.4868 = **10,000**.

#### D. No discount rate given — the crossover rate

Two mutually exclusive projects, each ₹100:

| r | NPV A (50, 40, 40, 30) | NPV B (20, 40, 50, 60) |
| --- | --- | --- |
| 0% | 60.00 | 70.00 |
| 5% | 43.13 | 47.88 |
| 10% | 29.06 | 29.79 |
| 15% | 17.18 | 14.82 |
| 20% | 7.06 | 2.31 |
| 25% | −1.63 | −8.22 |

IRR A = 24%, IRR B = 21%. The NPV lines cross at the **crossover rate**. Find it exactly as the **IRR of the difference in cash flows (A − B)**: (0, +30, 0, −10, −30) → **11.07%**.

- r < 11.07% → B has the higher NPV → choose **B** (its cash comes later, which matters less at low rates).
- r > 11.07% → choose **A**.

#### E. Cash flows on actual dates — XIRR

When cash flows come on specific dates (not neat year-ends), IRR's “one year between flows” assumption fails. Use Excel **`=XIRR(values, dates)`** — it gives an annualised rate.

- −₹2,500 on 20 Oct 2026; +1,245 on 15 Aug 2027; +789 on 1 Feb 2028; +889 on 20 May 2028; +1,450 on 23 Dec 2028 → **XIRR = 46.94%**.

By hand: convert each date to years from the start (days ÷ 365) and use t in (1 + r)^t, then interpolate. Example: −₹2,000 on 1 Jan 2026; +900 after 273 days (0.74 yr); +800 after 455 days (1.24 yr); +700 after 730 days (2 yr). NPV @15% = +12.06, @16% = −9.48 → IRR = 15% + 12.06/(12.06 + 9.48) = **15.56%**. Second example (−3,000; +1,000 at 181 days, +1,200 at 365, +1,500 at 638): NPV @20% = +4.21 → IRR ≈ **20.15%**.

### 6.3 The six rules of relevant cash flows

In real life nobody hands you the cash flows; you estimate them from the project's features. The guiding question: **“Would this cash flow be different if we did NOT take the project?”** Only cash flows that change are relevant (**incremental**).

| # | Rule | Meaning | Example |
| --- | --- | --- | --- |
| 1 | **Ignore sunk costs** | Already spent; can't be recovered; won't change whatever you decide | Market research / feasibility study / test-marketing / prototype done earlier; coaching fees once results are out |
| 2 | **Only incremental cash flows** | Count only costs/revenues that change because of the project | CEO already on salary spends time on the new project → no extra cost; rent of premises already paid → don't allocate it; allocated overheads that don't change → exclude |
| 3 | **Include opportunity costs** | Value of the best alternative given up by using a resource you already own | Warehouse that could be rented out → lost rent is a cost; land that could be sold for ₹12 lakh → opportunity cost = **current** value ₹12 lakh (not the old purchase price ₹5 lakh) |
| 4 | **Include working capital** | Investment in NWC is a cash outflow at the start; it is **recovered** (inflow) at the end | ₹4 lakh NWC → −4 lakh at Year 0, +4 lakh in the final year. Ignoring the recovery violates the “all relevant cash flows” principle |
| 5 | **Ignore financing cash flows** | Loan proceeds, interest and repayments are left out; the cost of financing is already in the **discount rate** (WACC) | Counting interest *and* discounting at WACC would double-count |
| 6 | **Include synergies and cannibalisation** | Effects on the firm's other products | New toothpaste → more toothbrush sales (synergy, add +); new toothpaste eats into the old one's sales (cannibalisation, deduct −) |

**Also:** always use **after-tax** cash flows.

Quick application (practice/activity):

- Feasibility study ₹2 lakh last year + new investment ₹10 lakh → initial investment = **₹10 lakh**.
- Machinery ₹20 lakh + feasibility study ₹2 lakh + land saleable for ₹6 lakh + NWC ₹3 lakh → 20 + 6 + 3 = **₹29 lakh**.
- Feasibility ₹30,000 (ignore); land bought for 4 lakh, now worth 12 lakh; machinery 6 lakh + installation 40,000; NWC 60,000 → 12 + 6.4 + 0.6 = **₹19 lakh**.
- Market research ₹50,000 (ignore); land now worth 18 lakh; machinery 7.5 lakh + installation 50,000; NWC 1 lakh → **₹27 lakh**.
- Prototype already developed + lost sales of an existing product + warehouse that could be rented → exclude prototype, include lost sales and the forgone rent.
- **Replacement decision:** initial net investment = new machine + installation − sale value of the old machine. ₹10 lakh + 1 lakh − 3 lakh = **₹8 lakh**; ₹12 lakh + 0.8 lakh − 2.5 lakh = **₹10.3 lakh**. Relevant annual flow = the **additional** cash inflows only.

## Week 7 — Project free cash flow and bid price

### 7.1 The logic in plain words

The idea behind all of Week 7 is one question: **does this project put more money in the company's pocket than it costs, once you account for timing?** To answer that with NPV you need the project's cash flows year by year. Week 7 is about building those cash flows correctly. Everything else follows from that.

Running example throughout — Company X from the Week 7 graded assignment: equipment ₹1,00,000, saves ₹30,000 a year for 5 years, sold for ₹15,000 at the end, needs ₹8,000 of working capital, tax 25%, discount rate 10%.

#### Why cash, and not profit?

Accounting profit and cash are different. NPV discounts **cash** because only cash can be reinvested, spent or paid to shareholders. Profit differs from cash in two ways that matter here:

- **Depreciation** is subtracted from profit, but no cash leaves that year. The cash left once, when you bought the machine.
- **Working capital** (stock, money customers owe you) uses up cash but never shows up as an expense in profit.

So we start from profit and fix these differences. That's why the formulas look the way they do.

#### The three parts of Project Free Cash Flow

**Project FCF = Operating Cash Flow + Capex cash flows + Working-capital cash flows**

| Part | The question it answers |
| --- | --- |
| **OCF** | How much cash does running the project bring in each year? |
| **Capex** | What do we pay for long-term assets, and what do we get back when we sell them? |
| **Change in working capital** | How much cash gets stuck in day-to-day operations, and when does it come back? |

#### Operating Cash Flow (OCF)

**OCF = EBIT × (1 − tax rate) + Depreciation**

Building it step by step for Company X:

| Step | Amount | Why this step |
| --- | --- | --- |
| Savings | 30,000 | Saving a cost is as good as earning extra revenue |
| − Depreciation (1,00,000 ÷ 5) | 20,000 | The tax office lets you deduct it, so it lowers your tax |
| = EBIT | 10,000 | The profit the tax is calculated on |
| − Tax @ 25% | 2,500 | Tax is real cash paid |
| = Net income | 7,500 |  |
| + Depreciation back | 20,000 | It was never a cash payment, so undo the subtraction |
| **= OCF** | **27,500** |  |

**Why subtract depreciation and then add it back?** You subtract it **only to calculate the tax correctly**. Once the tax is known, you add it back because no cash actually left. The net effect is that depreciation **reduces your tax bill**:

- Without depreciation, tax = 30,000 × 25% = 7,500.
- With depreciation, tax = 2,500.
- You saved **₹5,000** of tax. This is the **depreciation tax shield** = Depreciation × tax rate = 20,000 × 25%.

The same OCF written another way shows this clearly:

**OCF = (Revenue − Cash costs) × (1 − t) + Depreciation × t**

= 30,000 × 0.75 + 20,000 × 0.25 = 22,500 + 5,000 = **27,500** ✓

The first part is your after-tax earnings; the second is the tax you saved thanks to depreciation.

**Why is interest NOT subtracted?** Because the cost of borrowing is already built into the **discount rate** (the 10%). If you subtracted interest from the cash flows *and* discounted at a rate that includes borrowing costs, you'd count the cost of money twice. So tax is calculated on EBIT, not on profit after interest. The rule: **ignore financing cash flows** (loans taken, interest, repayments).

#### Capex cash flows

**At the start (Year 0):** the cost of the asset, including installation, transport and any setup. It's money leaving, so it's **negative**: −1,00,000.

**Opportunity cost:** if the project uses something you already own that you could otherwise sell (land, a warehouse), count its **current sale value** as a cost at Year 0. Using it for the project means giving up that money. If you get it back at the end, add it back as an inflow in the last year.

**At the end — after-tax salvage value:**

**After-tax salvage = Sale price − Tax × (Sale price − Book value)**

Why is only part of the sale price taxed? **Book value** = cost − all the depreciation already deducted. Depreciation assumed the machine lost value. If you sell it for more than its book value, you deducted too much depreciation earlier and paid too little tax. The tax office takes that tax back on the **gain over book value**.

- Company X depreciates the machine to zero, so book value = 0 and the whole ₹15,000 is a gain.
- Tax = 15,000 × 25% = 3,750, so you keep **11,250**.
- If book value had been ₹5,000, only the 10,000 gain would be taxed: 15,000 − 2,500 = 12,500 kept.

You don't count depreciation again here. It is just the accounting spread of the original capex, and the cash already left at Year 0.

#### Working capital — the part most people find confusing

**Working capital = stock + money customers owe you − money you owe suppliers.**

A running business always has cash tied up like this. Before you can sell anything you have to buy raw materials, and customers often pay later.

**Why it's a cash outflow even though it's not an expense:** the ₹8,000 isn't spent or lost. It's **stuck**. It sits on your shelves as stock instead of in your bank account, and cash you can't use has a cost (time value of money). So when you put money into working capital it counts as **outflow (−)**, and when you get it back it counts as **inflow (+)**.

**Why the change, not the level?** Only new cash going in or out matters. If you need ₹10,000 in Year 1 and still ₹10,000 in Year 2, no new cash moved in Year 2.

**Cash flow from working capital = −(this year's level − last year's level)**

Lecture example:

| Year | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| Level needed | 10,000 | 10,000 | 16,320 | 24,970 | 21,220 | 0 |
| Cash flow | −10,000 | 0 | −6,320 | −8,650 | +3,750 | +21,220 |

- Level goes **up**, so you put more cash in: **−**.
- Level goes **down**, so cash is released: **+**.
- At the end the project stops, so you sell off the stock, collect what's owed, and **everything comes back**: **+**.
- The flows always **add up to zero**. You get all of it back, but later, and that delay is why it still reduces NPV.

**The reversed case (Company B):** an efficient system lets you hold *less* stock, so cash is **released at Year 0 (+30,000)**. When the project ends you lose that efficiency and have to put the money back (**−30,000**). Same logic, opposite signs.

#### What to count and what to ignore — one test

For every item ask: **“Would this cash flow happen differently if we did NOT take the project?”**

| Item | Count it? | Why |
| --- | --- | --- |
| Feasibility study / market research already done | ❌ | **Sunk cost**: the money is gone whatever you decide |
| Land you own that could be sold | ✅ at today's value | **Opportunity cost**: you give up that sale |
| CEO's salary, existing rent | ❌ | Paid anyway, so not **incremental** |
| Interest on a loan | ❌ | Already inside the discount rate |
| New product hurting old product's sales | ✅ (−) | **Cannibalisation**: you lose that cash |
| New product boosting another product's sales | ✅ (+) | **Synergy**: extra cash |

#### Putting it on a timeline, then NPV

| Year | 0 | 1–4 | 5 |
| --- | --- | --- | --- |
| OCF | — | 27,500 | 27,500 |
| Capex | −1,00,000 | — | +11,250 |
| Working capital | −8,000 | — | +8,000 |
| **FCF** | **−1,08,000** | **27,500** | **46,750** |

Then apply the Week 5 tools: NPV at 10% = **₹8,199** (positive, so accept), IRR = **12.71%**.

#### Bid price — the same model, run backwards

Normally you know the price and work out NPV. In a bid you know the return you need and want the **lowest price that achieves it**. At that price the project just earns the required return, so **NPV = 0**.

1. Lay out every cash flow that doesn't depend on price: Year 0 (equipment + working capital) and the end (after-tax salvage + working capital back).
2. Set NPV = 0 and solve for the OCF needed each year: Year 0 outlay = OCF × annuity factor + end cash flow × PV factor.
3. Work up from OCF to sales, reversing the OCF table: EBIT = (OCF − Dep) ÷ (1 − t), then Sales = EBIT + Dep + all costs.
4. Price = Sales ÷ units per year.

Any price above this makes NPV positive; any price below loses money.

#### Sign checklist (where marks get lost)

- Cash **leaving**: equipment, opportunity cost at start, working capital put in → **negative**.
- Cash **coming in**: OCF, salvage, working capital recovered, working capital released → **positive**.
- Always ask **“cash in or cash out?”** before writing the number.

### 7.2 Project free cash flow: method and full cases

Project FCF is the cash a project generates after operating costs, taxes and investment needs. It has **three components**:

**Project FCF = (1) Operating Cash Flow + (2) Cash flows from Capital Expenditure + (3) Cash flows from Change in Net Working Capital**

Calculate each one year by year, add them, then apply NPV / IRR / payback to the total.

#### (1) Operating Cash Flow (OCF)

| Line | How |
| --- | --- |
| Revenue (or cost savings) | Units × price; for an automation/cost-cutting project the **pre-tax savings** play the role of revenue |
| − Operating costs | Units × unit cost, + fixed costs (lease etc.) |
| − Depreciation | Straight-line: cost ÷ life; or cost × the given yearly rate |
| = **EBIT** |  |
| − Tax on EBIT | EBIT × tax rate (**no interest deducted** — financing ignored) |
| = Net income (after-tax EBIT) | EBIT × (1 − t) |
| + Depreciation (add back) | Non-cash; only used to save tax |
| = **OCF** |  |

**OCF = EBIT × (1 − t) + Depreciation** (equivalently Net income + Depreciation).

Three points the professor stresses: tax is charged on **EBIT** (interest excluded); depreciation is **added back**; **sunk costs** (e.g., ₹2,50,000 test marketing) never appear.

Short drills (live-session sheet):

- Savings 40,000; equipment 1,20,000 / 4 yrs; tax 25% → Dep 30,000; EBIT 10,000; tax 2,500; NI 7,500; **OCF 37,500**.
- Sales 5,00,000; VC 2,00,000; FC 60,000; machine 2,00,000 / 5 yrs; tax 30% → Dep 40,000; EBIT 2,00,000; NI 1,40,000; **OCF 1,80,000**.
- Sales 8,00,000; VC 3,00,000; FC 1,00,000; machine 3,00,000 / 5; tax 25% → EBIT 3,40,000; NI 2,55,000; **OCF 3,15,000**.
- Sales 24 lakh; cash opex 9 lakh; admin 3 lakh; dep 2 lakh; **interest 1.5 lakh (ignore)**; tax 25% → EBIT 10 lakh → **OCF 9.5 lakh**. Same pattern with 18/6/2/1.5/(1 interest), 30% → **OCF 7.45 lakh**.

#### (2) Capital expenditure (CAPEX) cash flows

- **Initial cost** of the asset at Year 0 (purchase + installation + transport + required modification) → outflow (−).
- **Opportunity cost** of an owned fixed asset (land/warehouse that could be sold) → outflow at Year 0; if it becomes available again at the end, add it back as an inflow in the last year (lecture assumes the same value).
- **After-tax salvage value** at the end → inflow (+).
- Depreciation is **not** a second outflow (it is only the accounting spread of capex).

**After-tax salvage value** = Sale price − Tax × (Sale price − Book value)

- Fully depreciated (book value 0): after-tax salvage = Sale price × (1 − t). E.g., 30,000 × 0.79 = 23,700; 1,00,000 × 0.70 = 70,000; 2,00,000 × 0.75 = 1,50,000.
- Not fully depreciated: book value 5,800, sale 30,000, t = 34% → gain 24,200, tax 8,228 → after-tax = **21,772** (= 5,800 + 24,200 × 0.66).
- Sold *below* book value → a loss gives a tax saving (add it).

Initial capex drills: 2,00,000 + 20,000 installation + 10,000 transport (feasibility 15,000 sunk) = **2,30,000**. Machinery 3,00,000 + installation 25,000 + warehouse saleable 1,20,000 (after tax) = **4,45,000**. Equipment 4,00,000 + 30,000 + land 1,50,000 + building modification 40,000 (market research 25,000 sunk) = **6,20,000**.

#### (3) Change in Net Working Capital (ΔNWC)

What matters is the **change** in NWC from year to year, not the level.

- NWC **increases** → more cash tied up → **outflow (−)**.
- NWC **decreases** → cash released → **inflow (+)**.
- At the end, all remaining NWC is **recovered** → inflow. The total of all ΔNWC cash flows over the life = 0 (only the timing matters, because of TVM).

Cash-flow effect in year t = −(NWCₜ − NWCₜ₋₁). NWC before the project = 0.

| Year | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| NWC level (lecture) | 10,000 | 10,000 | 16,320 | 24,970 | 21,220 | 0 |
| Cash flow from ΔNWC | −10,000 | 0 | −6,320 | −8,650 | +3,750 | +21,220 |

Other drills: levels 20,000 / 30,000 / 25,000 / 0 → **−20,000, −10,000, +5,000, +25,000**. Levels 15,000 / 15,000 / 25,000 / 35,000 / 20,000 / 0 → **−15,000, 0, −10,000, −10,000, +15,000, +20,000**.

**NWC release** (an efficient system frees NWC): +₹50,000 at Year 0 and **−₹50,000 at the end** of the project (it has to be put back when the benefit ends).

Initial NWC from balance-sheet items = Δinventory + Δreceivables − Δpayables: 90,000 + 60,000 − 40,000 = **1,10,000**; 1,50,000 + 80,000 − 60,000 = **1,70,000**.

#### Worked case 1 (lecture) — New project: Company X widgets

Data: test marketing ₹2,50,000 (sunk); machine ₹1,00,000; vacant land saleable for ₹1,50,000 after tax (opportunity cost); machine sold after 5 years for ₹30,000; tax 34%; r = 12%.

| Year | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| Units | 5,000 | 8,000 | 12,000 | 10,000 | 6,000 |
| Price | 20 | 20.40 | 20.81 | 21.22 | 21.65 |
| Unit cost | 10 | 11 | 12.10 | 13.31 | 14.64 |
| Dep. rate | 20% | 32% | 19.2% | 11.5% | 11.5% |
| Revenue | 1,00,000 | 1,63,200 | 2,49,720 | 2,12,200 | 1,29,900 |
| Cost | 50,000 | 88,000 | 1,45,200 | 1,33,100 | 87,840 |
| Depreciation | 20,000 | 32,000 | 19,200 | 11,500 | 11,500 |
| EBIT | 30,000 | 43,200 | 85,320 | 67,600 | 30,560 |
| Tax 34% | 10,200 | 14,688 | 29,009 | 22,984 | 10,390 |
| **OCF** | **39,800** | **60,512** | **75,511** | **56,116** | **31,670** |

Capex: Year 0 = −1,00,000 (machine) − 1,50,000 (land) = −2,50,000. Total depreciation 94,200 → book value 5,800 → after-tax sale 21,772. Year 5 capex flow = +21,772 + 1,50,000 (land available again) = +1,71,772.

| Year | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| OCF | — | 39,800 | 60,512 | 75,511 | 56,116 | 31,670 |
| CAPEX | −2,50,000 | 0 | 0 | 0 | 0 | +1,71,772 |
| ΔNWC | −10,000 | 0 | −6,320 | −8,650 | +3,750 | +21,220 |
| **Project FCF** | **−2,60,000** | **39,800** | **54,192** | **66,861** | **59,866** | **2,24,662** |

Results: **NPV @12% = ₹31,853** (accept), **IRR ≈ 16%** (15.7%), **payback = 4.17 yrs** (cumulative 2,20,719 by Year 4; need 39,281 more out of 2,24,662).

#### Worked case 2 (lecture) — Cost-cutting (automation)

Equipment ₹80,000, 5 years, straight-line to 0 (dep 16,000); pre-tax savings ₹22,000/yr; salvage ₹20,000; tax 21%; r = 10%; no NWC.

- OCF = (22,000 − 16,000) × 0.79 + 16,000 = **20,740** each year.
- Year 0: −80,000. Year 5: 20,740 + 20,000 × 0.79 = 20,740 + 15,800 = 36,540.
- **NPV @10% = ₹8,431 → automate.** (IRR ≈ 13.7%.)

#### Worked case 3 (lecture) — To buy or not to buy (inventory system)

System ₹2,00,000, 4 years, straight-line (dep 50,000); salvage ₹30,000; savings ₹60,000 pre-tax; tax 21%; **frees ₹45,000 NWC**; r = 16%.

- OCF = (60,000 − 50,000) × 0.79 + 50,000 = **57,900**.
- Year 0: −2,00,000 + 45,000 (NWC released) = **−1,55,000**.
- Year 4: 57,900 + 23,700 (after-tax salvage) − 45,000 (NWC put back) = **36,600**.
- **NPV @16% ≈ −₹4,750 → don't buy.** IRR ≈ 14.4%: worthwhile only if the required return is below \~14%.

#### Practice-paper style full problems (given PVAF and PVF)

Machinery 8 lakh + installation 50k; NWC 80k; revenue 6 lakh; cash opex 2.5 lakh; 4 yrs; salvage 1.2 lakh; tax 30%; r = 10% (PVAF 3.1699, PVF 0.6830):

- Dep = 8,50,000 / 4 = 2,12,500 → EBIT 1,37,500 → **OCF 3,08,750**.
- Initial investment = 8,50,000 + 80,000 = **9,30,000**; after-tax salvage = 84,000; terminal = 84,000 + 80,000 = 1,64,000.
- **NPV = 3,08,750 × 3.1699 + 1,64,000 × 0.6830 − 9,30,000 ≈ ₹1,60,556.**

Same pattern: machinery 10 lakh; NWC 1.2 lakh; revenue 8 lakh; opex 3.5 lakh; salvage 2 lakh; tax 25%; r = 12% (3.0373, 0.6355) → OCF 4,00,000; initial 11,20,000; terminal 2,70,000; **NPV ≈ ₹2,66,505**.

**Maximum price to pay (NPV = 0)** = PV of everything you'll receive: 1,50,000 × 2.4869 + 40,000 × 0.7513 = **₹4,03,087**; 2,00,000 × 3.0373 + 60,000 × 0.6355 = **₹6,45,590**.

### 7.3 Setting a bid price

**Problem:** you are bidding for a contract (supply X units a year for N years). What is the **minimum price per unit** that still earns the required return? Bid too low and you may “win” a contract that loses money (the winner's curse).

**Principle:** at the minimum bid price, **NPV = 0** at the required return. Work backwards from the required return to the price.

#### Steps

1. **Year 0 cash flow** = −(equipment + initial NWC).
2. **Terminal cash flow** (last year, non-operating) = after-tax salvage + NWC recovered.
3. Set NPV = 0: Initial investment = OCF × PVAF(r, n) + Terminal CF × PVF(r, n) → solve for **required OCF**.
4. Depreciation = equipment ÷ life.
5. From OCF = EBIT(1 − t) + Dep → **EBIT = (OCF − Dep) ÷ (1 − t)**.
6. Annual costs = units × (variable cost per unit) + fixed costs (lease).
7. **Required sales = EBIT + Dep + Costs**.
8. **Bid price = Required sales ÷ units per year.**

#### Worked (lecture): Truck Builders

5 trucks a year for 4 years; truck platform ₹10,000 each; modification labour/material ₹4,000 each; facility lease ₹24,000/yr; equipment ₹60,000, straight-line to 0, salvage ₹5,000; NWC ₹40,000; tax 21%; required return 20%.

1. Year 0 = −60,000 − 40,000 = **−1,00,000**.
2. Terminal = 5,000 × 0.79 + 40,000 = **43,950**; PV = 43,950 ÷ 1.2⁴ = 21,195 → net PV needed from OCF = 1,00,000 − 21,195 = 78,805.
3. PVAF(20%, 4) = 2.5887 → **OCF = 78,805 ÷ 2.5887 = 30,442**.
4. Dep = 15,000 → net income = 15,442 → EBIT = 15,442 ÷ 0.79 = **19,547**.
5. Costs = 5 × 10,000 + 5 × 4,000 + 24,000 = **94,000**.
6. Sales = 19,547 + 15,000 + 94,000 = **1,28,547** → **Bid ≈ ₹25,710 per truck** (round to \~₹26,000).

#### Worked (Week 7 GA): GreenFleet Logistics

6 vans/yr × 3 yrs; platform ₹12,000 each; modification ₹5,000 each; lease ₹30,000; equipment ₹75,000 (dep 25,000), sells for ₹9,000; NWC ₹50,000; tax 25%; r = 18%.

- Year 0 = **−1,25,000**. Annual operating cost = 72,000 + 30,000 + 30,000 = **1,32,000**.
- Terminal (year 3, non-operating) = 9,000 × 0.75 + 50,000 = **56,750**.
- PVAF(18%, 3) = 2.1743; required OCF = (1,25,000 − 56,750/1.18³) ÷ 2.1743 = **41,604.80**.
- EBIT = (41,604.80 − 25,000) / 0.75 = 22,139.74 → Sales = 22,139.74 + 25,000 + 1,32,000 = 1,79,139.74 → **Price = ₹29,856.62 per van**.

#### More practice (live-session sheet)

| Case | Key numbers | Bid |
| --- | --- | --- |
| Apex Motors: 5 vehicles × 3 yrs; 15,000 + 6,000 per unit; lease 25,000; equip 90,000; salvage 12,000; NWC 40,000; t 25%; r 15% | Initial 1,30,000; terminal 49,000; PVAF 2.2832, PVF 0.6575; OCF 42,827 | **₹35,421** |
| CoolMove: 10 vehicles × 3 yrs; 8,000 + 2,000; lease 24,000; equip 1,20,000; salvage 15,000; NWC 30,000; t 30%; r 12% | Initial 1,50,000; terminal 40,500; PVAF 2.4018, PVF 0.7118; OCF 50,450 | **₹17,892** |
| RoadPro: 8 vehicles × 4 yrs; 12,000 + 2,500; lease 36,000; equip 1,60,000; salvage 20,000; NWC 40,000; t 25%; r 15% | Initial 2,00,000; terminal 55,000; PVAF 2.8550, PVF 0.5718; OCF ≈ 59,038 | **₹27,173** |

## Week 8 — Understanding investments and measuring returns

This opens the **risk and return** topic — “the crux of finance”, useful for personal finance too. Week 8 is only about **measuring** return; *why* returns differ (risk) comes in Week 9.

### Expense vs investment

Both are cash outflows that bring benefits; they differ in purpose and timing.

| Basis | Expense | Investment |
| --- | --- | --- |
| Purpose | Meet current operating/immediate needs | Generate future economic benefits |
| Time horizon | Short term | Long term |
| Nature of benefit | Consumed now; often non-monetary (a meal, electricity) | Accrues over future periods; mostly monetary (but education also brings respect) |
| Examples | Rent, electricity, groceries, salaries | House, land, gold, machinery, new office, FD, shares, education |
| Accounting | Profit & loss statement; reduces accounting profit | Balance sheet as an asset; hits profit only through depreciation (no effect on EBITDA) |

Grey areas exist (a vacation: short-term, but “memories last a lifetime” — treated as an expense).

### Types of assets

- **Non-financial / physical (tangible):** house, land, gold & silver (very popular in India), timber, art, watches, stamps, whisky/wine.
- **Financial (a claim or contract):** fixed deposits, bonds, shares, derivatives (options, futures), crypto.

The course concentrates on financial assets, but the return calculations are identical for both.

### Absolute return (Holding-Period Return, HPR)

**Absolute return (%) = (Ending value + Income received − Initial investment) ÷ Initial investment × 100**

Income = dividends, rent, interest received while holding. It is the **total** gain over the holding period, however long that is.

### Why time matters → annualised return

Two investments both earn 15% in total, one in 6 months and one in 2 years: they are not equally good. A longer holding period naturally gives a bigger absolute return, so you must **annualise** (convert to a compound yearly rate) before comparing.

**Annualised return = \[(1 + HPR)^(12 ÷ months) − 1\] × 100** (HPR as a decimal)

With days: \[(1 + HPR)^(365 ÷ days) − 1\] × 100. With years: (1 + HPR)^(1/years) − 1. Don't simply divide by the number of years — that ignores compounding.

When there are several cash flows on specific dates (monthly rent, dividends on given dates), the exact method is **Excel XIRR**, which the lecture uses.

### Worked examples (lecture, using XIRR)

| Investment | Cash flows | Absolute | Annualised (XIRR) |
| --- | --- | --- | --- |
| FD, HDFC Bank | −1,00,000 on 16 Nov 2026 → 1,07,000 on 19 Dec 2027 (13 months 3 days) | 7% | **6.4%** |
| Flat | −50 lakh on 1 Jan 2025; rent 28,500 on the 1st of each month for 12 months; sold 31 Mar 2026 for 56 lakh (15 months) | — | **15.46%** |
| Agricultural land | −15.7 lakh on 15 Feb 2018 → 34.7 lakh on 17 Sep 2026 (\~8.6 yrs) | 121% | **9.67%** |
| TCS share | −2,365.6 on 31 Jul 2026; dividend 12 on 14 Oct; sold 2,405 on 16 Nov 2026 | 2.17% | **7.55%** |
| Wipro share | −269 on 2 Jan 2026; dividends 6 (27 Jan) and 2 (27 Jul); sold 198.31 on 30 Oct 2026 | −23.3% | **−28.15%** |

Takeaways: (1) investment horizons differ, so compare **annualised** returns; (2) returns can be **negative** — when you get back less than you invested (Wipro); (3) these are **nominal** returns (no inflation adjustment) and ignore taxes.

### Worked examples with the formula (assignments and sheets)

| Case | Absolute | Annualised |
| --- | --- | --- |
| Land 12 lakh (1 Jan 2020) → 18 lakh (1 Jan 2025), 5 yrs | 50% | 1.5^(1/5) − 1 = **8.45%** |
| Share 1,200 → 1,080 after 9 months + dividend 30 | (1,080 + 30 − 1,200)/1,200 = **−7.5%** | 0.925^(12/9) − 1 = **−9.87%** |
| FD 2,50,000 (12 Jan 2026) → 2,68,750 (12 Oct 2026), 9 months | 7.5% | 1.075^(12/9) − 1 = **10.12%** |
| Apartment 45 lakh; rent 24,000 × 12; sold 49.5 lakh after 15 months | (49.5 + 2.88 − 45)/45 = **16.4%** | 1.164^(12/15) − 1 = **12.92%** |
| 50 Infosys shares 1,650 → 1,820, 9 months | 10.30% | **13.97%** |
| Share 950; dividends 12 + 8; sold 900 after 9 months | (900 + 20 − 950)/950 = **−3.16%** | **−4.19%** |
| Commercial property 75 lakh; rent 40,000 × 18; sold 82 lakh after 21 months | (82 + 7.2 − 75)/75 = **18.93%** | 1.1893^(12/21) − 1 = **10.42%** |
| FD 1.5 lakh → 1.62 lakh in exactly 1 year | 8% | 8% (1 year ⇒ same) |
| Flat 40 lakh; rent 22,000 × 12; sold 44 lakh after 15 months | 16.6% | **13.08%** |
| Land 12.5 lakh → 20 lakh in 7 yrs | 60% | **6.94%** |
| Infosys 850; dividend 18; sold 910 after 184 days | 9.18% | 1.0918^(365/184) − 1 = **19.02%** |
| 100 shares at 200; dividends 4 + 6 per share; sold at 230 | (23,000 + 1,000 − 20,000)/20,000 = **20%** | — |
| 21% over 3 years | — | 1.21^(1/3) − 1 = **6.56%** |
| 25% over 3 years | — | **7.72%** |

Tip: when a dividend or rent is paid in **per-share / per-month** terms, multiply it out (× number of shares, × months) before adding it to income.

## Week 9 — Returns on assets, risk and diversification

**The idea:** first measure return correctly, then ask how much risk was taken to earn it, then reduce that risk by combining assets.

### 9.1 Four assets, four ways to earn

| Asset | Return comes from | Main risk |
| --- | --- | --- |
| Bank deposit | Interest | Low market risk |
| Bond | Coupon + price change | Credit, interest rate |
| Equity | Price gain + dividend | High volatility, nothing guaranteed |
| Mutual fund | Change in NAV + distribution | Depends on what it holds |

**Deposits.** The rate depends on tenure, deposit size, the bank's need for funds, competition, compounding, premature-withdrawal terms and tax.

- The **longest tenure is not always the best paid** (slide example: 3 years 7.00%, 5 years 6.75%).
- Small finance banks may pay more to attract funds.
- DICGC insures up to **₹5 lakh per depositor per bank**, principal and interest together.

**Bonds.** Yield = the return investors demand for the bond's risks. It is not the coupon rate.

| Driver | Effect on yield |
| --- | --- |
| Longer maturity | Usually higher (positive yield curve) |
| Lower credit rating | Higher: AAA 7.0%, AA 7.5%, A 8.2%, BBB 9.0% (illustrative) |
| Higher expected inflation | Higher |
| Lower liquidity | Higher |

- **Types:** corporate bonds, G-Secs (central government), SDLs (state governments), T-bills (short, sold at a discount), sovereign gold bonds, securitised debt. An FD is a contract with a bank, not a traded bond.
- **Basis point:** 1 bp = 0.01%. 7.00% → 7.25% = 25 bps.
- **Arbitrage:** buy the same asset at ₹98 in one market and sell at ₹100 in another → ₹2 before costs, if the two are truly equivalent.

**Equity.** Returns differ by sector, company size, expectations and market mood.

**Mutual funds.** Investors pool money, an asset management company (AMC) invests it, and each unit is worth the **NAV**.

- Categories: large-, mid-, small- and flexi-cap; debt, hybrid, index, ETF, fund of funds.
- Small caps have higher return *potential* and swing more.
- ★ **Riskometer:** six levels from Low to Very High, required by SEBI. It shows risk, not a promised return, and can change.

### 9.2 Measuring return

**HPR = (Ending − Beginning + Income) ÷ Beginning**

**Annualised return = (1 + HPR)^(12 ÷ months) − 1**, or ^(365 ÷ days), or ^(1 ÷ years)

| Investment | HPR | Annualised |
| --- | --- | --- |
| ₹1,00,000 → ₹1,12,000 in 18 months | 12% | 1.12^(12/18) − 1 = **7.85%** |
| 10 shares ₹200 → ₹240, dividend ₹5 each | (400 + 50) ÷ 2,000 = 22.5% | — |
| Fund NAV ₹20 → ₹23 | 15% | — |
| ₹10,000 → ₹11,200 + ₹300 dividend, 18 months | 15% | 1.15^(12/18) − 1 = **9.77%** |
| Flat ₹40 L, rent ₹22,000 × 12, sold ₹44 L after 15 months | (4 + 2.64) ÷ 40 = 16.6% | 1.166^(12/15) − 1 = **13.08%** |
| Land ₹12.5 L → ₹20 L in 7 years | 60% | 1.6^(1/7) − 1 = **6.94%** |
| Infosys ₹850 → ₹910, dividend ₹18, 184 days | 9.18% | 1.0918^(365/184) − 1 = **19.0%** |
| ITC ₹1,250 → ₹1,190, dividend ₹25, 273 days | −2.8% | 0.972^(365/273) − 1 = **−3.73%** |

- Over less than a year, annualising makes the number bigger (gains **and** losses). Over several years it makes it smaller.
- State the holding period first: 15% in 6 months beats 15% in 2 years.
- Count **all** income, and all the time held, including months when the flat stood empty.
- Annualising a six-month gain assumes you could repeat it. That is an assumption, not a forecast.

### 9.3 Risk of one stock

**Expected return** E(R) = Σ P × R. **Variance** = Σ P × (R − E(R))². **SD** = √variance.

**Worked (instructor's numerical):**

| State | P | X | Y |
| --- | --- | --- | --- |
| Recession | 0.25 | −10% | 8% |
| Normal | 0.45 | 15% | 12% |
| Boom | 0.30 | 35% | 20% |

- **X:** E = −2.5 + 6.75 + 10.5 = **14.75%**. Variance = 0.25(−24.75)² + 0.45(0.25)² + 0.30(20.25)² = 276.19. SD = **16.62%**.
- **Y:** E = **13.40%**. Variance = 7.29 + 0.88 + 13.07 = 21.24. SD = **4.61%**.

X earns 1.35 points more for more than three times the risk.

★ Actual return differing from expected is normal: the expected return is a probability-weighted average, not a promise.

### 9.4 ★ Risk of a portfolio (scenario method)

1. Weights = amount in each ÷ total.
2. Portfolio return **in each state** = w_A R_A + w_B R_B.
3. E(R_p) = Σ P × R_p.
4. Variance = Σ P × (R_p − E(R_p))².
5. SD = √variance.

**Worked (slides): 70% X, 30% Y**

| State | P | X | Y | Portfolio | Deviation | P × deviation² |
| --- | --- | --- | --- | --- | --- | --- |
| Good | 0.7 | 25% | −5% | 16% | 4.35% | 0.001324575 |
| Poor | 0.3 | −15% | 40% | 1.5% | −10.15% | 0.003090675 |

E(R_p) = 11.2% + 0.45% = **11.65%**. Variance = **0.00441525**. SD = **6.64%**.

**Three states (₹12,000 in A, ₹8,000 in B → 60/40):** portfolio returns −4%, 13%, 25.2% with P = 0.3, 0.4, 0.3 → E = **11.56%**, variance 129.28 (in %²), SD = **11.37%**.

**Practice set (all instructor numericals):**

| Weights | P | First stock | Second stock | E(R_p) | Variance | SD |
| --- | --- | --- | --- | --- | --- | --- |
| 60/40 | 0.7, 0.3 | 20%, −10% | −5%, 25% | 8.2% | 0.000756 | 2.75% |
| 50/50 | 0.4, 0.6 | 30%, −10% | 10%, 20% | 11% | 0.0054 | 7.35% |
| 70/30 | 0.8, 0.2 | 15%, −5% | 5%, 25% | 10.4% | 0.001024 | 3.2% |
| 40/60 | 0.3, 0.7 | 40%, −20% | 10%, 20% | 9.4% | 0.006804 | 8.25% |
| 60/40 | 0.5, 0.5 | 25%, −5% | 0%, 20% | 10% | 0.0025 | 5% |
| 30/70 | 0.6, 0.4 | 10%, −10% | 20%, 5% | 10.4% | 0.006534 | 8.08% |

★ Graded: 60/40 P, Q → 14.8%, 0.007776, 8.82%. 40/60 R, S → 14.5%, 0.004225, 6.5%.

**Units trap:** 276.19 in %² is the same as 0.027619 in decimals. ★ Enter variance as a decimal to enough places: 0.00441525 was accepted, 0.0044 was marked wrong.

### 9.5 Covariance and correlation

- **Cov(A, B) = Σ P × (R_A − E(R_A)) × (R_B − E(R_B))**. ★ Positive = move together; ★ negative = move opposite, the biggest help to diversification; near zero = no linear link.
- **ρ = Cov ÷ (σ_A × σ_B)**, always between −1 and +1. It puts covariance on a comparable scale.

**Check on the slide example:** E(X) = 13%, E(Y) = 8.5%. Cov = 0.7(12%)(−13.5%) + 0.3(−28%)(31.5%) = **−0.0378**. Strongly negative, which is why the portfolio's 6.64% SD is far below X's 18.3% and Y's 20.6%.

**Diversification** spreads money across assets that do not move exactly together. It cuts **company-specific** risk, not market risk.

## Week 10 — Portfolio variance, beta and CAPM

**The idea:** combining assets removes the avoidable risk. What remains is market risk, measured by beta, and that is the only risk the market pays you for.

### 10.1 Portfolio return vs portfolio risk

- **Return** is a simple weighted average: 60% at 12% + 40% at 5% = 9.2%.
- **Risk is not.** It also depends on how the assets move together:

```latex
\sigma_p^2 = w_A^2\sigma_A^2 + w_B^2\sigma_B^2 + 2w_Aw_B\,\rho\,\sigma_A\sigma_B
```

where ρσ_Aσ_B = Cov(A, B).

**Variance matrix.** With n assets there are n² terms: **n variances** and **n² − n covariances**. For 3 assets: 3 + 6 = 9. As n grows, covariances dominate.

**Correlation changes everything** (50/50, both SDs 10%):

| ρ | Portfolio SD | Benefit |
| --- | --- | --- |
| +1 | 10% | None; risk is the weighted average |
| 0 | 7.1% | Some |
| −1 | 0% | Maximum |

**Worked**

| Weights | SDs | ρ | Variance | SD |
| --- | --- | --- | --- | --- |
| 60/40 | 20%, 15% | 0.5 | 0.0144 + 0.0036 + 0.0072 = 0.0252 | 15.87% |
| 70/30 | 25%, 15% | −0.4 | 0.030625 + 0.002025 − 0.0063 = 0.02635 | 16.23% |
| 50/50 | 30%, 20% | 0 | 0.0225 + 0.01 = 0.0325 | 18.03% |
| 40/60 | 10%, 20% | +1 | — | 4% + 12% = 16% |
| ★ 60/40 | 20%, 10% | −0.5 | 0.0144 + 0.0016 − 0.0048 = 0.0112 | 10.58% |

### 10.2 Two kinds of risk

| | Systematic | Asset-specific |
| --- | --- | --- |
| Also called | Market, non-diversifiable | Diversifiable, idiosyncratic, unsystematic |
| Examples | Recession, inflation, interest rates | Strike, product recall, bad management decision |
| Diversification removes it? | **No** | **Yes** |
| Rewarded with higher return? | **Yes** | No |

**Adding stocks** (illustrative SDs): 1 stock 30%, 2 → 22%, 5 → 16%, 10 → 13%, 30 → 10%, 100 → 9.2%. The first few stocks help most, then the curve flattens at the systematic level.

**Other risks named in the lecture:** default (issuer does not pay), credit (borrower's quality falls), interest rate (bond prices fall when rates rise). A mutual fund's **expense ratio** is its yearly running cost.

### 10.3 Beta

**Beta = sensitivity of a stock's return to the market's return.**

| β | Meaning |
| --- | --- |
| 0 | Risk-free asset |
| < 1 | Less sensitive than the market |
| 1 | Moves roughly with the market |
| > 1 | More sensitive |

- **How to find it:** work out holding-period returns for the stock and for an index (Nifty, Sensex), plot stock (y) against market (x), and fit a line. **Beta is the slope**, not the intercept: Stock return = α + β × market return. ITC slope 1.08 → a 1% market move goes with about 1.08% in the stock, on average.
- ★ **Market-related move ≈ β × market move.** β 1.6, market +8% → +12.8%. β 0.75, market −12% → −9%. β 1.4, market −10% → −14%.
- **Quick ratio** used in the numericals: stock 20% ÷ market 10% → β ≈ 2. It is a one-period shortcut; the regression slope is the proper estimate.

**★ Portfolio beta = weighted average of betas**

- 50/50 of 1.14 and 0.52 → **0.83**.
- ₹60,000 at 1.5 and ₹40,000 at 0.8 → **1.22**.
- 50% × 1.6 + 30% × 0.9 + 20% risk-free × 0 → **1.07**.
- **Find the split:** ₹2,00,000, target β 1.1, stocks 1.5 and 0.7. 1.1 = 1.5w + 0.7(1 − w) → w = 0.5 → **₹1,00,000 each**.

Adding a risk-free asset lowers beta. Borrowing to invest more raises it (leverage).

### 10.4 CAPM

**E(R) = R_f + β × (R_m − R_f)**, where (R_m − R_f) is the **market risk premium**.

| Find | Given | Answer |
| --- | --- | --- |
| E(R) | R_f 6%, R_m 14%, β 1.25 | 6 + 1.25 × 8 = **16%** |
| Premium | R_m 15.5%, R_f 6.5% | **9%** |
| R_f | E(R) 18%, β 1.5, premium 8% | 18 − 12 = **6%** |
| β | E(R) 17%, R_f 5%, premium 8% | 12 ÷ 8 = **1.5** |
| R_m | E(R) 14%, β 0.8, R_f 6% | 6 + 8 ÷ 0.8 = **16%** |
| ★ E(R) | R_f 5%, β 0.7, premium 8% | **10.6%** |

★ **Trap:** check whether you are given the *market return* or the *market risk premium*.

**Two unknowns (Alpha β 1.40, 15%; Beta Corp β 0.90, 11.5%):** subtract the equations → 3.5% = 0.5 × premium → premium **7%**. Then R_f = 15 − 9.8 = **5.2%** and R_m = **12.2%**.

### 10.5 Security Market Line (SML)

The SML plots expected return against **beta** (★ not SD). It starts at R_f (β = 0), passes through the market (β = 1), and its slope is the market risk premium.

| Compare | Position | Verdict |
| --- | --- | --- |
| Expected > CAPM required | Above the line | **Undervalued** → buy |
| Expected < CAPM required | Below the line | **Overvalued** → avoid or sell |

**Worked (R_f 5%, R_m 12%):**

- X Ltd: β 1.4 → required 14.8%, offers 13% → **overvalued**.
- Y Ltd: β 0.8 → required 10.6%, offers 12% → **undervalued**.

**Back to equilibrium:** investors buy the undervalued stock → price rises → expected return falls to the line. The reverse happens for the overvalued one.

### 10.6 Practice (no solutions were given; answers worked out here)

1. R_f 4%, R_m 10%. P Ltd: β 1.20, 10%. Q Ltd: β 0.70, 9.5%. → P needs 11.2%, **overvalued**. Q needs 8.2%, **undervalued**.
2. M Ltd: β 1.5, 16%. N Ltd: β 0.5, 10%. → premium **6%**, R_f **7%**, R_m **13%**.
3. ₹2,000 / ₹3,000 / ₹5,000 in P, Q, R (8%, 14%, 19%; β 0.6, 1.0, 1.5). → E(R) **15.3%**, β **1.17**.
4. Stocks A (−20%, 18%, 42%) and B (5%, 14%, 25%), P = 0.2, 0.5, 0.3. → A: 17.6%, SD 21.48%. B: 15.5%, SD 7.09%. **A is riskier.**
5. ₹9,000 in X (−15%, 20%, 40%), ₹6,000 in Y (10%, 12%, 22%), P = 0.2, 0.5, 0.3. → E(R) **17.24%**, SD **13.10%**.

## Week 11 — Cost of capital

**The idea:** a project must earn at least what the people funding it expect. This week finds that hurdle rate, the WACC, which is the discount rate used in Weeks 5–7.

**Investor's required return = company's cost of that source of capital.**

### 11.1 Cost of equity (Kₑ)

| | Dividend growth model (DDM) | CAPM |
| --- | --- | --- |
| Formula | Kₑ = D₁ ÷ P₀ + g | Kₑ = R_f + β(R_m − R_f) |
| Reads as | Dividend yield + growth | Risk-free rate + reward for market risk |
| Good for | Steady dividend payers | Any listed company, even with no dividend |
| Weak because | Ignores risk explicitly; assumes constant growth | R_f, premium and β are all estimates |

**DDM:** P₀ ₹50, D₀ ₹3, g 5%. D₁ = 3 × 1.05 = 3.15. Kₑ = 3.15 ÷ 50 + 5% = **11.3%**.

**CAPM:** R_f 6%, β 1.2, R_m 11%. Kₑ = 6 + 1.2 × 5 = **12%**.

**Both available and close?** Check the inputs, then take the average. ABC Ltd: CAPM 5 + 1.25 × 8 = 15%; DDM 4.20 ÷ 60 + 5% = 12%; average **13.5%**.

> **Trap:** use **D₁**, not D₀. If the question gives the "most recent" dividend, grow it first.

### 11.2 Cost of debt (K_d)

Use the rate lenders demand **today**, not the old coupon.

- **Existing bond:** its current **YTM**.
- **New bond:** the yield investors want for that maturity and rating.
- **Never issued bonds:** use a comparable company with similar risk and maturity.

| Rate | Formula | Use for K_d? |
| --- | --- | --- |
| Coupon rate | Coupon ÷ face value | No |
| Current yield | Coupon ÷ price | No, ignores gain or loss at maturity |
| **YTM** | Rate that equates price to all future cash flows | **Yes** |

**After-tax K_d = K_d × (1 − T)**, because interest reduces taxable profit.

| | A (all equity) | B (₹5,000 debt at 10%) |
| --- | --- | --- |
| EBIT | 4,000 | 4,000 |
| Interest | 0 | 500 |
| EBT | 4,000 | 3,500 |
| Tax 20% | 800 | 700 |
| PAT | 3,200 | 2,800 |

B pays ₹500 interest but saves ₹100 tax, so the true cost is ₹400 ÷ ₹5,000 = **8%** = 10% × 0.8. Dividends get no such saving, so the cost of equity is **not** tax-adjusted.

**Find the tax rate:** 6.57% = 8.76% × (1 − T) → T = **25%**. (Bond: ₹950, 8% semi-annual coupon, 10 years. 20 periods, ₹40 each, YTM = 8.76%.)

**Why equity costs more than debt:** shareholders are paid last, nothing is guaranteed, and there is no tax saving.

### 11.3 WACC

```latex
WACC = K_e\frac{E}{V} + K_d(1-T)\frac{D}{V}, \qquad V = E + D
```

- **Use market values, not book values.** E = shares outstanding × market price.
- **Worked:** E ₹6 lakh, D ₹4 lakh, Kₑ 14%, K_d 10%, T 20% → 14% × 0.6 + 8% × 0.4 = **11.6%**.
- **ABC Industries:** 20 lakh shares × ₹40 = ₹8 crore; debt ₹4 crore. Weights 2/3 and 1/3. After-tax K_d = 6.75%. WACC = 10.67 + 2.25 = **12.92%**.

**Reading it:** 11.6% is the benchmark for projects of **similar risk** to the company. 8% destroys value, 11.6% breaks even (NPV = 0), 15% creates value. A riskier project needs a higher, project-specific rate.

**WACC changes** when market rates, business risk or the debt–equity mix change.

### 11.4 Flotation costs

One-time costs of raising fresh money: underwriting, legal, listing. Retained earnings normally have none.

- **Net proceeds = gross × (1 − f)**. ₹10,00,000 at 4% → ₹9,60,000 usable.
- **Amount to raise = amount needed ÷ (1 − f)**. Need ₹20 crore, f 10% → 20 ÷ 0.9 = **₹22.22 crore** (not 22).
- **Weighted average flotation cost:** f_A = (E/V) f_E + (D/V) f_D. Prime: 0.6 × 15% + 0.4 × 5% = **11%**. Need ₹100 crore → 100 ÷ 0.89 = **₹112.36 crore**, extra **₹12.36 crore**.
- **Actual cost of equity (instructor's method):** R ÷ (1 − f) = 18% ÷ 0.9 = **20%**.

> Two treatments appear in the course: raising the *cost of equity*, and raising the *initial investment*. Use the one the question asks for, never both, or you count the cost twice.

### 11.5 Everything together: Galaxy Ltd

Plant ₹40 crore; ₹6.5 crore after tax every year forever; 60/40 equity–debt; Kₑ 16%; K_d 9%; tax 25%; flotation 10% and 4%.

1. WACC = 0.6 × 16% + 0.4 × 9% × 0.75 = **12.30%**
2. f_A = 0.6 × 10% + 0.4 × 4% = **7.6%**
3. True investment = 40 ÷ 0.924 = **₹43.29 crore**
4. PV of perpetuity = 6.5 ÷ 0.123 = **₹52.85 crore**
5. NPV = 52.85 − 43.29 = **₹9.56 crore** → accept

### 11.6 Practice (answers worked out here)

| Question | Answer |
| --- | --- |
| PQR: β 0.9, R_f 6%, premium 9%, D₀ ₹5, g 6%, P₀ ₹75 | CAPM 14.1%; DDM 5.30 ÷ 75 + 6% = 13.07%; gap 1.03 points |
| RST: pre-tax 9%, after-tax 6.30% | T = 30% |
| XYZ: 10 lakh shares × ₹50, debt ₹2 crore, Kₑ 15%, K_d 10%, T 30% | 5/7 × 15% + 2/7 × 7% = **12.71%** |
| Nova: need ₹30 crore, f 12%, required 16% | Raise ₹34.09 crore; Kₑ = 18.18% |
| Delta: need ₹80 crore, 70/30, f 12% and 4% | f_A 9.6%; raise ₹88.50 crore; extra ₹8.50 crore |
| Orion: ₹60 crore, ₹9 crore forever, 70/30, Kₑ 15%, K_d 10%, T 30%, f 12% and 5% | WACC 12.6%; f_A 9.9%; investment ₹66.59 crore; PV ₹71.43 crore; **NPV ₹4.84 crore**, accept |

> **Slip in the instructor's Orion solution:** part (c) uses 0.15 (the cost of equity) where the equity **flotation** cost of 0.12 belongs. That gives 12% and an NPV of ₹3.25 crore. With the data as printed, f_A is 9.9%. The decision is the same.

### 11.7 Self-check

1. Why is equity dearer than debt? *Paid last, uncertain, no tax saving.*
2. Why does DDM fail with no dividend? *D₁ is zero, so there is nothing to value.*
3. What does beta measure? *Systematic risk only.*
4. Why the current yield, not the old rate? *New money will be raised at today's price.*
5. Why adjust debt for tax? *Interest is deductible.*
6. Why market weights? *They reflect what investors' money is worth now.*

## Week 12

The course page has **no Week 12 content** for Corporate Finance. It ends with Week 11, checked in December 2026.

## Appendix A — Formula sheet

### Weeks 1–4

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

### Weeks 5–8

| Concept | Formula / rule |
| --- | --- |
| PV of a single amount | CF ÷ (1 + r)^t |
| PV annuity factor | PVAF = \[1 − (1 + r)^(−n)\] ÷ r |
| Payback | Full years + (unrecovered amount ÷ next year's CF); accept if < target |
| NPV | Σ CFₜ/(1 + r)^t − I₀; accept if > 0 |
| IRR | r where NPV = 0; accept if IRR > required return (conventional, independent) |
| IRR interpolation | r₁ + NPV₁/(NPV₁ − NPV₂) × (r₂ − r₁) |
| PI | PV of inflows ÷ I₀ = 1 + NPV/I₀; accept if > 1 |
| Capital rationing | Feasible combination with highest total NPV |
| Mutually exclusive | Choose the higher NPV (size or timing conflicts) |
| EAA | NPV ÷ PVAF(r, n); choose higher EAA |
| Crossover rate | IRR of (CF\_A − CF\_B) |
| Dated cash flows | XIRR(values, dates); by hand t = days/365 |
| Straight-line depreciation | (Cost − residual) ÷ life |
| EBIT | Revenue − operating costs − depreciation |
| OCF | EBIT × (1 − t) + Dep = Net income + Dep |
| After-tax salvage | Sale price − t × (Sale price − Book value) |
| ΔNWC cash flow | −(NWCₜ − NWCₜ₋₁); recover the rest at the end |
| NWC | Inventory + receivables − payables |
| Project FCF | OCF − CAPEX − increase in NWC + terminal flows |
| Bid price | Set NPV = 0 → required OCF → EBIT = (OCF − Dep)/(1 − t) → Sales = EBIT + Dep + costs → ÷ units |
| Absolute return | (End value + income − initial) ÷ initial |
| Annualised return | (1 + HPR)^(12/m) − 1, or ^(365/days), or ^(1/years) |

### Weeks 9–11

| Concept | Formula |
| --- | --- |
| Expected return | Σ P × R |
| Variance / SD | Σ P × (R − E(R))² / its square root |
| Covariance | Σ P × (R_A − E(R_A)) × (R_B − E(R_B)) = ρσ_Aσ_B |
| Portfolio variance | w_A²σ_A² + w_B²σ_B² + 2w_A w_B Cov(A, B) |
| Portfolio beta | Σ w × β |
| CAPM | R_f + β(R_m − R_f) |
| Cost of equity, DDM | D₁ ÷ P₀ + g |
| After-tax cost of debt | K_d × (1 − T) |
| WACC | K_e × E/V + K_d(1 − T) × D/V |
| Amount to raise | Need ÷ (1 − f) |
| Weighted flotation cost | (E/V)f_E + (D/V)f_D |

## Appendix B — Assignment traps and Week 7 graded solutions

### Conventions the portal expects

- **Signs = cash-flow direction.** Outflows negative, inflows positive. “Initial capital expenditure” → **−240000**, not 240000. “Change in NWC” is answered as its *cash-flow effect*: NWC recovered at the end → **+8000**; NWC that was released at the start and must be put back → **−30000**.
- **Precision.** Week 7 marked 8199 wrong against 8199.37, but 127416.80 wrong against 127417. Match the precision the question implies; when unsure, give 2 decimals for NPV/IRR and whole rupees for cash flows.
- **“Operating cash flow at year 3” in GreenFleet** was keyed as 56,750, which is actually the year-3 **terminal (non-operating)** cash flow: after-tax salvage 6,750 + NWC 50,000.
- Read whether a rate or depreciation schedule is **given per year** (VoltCare uses uneven rates) or straight-line.
- Always strip out **sunk costs** (feasibility/test marketing) and **interest**.

### Q1–8: Company X automation

Equipment 1,00,000 (SL to 0 over 5 yrs → dep 20,000); savings 30,000; sells for 15,000; NWC 8,000; tax 25%; r = 10%.

| Item | Answer |
| --- | --- |
| OCF = (30,000 − 20,000) × 0.75 + 20,000 | **27,500** |
| CAPEX Year 0 | **1,00,000** (outflow) |
| After-tax salvage = 15,000 × 0.75 | **11,250** |
| ΔNWC cash flow, Year 5 | **+8,000** |
| FCF Year 0 = −1,00,000 − 8,000 | **−1,08,000** |
| FCF Year 5 = 27,500 + 11,250 + 8,000 | **46,750** |
| NPV @10% | **8,199.37** |
| IRR | **12.71%** |

### Q9–15: Company B inventory system

Cost 2,40,000, SL over 4 yrs (dep 60,000); salvage 40,000; savings 85,000; tax 25%; r = 16%; **releases 30,000 NWC** at Year 0.

- OCF = (85,000 − 60,000) × 0.75 + 60,000 = **78,750**.
- Initial capex = **−2,40,000**; after-tax salvage = 40,000 × 0.75 = **30,000**.
- ΔNWC: +30,000 at Year 0; **−30,000 at the end** (the question calls it “year 5” even though the life is 4 years).
- FCF Year 0 = −2,40,000 + 30,000 = **−2,10,000**.

**Caution on the key:** with these data (FCFs −2,10,000; 78,750 × 3; 78,750 + 30,000 − 30,000 = 78,750 in Year 4) the NPV @16% works out to **₹10,356.73** and IRR **18.45%** — the values you entered. The key shows 9,481.76 and 18.68%, and I could not reproduce those under any reasonable reading (NWC back in Year 5, pre-tax salvage, etc.). Worth raising on the course forum.

### Q16–19: GreenFleet bid price

Year 0 **−1,25,000**; annual operating cost **1,32,000**; terminal **56,750**; required OCF 41,604.80; **price ₹29,856.62** (full working in 7.3).

### Q20–24: VoltCare EV batteries

Feasibility study 20,000 is sunk. Machinery 1,80,000 with uneven depreciation rates; warehouse opportunity cost 90,000 (after tax); salvage 40,000 (book value 0); tax 30%; r = 12%.

| Year | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| Revenue | 1,80,000 | 2,75,400 | 3,74,544 | 3,50,196 | 2,59,776 |
| Variable cost | 90,000 | 1,40,400 | 1,94,688 | 1,85,592 | 1,40,368 |
| Fixed cost | 25,000 | 25,000 | 25,000 | 25,000 | 25,000 |
| Depreciation | 36,000 | 57,600 | 34,560 | 20,736 | 31,104 |
| EBIT | 29,000 | 52,400 | 1,20,296 | 1,18,868 | 63,304 |
| **OCF** = EBIT × 0.7 + Dep | **56,300** | **94,280** | **1,18,767.2** | **1,03,943.6** | **75,416.8** |

NWC levels 15,000 / 15,000 / 22,000 / 30,000 / 24,000 / 0 → ΔNWC cash flows: **−15,000, 0, −7,000, −8,000, +6,000, +24,000**.

Capex: Year 0 = −1,80,000 − 90,000 = −2,70,000; Year 5 = 40,000 × 0.7 = **+28,000**.

| Year | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| **FCF** | **−2,85,000** | 56,300 | 87,280 | 1,10,767.2 | 1,09,943.6 | **1,27,416.8** |

- **IRR = 18.71%**; **payback = 3 + 30,652.8 / 1,09,943.6 = 3.28 yrs** (both match the key).
- **NPV @12% = ₹55,859.70** from these flows. The key's 96,763 is inconsistent with its own IRR and payback (it would need a discount rate of about 8%), so it looks like a key error — another one to raise on the forum.

### Other recurring traps

- Higher IRR ≠ better when projects are **mutually exclusive** → use NPV.
- Higher PI ≠ best portfolio under **capital rationing** → test combinations; check every period's budget and any mutual exclusivity.
- Two IRRs → decide on NPV, not the average.
- Opportunity cost = **current** sale value, not historical cost.
- After-tax salvage uses the gain over **book value**, not the full price (unless book value is 0).
- PI from NPV: PI = (Investment + NPV) ÷ Investment.
- Annualise with compounding, not by dividing.

## Appendix C — Answer key to the Weeks 1–4 quizzes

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

## Appendix D — Self-test for Weeks 5–8

1. A project costs ₹1,00,000 and returns ₹25,000, ₹35,000, ₹30,000, ₹40,000. Payback?
2. Why might a firm in a fast-changing technology business still use payback?
3. NPV of a ₹1,000 investment returning ₹600 in each of 2 years at 10%?
4. A project's cash flows are −100, +230, −132. What can you say about its IRR, and how should you decide?
5. Budget ₹10 lakh: A (6 lakh, NPV 4.0), B (5, 3.5), C (4, 2.8), D (5, 3.0). Which bundle?
6. Machine A: NPV ₹27,355 over 3 years; Machine B: NPV ₹37,908 over 5 years; r = 10%. Which one, if they are replaced repeatedly?
7. Equipment ₹80,000, SL over 5 years, savings ₹22,000, tax 21%. OCF?
8. Asset fully depreciated, sold for ₹5,000, tax 21%. After-tax salvage?
9. NWC levels: 10,000 (Y0), 10,000 (Y1), 16,320 (Y2). Cash flows from ΔNWC for Y0–Y2?
10. A share bought at ₹1,200, dividend ₹30, sold at ₹1,080 after 9 months. Absolute and annualised return?

**Answers:** 1) 25 + 35 + 30 = 90 → 3 + 10/40 = **3.25 yrs**. 2) Early recovery limits exposure to obsolescence and uncertainty. 3) 545.45 + 495.87 − 1,000 = **₹41**. 4) Two sign changes → up to two IRRs (here 10% and 20%); IRR rule is ambiguous → use **NPV at the required return**. 5) **A + C** (NPV 6.8 lakh). 6) EAA A = 11,000, B = 10,000 → **A**. 7) (22,000 − 16,000) × 0.79 + 16,000 = **₹20,740**. 8) 5,000 × 0.79 = **₹3,950**. 9) **−10,000, 0, −6,320**. 10) **−7.5%** absolute; 0.925^(12/9) − 1 = **−9.87%** annualised.

*Note:* the Week 6 “Problem solving – I” video on the portal points to the same recording as “Drawback of IRR – II”, so problems 1–2 of that session weren't available; “Problem solving – II” (problems 3–4: XIRR and the crossover rate) is covered above.

## Appendix E — Quiz 2 practice-paper patterns

The two practice papers the instructor posted (Set 1 and Set 2) mostly test Weeks 5–8 capital budgeting, plus Week 9 returns. Each pattern below appears in both sets with different numbers. Answers are the instructor's unless marked *(checked)*, which were recomputed because they were missing or wrong.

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
