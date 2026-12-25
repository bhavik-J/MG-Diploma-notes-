# Corporate Finance (MS2205) — Weeks 5–8 Study Notes

## 0. How to use these notes + prerequisites

**Sources covered:** every Week 5–8 lecture video (transcripts), the Week 5–6 activity, practice and graded assignments with keys, the Week 7 and Week 8 graded assignments, and the live-session material (capital budgeting constraints deck, project FCF & bid price deck, risk & returns deck, and the numerical sheets for capital budgeting, project FCF, returns and the Quiz 2 practice paper). All numbers below were re-checked by calculation.

**Big picture.** Weeks 2–4 used discounted cash flow (DCF) to value things on the *right* side of the balance sheet (bonds = debt, shares = equity). Weeks 5–7 apply the same DCF idea to the *left* side — the assets and projects a company invests in. This is **capital budgeting**. Week 8 then starts the risk-and-return topic by learning how to measure the return on any investment.

### Prerequisite refresher (from Weeks 1–2)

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

## 1. Week 5 — What is capital budgeting?

**Definition.** Capital budgeting = evaluating **long-term investment proposals** (buying machinery, a new plant, a new production line, expansion) to decide whether they are financially worth doing. Other names used for the same thing: *capital expenditure (capex)* and *long-term investments*.

**Expense vs capital budgeting decision.** Routine spending (repairs, electricity, day-to-day running) is an operating expense. A large outlay whose benefits come over many years (e.g., ₹80 lakh production line lasting 10 years) needs capital budgeting analysis.

### Why it matters (the professor's newspaper examples)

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

### The module plan

1. **Techniques** to decide if a project is worth investing in (Week 5–6): Payback, NPV, IRR, Profitability Index.
2. **How to estimate the cash flows** the techniques need (Week 6–7).

**Two standing assumptions:** (1) all costs are incurred at the start (Year 0); (2) each year's cash flow arrives at the end of that year.

### Running example used in every Week 5 lecture

Initial investment ₹10,000; 5-year life; discount rate 10%.

| Year | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| Cash flow (₹) | −10,000 | 2,000 | 4,000 | 3,000 | 3,000 | 10,000 |

Results you will see below: Payback = 3.33 yrs, NPV = ₹5,636, IRR ≈ 26%, PI = 1.56.

## 2. Week 5 — Payback period

**Question it answers:** *How long does it take to recover the initial investment?* (answer is in **years**).

### Method

1. Add up the cash inflows year by year (cumulative cash flow).
2. Find the year in which the cumulative total first reaches the investment.
3. Payback = years fully needed + (amount still to recover ÷ cash flow of the next year).

If inflows are equal every year: **Payback = Investment ÷ Annual cash inflow**.

### Worked example (lecture)

| Year | Cash flow | Cumulative |
| --- | --- | --- |
| 1 | 2,000 | 2,000 |
| 2 | 4,000 | 6,000 |
| 3 | 3,000 | 9,000 |
| 4 | 3,000 | 12,000 ← crosses 10,000 |

After Year 3, ₹1,000 is still to be recovered; Year 4 gives ₹3,000, so we need 1,000/3,000 = 1/3 of a year. **Payback = 3.33 years.**

More practice (live-session sheet): ₹250 lakh with inflows 70, 90, 110, 100 → 70 + 90 = 160; remaining 90/110 = 0.82 → **2.82 yrs**. ₹400 lakh with 100, 130, 150, 200 → 3 + 20/200 = **3.10 yrs**. ₹6 lakh with 1.5, 2, 1.8, 1.5 lakh → 3 + 0.7/1.5 = **3.47 yrs**.

### Decision rule

Set a **target (benchmark) payback**. Accept if project payback < target; reject otherwise. With a 3-year target the example (3.33) is rejected; with a 4-year target it is accepted.

### Strengths

