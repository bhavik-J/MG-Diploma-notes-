# Week 7 Explained — Project Free Cash Flow

The idea behind all of Week 7 is one question: **does this project put more money in the company's pocket than it costs, once you account for timing?** To answer that with NPV you need the project's cash flows year by year. Week 7 is about building those cash flows correctly. Everything else follows from that.

Running example throughout — Company X from the Week 7 graded assignment: equipment ₹1,00,000, saves ₹30,000 a year for 5 years, sold for ₹15,000 at the end, needs ₹8,000 of working capital, tax 25%, discount rate 10%.

## 1. Why cash, and not profit?

Accounting profit and cash are different. NPV discounts **cash** because only cash can be reinvested, spent or paid to shareholders. Profit differs from cash in two ways that matter here:

- **Depreciation** is subtracted from profit, but no cash leaves that year. The cash left once, when you bought the machine.
- **Working capital** (stock, money customers owe you) uses up cash but never shows up as an expense in profit.

So we start from profit and fix these differences. That's why the formulas look the way they do.

## 2. The three parts of Project Free Cash Flow

**Project FCF = Operating Cash Flow + Capex cash flows + Working-capital cash flows**

| Part | The question it answers |
| --- | --- |
| **OCF** | How much cash does running the project bring in each year? |
| **Capex** | What do we pay for long-term assets, and what do we get back when we sell them? |
| **Change in working capital** | How much cash gets stuck in day-to-day operations, and when does it come back? |

## 3. Operating Cash Flow (OCF)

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

## 4. Capex cash flows

**At the start (Year 0):** the cost of the asset, including installation, transport and any setup. It's money leaving, so it's **negative**: −1,00,000.

**Opportunity cost:** if the project uses something you already own that you could otherwise sell (land, a warehouse), count its **current sale value** as a cost at Year 0. Using it for the project means giving up that money. If you get it back at the end, add it back as an inflow in the last year.

**At the end — after-tax salvage value:**

**After-tax salvage = Sale price − Tax × (Sale price − Book value)**

Why is only part of the sale price taxed? **Book value** = cost − all the depreciation already deducted. Depreciation assumed the machine lost value. If you sell it for more than its book value, you deducted too much depreciation earlier and paid too little tax. The tax office takes that tax back on the **gain over book value**.

- Company X depreciates the machine to zero, so book value = 0 and the whole ₹15,000 is a gain.
- Tax = 15,000 × 25% = 3,750, so you keep **11,250**.
- If book value had been ₹5,000, only the 10,000 gain would be taxed: 15,000 − 2,500 = 12,500 kept.

You don't count depreciation again here. It is just the accounting spread of the original capex, and the cash already left at Year 0.

## 5. Working capital — the part most people find confusing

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

## 6. What to count and what to ignore — one test

For every item ask: **“Would this cash flow happen differently if we did NOT take the project?”**

| Item | Count it? | Why |
| --- | --- | --- |
| Feasibility study / market research already done | ❌ | **Sunk cost**: the money is gone whatever you decide |
| Land you own that could be sold | ✅ at today's value | **Opportunity cost**: you give up that sale |
| CEO's salary, existing rent | ❌ | Paid anyway, so not **incremental** |
| Interest on a loan | ❌ | Already inside the discount rate |
| New product hurting old product's sales | ✅ (−) | **Cannibalisation**: you lose that cash |
| New product boosting another product's sales | ✅ (+) | **Synergy**: extra cash |

## 7. Putting it on a timeline, then NPV

| Year | 0 | 1–4 | 5 |
| --- | --- | --- | --- |
| OCF | — | 27,500 | 27,500 |
| Capex | −1,00,000 | — | +11,250 |
| Working capital | −8,000 | — | +8,000 |
| **FCF** | **−1,08,000** | **27,500** | **46,750** |

Then apply the Week 5 tools: NPV at 10% = **₹8,199** (positive, so accept), IRR = **12.71%**.

## 8. Bid price — the same model, run backwards

Normally you know the price and work out NPV. In a bid you know the return you need and want the **lowest price that achieves it**. At that price the project just earns the required return, so **NPV = 0**.

1. Lay out every cash flow that doesn't depend on price: Year 0 (equipment + working capital) and the end (after-tax salvage + working capital back).
2. Set NPV = 0 and solve for the OCF needed each year: Year 0 outlay = OCF × annuity factor + end cash flow × PV factor.
3. Work up from OCF to sales, reversing the OCF table: EBIT = (OCF − Dep) ÷ (1 − t), then Sales = EBIT + Dep + all costs.
4. Price = Sales ÷ units per year.

Any price above this makes NPV positive; any price below loses money.

## 9. Sign checklist (where marks get lost)

- Cash **leaving**: equipment, opportunity cost at start, working capital put in → **negative**.
- Cash **coming in**: OCF, salvage, working capital recovered, working capital released → **positive**.
- Always ask **“cash in or cash out?”** before writing the number.