- **Very simple** — no discount rate needed; popular with small and medium businesses without strong finance teams (surveys: payback is the most widely used method by number of firms).
- Focuses on **liquidity / speed of recovery** — good for initial screening.
- For **short-duration projects** time value hardly matters (e.g., a street vendor who wants money back by evening), so payback is reasonable.
- Favours near-term cash flows → **conservative**; useful where technology changes fast (early recovery reduces exposure to obsolescence).

### Limitations

- **Ignores the time value of money.**
- **Ignores cash flows after the payback point** — a project with a 4-year payback but huge later inflows can be rejected in favour of a 1-year payback project with less total value (Week 5 GA Q1).
- Example: A and B both cost ₹1,00,000 and give ₹50,000 a year; A for 3 years, B for 5 → same 2-year payback, yet B generates more.
- Doesn't measure value created.

**Discounted payback period** = payback computed on *discounted* cash flows; it fixes the time-value problem (named in the course but not tested in calculations, because it removes payback's simplicity).

## 3. Week 5 — Net Present Value (NPV) and Internal Rate of Return (IRR)

### NPV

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

**NPV and the discount rate:** for a conventional project, a higher discount rate makes future inflows worth less, so **NPV falls** as r rises (initial investment doesn't change). Example: 10% → 5,636; 11% → 5,153; 12% → 4,691; 25% → \~2,012... If an analyst finds NPV *rising* with r for a conventional project, recheck the calculation.

Quick checks from assignments:

- ₹20,000 cost, ₹12,000 for 2 years at 10%: 10,909 + 9,917 − 20,000 = **₹826**.
- ₹10,000 cost, ₹6,000 for 2 years at 10%: **₹413**.
- ₹5,000 cost, ₹2,000 for 3 years at 10%: 2,000 × 2.4869 − 5,000 = **−₹26**.

### IRR

**Definition:** the discount rate at which **NPV = 0**. On a graph of NPV (y-axis) against discount rate (x-axis) — the **NPV profile** — the IRR is where the curve **cuts the x-axis**. It is the project's own percentage return.

In the lecture example, NPV keeps falling as r rises and becomes 0 at about **26%** → IRR ≈ 26%.

**Decision rule (conventional, independent project):** accept if IRR > required return; reject if IRR < required return. (IRR = required return ⇔ NPV = 0.)

**Why IRR is popular:** it is a percentage, which people understand intuitively; an NPV of ₹5,000 alone does not tell you whether you invested ₹500 or ₹5 million.

### Finding IRR by hand: trial and error + interpolation

1. Compute NPV at a rate where it is positive (r₁, NPV₁).
2. Compute NPV at a slightly higher rate where it is negative (r₂, NPV₂).
3. **IRR ≈ r₁ + \[NPV₁ ÷ (NPV₁ − NPV₂)\] × (r₂ − r₁)** (NPV₂ is negative, so the denominator is the sum of the absolute values).

Worked: ₹600 lakh, inflows 150, 200, 250, 300. NPV @16% = +3.79; @17% = −9.50. IRR = 16% + 3.79/(3.79 + 9.50) × 1% = **16.29%**. Similarly ₹800 lakh with 200, 250, 300, 400 → +7.13 @14%, −11.09 @15% → **14.39%**; ₹1,000 lakh with 300, 350, 400, 450 → +1.98 @17%, −18.84 @18% → **17.10%**.

Simple case: ₹1,000 now, ₹600 at end of each of 2 years → NPV 200 @0%, 41 @10%, ≈0 @13.1%, −83 @20% → IRR ≈ 13.1%.

In Excel: `=IRR(range of cash flows incl. Year 0)`; `=NPV(rate, Year1:YearN) + Year0` (Excel's NPV discounts its first value by one period, so add Year 0 separately).

## 4. Week 5 — Profitability Index (PI) and choosing a technique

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

### Which technique should you use?

| Technique | Answers | Unit |
| --- | --- | --- |
| Payback | How fast do I get my money back? | years |
| NPV | How much value does the project create? | ₹ |
| IRR | What % return does it earn? | % |
| PI | How much value per rupee invested? | ratio |

**“Choose the technique that answers the question you are asking.”** (If you ask a shopkeeper the price of a computer and he says “5 years”, the answer doesn't fit the question.) No single method is a holy grail. In practice all four are used: small firms / short projects / limited expertise → payback; large firms / long, capital-heavy projects → NPV, IRR, PI. When objectives are shareholder wealth, NPV is the final judge.

## 5. Week 6 — Drawbacks (pitfalls) of IRR

IRR is the most popular method because it is a percentage, but it can mislead in two situations. (Recall: a **conventional** project = one initial outflow followed by inflows, i.e. the sign changes **once**: −, +, +, +.)

### Pitfall 1 — IRR cannot tell lending from borrowing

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

### Pitfall 2 — Unconventional cash flows → multiple IRRs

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

## 6. Week 6 — Decisions under constraints

Two questions run through this section: what to do when **resources are limited**, and what to do when **techniques disagree** (conflict in ranking).

**Project types (know the words):**

- **Independent** — accepting one doesn't affect the others.
- **Mutually exclusive** — choosing one automatically rules out the other (two admission offers; two projects needing the same facility).
- **Indivisible** — must be taken whole; you cannot do 75% of a project.
- **Non-replicable** — each project can be done only once (you cannot do “five Project A’s”).

### A. Capital rationing (limited budget)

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

### B. Mutually exclusive projects — when rankings conflict, use NPV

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

### C. Unequal lives — Equivalent Annual Annuity (EAA)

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

### D. No discount rate given — the crossover rate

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

### E. Cash flows on actual dates — XIRR

When cash flows come on specific dates (not neat year-ends), IRR's “one year between flows” assumption fails. Use Excel **`=XIRR(values, dates)`** — it gives an annualised rate.

- −₹2,500 on 20 Oct 2026; +1,245 on 15 Aug 2027; +789 on 1 Feb 2028; +889 on 20 May 2028; +1,450 on 23 Dec 2028 → **XIRR = 46.94%**.

By hand: convert each date to years from the start (days ÷ 365) and use t in (1 + r)^t, then interpolate. Example: −₹2,000 on 1 Jan 2026; +900 after 273 days (0.74 yr); +800 after 455 days (1.24 yr); +700 after 730 days (2 yr). NPV @15% = +12.06, @16% = −9.48 → IRR = 15% + 12.06/(12.06 + 9.48) = **15.56%**. Second example (−3,000; +1,000 at 181 days, +1,200 at 365, +1,500 at 638): NPV @20% = +4.21 → IRR ≈ **20.15%**.

## 7. Week 6 — Calculating cash flows: the six rules of relevant cash flows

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

## 8. Week 7 — Project Free Cash Flow (FCF)

Project FCF is the cash a project generates after operating costs, taxes and investment needs. It has **three components**:

**Project FCF = (1) Operating Cash Flow + (2) Cash flows from Capital Expenditure + (3) Cash flows from Change in Net Working Capital**

Calculate each one year by year, add them, then apply NPV / IRR / payback to the total.

### (1) Operating Cash Flow (OCF)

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

### (2) Capital expenditure (CAPEX) cash flows

- **Initial cost** of the asset at Year 0 (purchase + installation + transport + required modification) → outflow (−).
- **Opportunity cost** of an owned fixed asset (land/warehouse that could be sold) → outflow at Year 0; if it becomes available again at the end, add it back as an inflow in the last year (lecture assumes the same value).
- **After-tax salvage value** at the end → inflow (+).
- Depreciation is **not** a second outflow (it is only the accounting spread of capex).

**After-tax salvage value** = Sale price − Tax × (Sale price − Book value)

- Fully depreciated (book value 0): after-tax salvage = Sale price × (1 − t). E.g., 30,000 × 0.79 = 23,700; 1,00,000 × 0.70 = 70,000; 2,00,000 × 0.75 = 1,50,000.
- Not fully depreciated: book value 5,800, sale 30,000, t = 34% → gain 24,200, tax 8,228 → after-tax = **21,772** (= 5,800 + 24,200 × 0.66).
- Sold *below* book value → a loss gives a tax saving (add it).

Initial capex drills: 2,00,000 + 20,000 installation + 10,000 transport (feasibility 15,000 sunk) = **2,30,000**. Machinery 3,00,000 + installation 25,000 + warehouse saleable 1,20,000 (after tax) = **4,45,000**. Equipment 4,00,000 + 30,000 + land 1,50,000 + building modification 40,000 (market research 25,000 sunk) = **6,20,000**.

### (3) Change in Net Working Capital (ΔNWC)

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

### Worked case 1 (lecture) — New project: Company X widgets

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

### Worked case 2 (lecture) — Cost-cutting (automation)

Equipment ₹80,000, 5 years, straight-line to 0 (dep 16,000); pre-tax savings ₹22,000/yr; salvage ₹20,000; tax 21%; r = 10%; no NWC.

- OCF = (22,000 − 16,000) × 0.79 + 16,000 = **20,740** each year.
- Year 0: −80,000. Year 5: 20,740 + 20,000 × 0.79 = 20,740 + 15,800 = 36,540.
- **NPV @10% = ₹8,431 → automate.** (IRR ≈ 13.7%.)

### Worked case 3 (lecture) — To buy or not to buy (inventory system)

System ₹2,00,000, 4 years, straight-line (dep 50,000); salvage ₹30,000; savings ₹60,000 pre-tax; tax 21%; **frees ₹45,000 NWC**; r = 16%.

- OCF = (60,000 − 50,000) × 0.79 + 50,000 = **57,900**.
- Year 0: −2,00,000 + 45,000 (NWC released) = **−1,55,000**.
- Year 4: 57,900 + 23,700 (after-tax salvage) − 45,000 (NWC put back) = **36,600**.
- **NPV @16% ≈ −₹4,750 → don't buy.** IRR ≈ 14.4%: worthwhile only if the required return is below \~14%.

### Practice-paper style full problems (given PVAF and PVF)

Machinery 8 lakh + installation 50k; NWC 80k; revenue 6 lakh; cash opex 2.5 lakh; 4 yrs; salvage 1.2 lakh; tax 30%; r = 10% (PVAF 3.1699, PVF 0.6830):

- Dep = 8,50,000 / 4 = 2,12,500 → EBIT 1,37,500 → **OCF 3,08,750**.
- Initial investment = 8,50,000 + 80,000 = **9,30,000**; after-tax salvage = 84,000; terminal = 84,000 + 80,000 = 1,64,000.
- **NPV = 3,08,750 × 3.1699 + 1,64,000 × 0.6830 − 9,30,000 ≈ ₹1,60,556.**

Same pattern: machinery 10 lakh; NWC 1.2 lakh; revenue 8 lakh; opex 3.5 lakh; salvage 2 lakh; tax 25%; r = 12% (3.0373, 0.6355) → OCF 4,00,000; initial 11,20,000; terminal 2,70,000; **NPV ≈ ₹2,66,505**.

**Maximum price to pay (NPV = 0)** = PV of everything you'll receive: 1,50,000 × 2.4869 + 40,000 × 0.7513 = **₹4,03,087**; 2,00,000 × 3.0373 + 60,000 × 0.6355 = **₹6,45,590**.

## 9. Week 7 — Setting a bid price

**Problem:** you are bidding for a contract (supply X units a year for N years). What is the **minimum price per unit** that still earns the required return? Bid too low and you may “win” a contract that loses money (the winner's curse).

**Principle:** at the minimum bid price, **NPV = 0** at the required return. Work backwards from the required return to the price.

### Steps

1. **Year 0 cash flow** = −(equipment + initial NWC).
2. **Terminal cash flow** (last year, non-operating) = after-tax salvage + NWC recovered.
3. Set NPV = 0: Initial investment = OCF × PVAF(r, n) + Terminal CF × PVF(r, n) → solve for **required OCF**.
4. Depreciation = equipment ÷ life.
5. From OCF = EBIT(1 − t) + Dep → **EBIT = (OCF − Dep) ÷ (1 − t)**.
6. Annual costs = units × (variable cost per unit) + fixed costs (lease).
7. **Required sales = EBIT + Dep + Costs**.
8. **Bid price = Required sales ÷ units per year.**

### Worked (lecture): Truck Builders

5 trucks a year for 4 years; truck platform ₹10,000 each; modification labour/material ₹4,000 each; facility lease ₹24,000/yr; equipment ₹60,000, straight-line to 0, salvage ₹5,000; NWC ₹40,000; tax 21%; required return 20%.

1. Year 0 = −60,000 − 40,000 = **−1,00,000**.
2. Terminal = 5,000 × 0.79 + 40,000 = **43,950**; PV = 43,950 ÷ 1.2⁴ = 21,195 → net PV needed from OCF = 1,00,000 − 21,195 = 78,805.
3. PVAF(20%, 4) = 2.5887 → **OCF = 78,805 ÷ 2.5887 = 30,442**.
4. Dep = 15,000 → net income = 15,442 → EBIT = 15,442 ÷ 0.79 = **19,547**.
5. Costs = 5 × 10,000 + 5 × 4,000 + 24,000 = **94,000**.
6. Sales = 19,547 + 15,000 + 94,000 = **1,28,547** → **Bid ≈ ₹25,710 per truck** (round to \~₹26,000).

### Worked (Week 7 GA): GreenFleet Logistics

6 vans/yr × 3 yrs; platform ₹12,000 each; modification ₹5,000 each; lease ₹30,000; equipment ₹75,000 (dep 25,000), sells for ₹9,000; NWC ₹50,000; tax 25%; r = 18%.

- Year 0 = **−1,25,000**. Annual operating cost = 72,000 + 30,000 + 30,000 = **1,32,000**.
- Terminal (year 3, non-operating) = 9,000 × 0.75 + 50,000 = **56,750**.
- PVAF(18%, 3) = 2.1743; required OCF = (1,25,000 − 56,750/1.18³) ÷ 2.1743 = **41,604.80**.
- EBIT = (41,604.80 − 25,000) / 0.75 = 22,139.74 → Sales = 22,139.74 + 25,000 + 1,32,000 = 1,79,139.74 → **Price = ₹29,856.62 per van**.

### More practice (live-session sheet)

| Case | Key numbers | Bid |
| --- | --- | --- |
| Apex Motors: 5 vehicles × 3 yrs; 15,000 + 6,000 per unit; lease 25,000; equip 90,000; salvage 12,000; NWC 40,000; t 25%; r 15% | Initial 1,30,000; terminal 49,000; PVAF 2.2832, PVF 0.6575; OCF 42,827 | **₹35,421** |
| CoolMove: 10 vehicles × 3 yrs; 8,000 + 2,000; lease 24,000; equip 1,20,000; salvage 15,000; NWC 30,000; t 30%; r 12% | Initial 1,50,000; terminal 40,500; PVAF 2.4018, PVF 0.7118; OCF 50,450 | **₹17,892** |
| RoadPro: 8 vehicles × 4 yrs; 12,000 + 2,500; lease 36,000; equip 1,60,000; salvage 20,000; NWC 40,000; t 25%; r 15% | Initial 2,00,000; terminal 55,000; PVAF 2.8550, PVF 0.5718; OCF ≈ 59,038 | **₹27,173** |

## 10. Week 8 — Understanding investments and measuring returns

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

## 11. Assignment traps and full Week 7 GA solutions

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

Year 0 **−1,25,000**; annual operating cost **1,32,000**; terminal **56,750**; required OCF 41,604.80; **price ₹29,856.62** (full working in section 9).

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

## 12. Formula sheet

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

## 13. Quick self-test (answers at the end)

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
