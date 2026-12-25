# Python for Data Analytics (MS2201) — Full Notes, Weeks 1–12

Every concept with worked examples and code. ★ = asked in a practice, graded or activity question.

*Built from: lecture slides and official graded solutions (Weeks 1–4), slides, assignments and lectures (Weeks 5–10), and the lecture videos (Weeks 11–12, which have no slides). Weeks 11–12 graded questions are not covered.*

**Contents**

- [Week 1 — Python basics](#week-1--python-basics)
- [Week 2 — Pandas](#week-2--pandas)
- [Week 3 — NumPy and SciPy](#week-3--numpy-and-scipy)
- [Week 4 — Data cleaning and visualisation](#week-4--data-cleaning-and-visualisation)
- [Week 5 — Hypothesis testing](#week-5--hypothesis-testing)
- [Week 6 — Linear regression](#week-6--linear-regression)
- [Week 7 — Non-linear models and classification](#week-7--non-linear-models-and-classification)
- [Week 8 — Overfitting, regularization and cross-validation](#week-8--overfitting-regularization-and-cross-validation)
- [Week 9 — Regression diagnostics](#week-9--regression-diagnostics)
- [Week 10 — Time-series forecasting](#week-10--time-series-forecasting)
- [Week 11 — Classification: decision trees and random forests](#week-11--classification-decision-trees-and-random-forests)
- [Week 12 — Clustering](#week-12--clustering)
- [Appendix A — Pick the right tool (Weeks 5–8)](#appendix-a--pick-the-right-tool-weeks-58)
- [Appendix B — Assignment answers and traps (Weeks 5–8)](#appendix-b--assignment-answers-and-traps-weeks-58)

## Week 1 — Python basics

**The idea:** learn enough Python to turn a business rule into code: store values, compare them, repeat over a list, and wrap the logic in a function.

### 1.1 Analytics: what and why

- **Data analytics** = collect → organise → clean → analyse → visualise → decide.
- **Analysis vs analytics:**

| | Analysis | Analytics |
| --- | --- | --- |
| Asks | What happened? | What will happen, and what should we do? |
| Method | Break data into parts | Statistics, models, visualisation |
| Output | Explanation or summary | Prediction or recommendation |
| Example | Why did sales fall last month? | Which customers will buy next month? |

### 1.2 Notebooks

- A notebook (Google Colab, Jupyter; file type `.ipynb`) mixes **code cells** (run Python) and **text cells** (explanations). Output appears under the cell.
- Cells share memory, so run them in order. A `NameError` often just means an earlier cell was not run.

### 1.3 Variables and data types

A variable is a name that stores a value: `sales = 50000`.

**Naming rules:** letters, digits and underscores only; cannot start with a digit; no spaces; case-sensitive (`Sales` ≠ `sales`).

| Type | Holds | Example |
| --- | --- | --- |
| `int` | Whole numbers | `units = 120` |
| `float` | Decimals | `margin = 18.5` |
| `str` | Text, in quotes | `city = "Delhi"` |
| `bool` | `True` / `False` | `in_stock = True` |
| `None` | "No value" | `rating = None` |

`type(x)` shows the type. Check it when numbers behave oddly, because `"120"` is text, not a number.

### 1.4 Operators

| Group | Operators | Note |
| --- | --- | --- |
| Arithmetic | `+ - * / // % **` | `105 // 10 = 10`, `105 % 10 = 5`, `2 ** 3 = 8` |
| Comparison | `> < >= <= == !=` | Return `True` or `False` |
| Logical | `and or not` | Combine conditions |
| Assignment | `= += -= *= /=` | `sales += 10000` means `sales = sales + 10000` |

- **Order:** `()` → `**` → `* / // %` → `+ -`.
- `=` stores a value; `==` compares two values. This is the most common beginner error.

### 1.5 Lists

```python
products = ["Laptop", "Mouse", "Keyboard", "Monitor"]
products[0]                      # 'Laptop'  (indexing starts at 0)
products[1] = "Wireless Mouse"   # update
products.append("Printer")       # add at the end
products.remove("Keyboard")      # remove by value
```

`len()`, `sum()`, `max()`, `min()` work on lists. ★ `list.index(value)` returns the **position** of a value:

```python
days  = ["Mon", "Tue", "Wed", "Thu"]
sales = [4200, 5100, 4700, 5600]
days[sales.index(max(sales))]    # 'Thu'
```

### 1.6 If / elif / else

```python
if spend >= 100000:
    category = "Premium"
elif spend >= 50000:
    category = "Regular"
else:
    category = "Low-value"
```

- Colon after each condition; indent the block.
- Python checks from the top and **stops at the first true condition**, so put the strictest rule first.
- ★ `and` needs both sides true. With `sales = 92, rating = 4.3`, the rule `sales >= 90 and rating >= 4.5` fails, so the code falls through to the next `elif`.

### 1.7 Loops

```python
total = 0
for s in sales:          # s takes one value at a time
    total += s

for i in range(len(units)):          # i = 0, 1, 2 ...
    print(units[i] * prices[i])      # use an index to walk two lists together
```

`range(5)` gives 0, 1, 2, 3, 4. The end value is excluded. The indented lines are the ones that repeat.

### 1.8 Functions

```python
def profit(revenue, cost):
    return revenue - cost

p = profit(5000, 3200)    # 1800, can be reused later
```

| `print()` | `return` |
| --- | --- |
| Shows a result on screen | Sends the result back to the caller |
| Cannot be used in a later calculation | Can be stored and reused |

Name functions in lowercase with underscores and say what they do (`calculate_profit`, not `f1`).

### 1.9–1.10 Tutorial and case study

**Support agents:** resolution rate = resolved ÷ handled × 100.

| Rating | Rule (all must hold) |
| --- | --- |
| Excellent | Resolution ≥ 90%, response ≤ 5 min, rating ≥ 4.5 |
| Good | Resolution ≥ 80%, rating ≥ 4.0 |
| Needs improvement | Otherwise |

Applied: Ankit 90% / 4.5 min / 4.6 → Excellent. Priya 94.7% / 3.8 / 4.7 → Excellent. Ravi 95.5% / 3.5 / 4.5 → Excellent. Sameer 87.5% / rating 4.1 → Good. Neha 80% but rating 3.9 → Needs improvement.

**Customer churn risk:** usage drop % = (last − current) ÷ last × 100. The case classifies risk from three signals: usage drop, number of complaints and customer rating.

- Asha: 40 h → 25 h is a drop of 37.5%, so she is high risk whatever her other scores.
- Action: high risk → retention offer or personal support; medium → engagement message or feedback request; low → carry on.
- ★ The assignment version: High if drop ≥ 30% **or** complaints ≥ 3; Medium if drop ≥ 20%; else Low. A customer with an 18% drop but 4 complaints is **High**, because `or` needs only one.

### Week 1 traps

- `range(n)` stops at n − 1, and list positions start at 0.
- `max(sales)` gives the value; `sales.index(max(sales))` gives where it is.
- `round(x, 2)` rounds the output; it does not change the stored number unless you assign it.

## Week 2 — Pandas

**The idea:** business data comes as tables. Pandas loads, filters, summarises and joins them.

### 2.1–2.2 Series and DataFrame

| | Series | DataFrame |
| --- | --- | --- |
| Shape | One-dimensional | Two-dimensional |
| Like | One column | A whole sheet |
| Get it with | `df["City"]` | `df[["City", "Sales"]]` |

A DataFrame has **rows** (records), **columns** (variables) and an **index** (row labels, 0, 1, 2 … by default).

```python
import pandas as pd
df = pd.DataFrame({"Employee": ["Ravi", "Meena"], "Days": [22, 18]})
```

### 2.3 Reading files

`pd.read_csv()`, `pd.read_excel()`, `pd.read_json()`, `pd.read_html()` (tables on a web page), `pd.read_sql()` (databases).

### 2.4 Inspect before you analyse

| Command | Shows |
| --- | --- |
| `df.head()` / `df.tail()` | First / last 5 rows |
| `df.shape` | (rows, columns) — no brackets |
| `df.columns` | Column names |
| `df.info()` | Data types and non-missing counts |
| `df.describe()` | Count, mean, std, min, quartiles, max for numeric columns |

`object` in `info()` means text or mixed data. ★ `df.shape` counts columns you have added since loading: 9 original + 4 calculated = 13.

### 2.5 Select and filter

```python
df["Customer"]                                             # one column (Series)
df[["Customer", "City"]]                                   # several (DataFrame)
df[df["Order_Value"] > 10000]                              # condition
df[(df["City"] == "Mumbai") & (df["Status"] == "Delivered")]   # AND
df[(df["Status"] == "Pending") | (df["Status"] == "Delayed")]  # OR
```

- Each condition needs its **own brackets**, and Pandas uses `&` and `|`, not `and` / `or`.
- ★ An OR filter keeps a row that meets **either** test: "Returned is Yes OR paid by Cash".

### 2.6 Sort and rename

```python
df.sort_values("Revenue", ascending=False)          # default is ascending
df = df.rename(columns={"Revenue": "Total Revenue"})  # assign, or the change is lost
```

### 2.7 Rows, single values and new columns

```python
df.iloc[0]               # row by position
df.loc[0, "Product"]     # one value by row label and column name
df["Sales"]    = df["Units_Sold"] * df["Price_Per_Unit"]
df["Discount"] = df["Sales"] * df["Discount_Percent"] / 100
df["Final"]    = df["Sales"] - df["Discount"]
df["Category"].value_counts()
```

Lecture data, Laptop: 10 × 60,000 = 6,00,000; 10% discount = 60,000; final = 5,40,000.

### 2.8 Group and summarise

Three choices: the grouping column, the column to summarise, and the function.

```python
df.groupby("Region")["Sales"].sum()
df.groupby("Region")["Sales"].agg(["sum", "mean", "count"])
df.groupby(["Region", "Category"])["Sales"].sum().reset_index()
```

`reset_index()` turns the grouped result back into a normal table.

Lecture data: North 37,000 (3 orders), South 32,000 (3), West 21,000 (2). Electronics leads the categories with 65,000.

### 2.9 Merge two tables

```python
pd.merge(orders, customers, on="Customer_ID")               # inner (default)
pd.merge(orders, customers, on="Customer_ID", how="left")   # keep every order
```

| | Inner | Left |
| --- | --- | --- |
| Keeps | Only IDs found in both tables | All rows of the left table |
| Unmatched rows | Dropped | Kept, with `NaN` in the new columns |
| Use when | You need complete matches | The main table must stay whole |

★ 8 transactions where one customer is missing from the customer table: inner gives **7** rows, left gives **8** (that row's customer columns are `NaN`).

### 2.10 Case: food delivery operations

Delay = actual time − promised time. Then `groupby` city, partner and restaurant type to find where delays concentrate, compare average rating and refund rate for delayed vs on-time orders, and act on the worst group. The skill tested is choosing the right `groupby` for each question.

### Week 2 traps

- `df["A"]` is a Series; `df[["A"]]` is a DataFrame.
- `rename`, `sort_values`, `dropna` and `fillna` return a **new** object. Assign it.
- `iloc` uses position; `loc` uses labels. They only look the same while the index is 0, 1, 2 ….

## Week 3 — NumPy and SciPy

**The idea:** NumPy does fast maths on whole arrays; SciPy adds probability and optimisation, which turn numbers into decisions.

### 3.1–3.2 Arrays

```python
import numpy as np
orders   = np.array([250, 420, 180])
delivery = np.array([30, 40, 25])
orders + delivery          # [280 460 205]  element by element, no loop
```

| | Python list | NumPy array |
| --- | --- | --- |
| Data types | Mixed | Usually one |
| Maths on the whole thing | No (`[1,2]*2` repeats the list) | Yes, vectorised |
| Speed on large data | Slower | Faster |

- Properties: `.shape`, `.size`, `.dtype`.
- Creators: `np.zeros(5)`, `np.ones(5)`, `np.arange(1, 11)` (**end excluded**), `np.linspace(0, 100, 5)` (**both ends included**).
- ★ `np.arange(10, 31, 10) + np.linspace(0, 20, 3)` = [10, 20, 30] + [0, 10, 20] = **[10, 30, 50]**.

### 3.3 Indexing and slicing

`array[start:end:step]` — start included, end excluded.

| Slice | Gives |
| --- | --- |
| `d[-1]` | Last value |
| `d[0:3]` | First three (Q1 of monthly data) |
| `d[:6]`, `d[6:]` | First half, second half |
| `d[::2]` | Every second value |
| `d[d > 60]` | Values meeting a condition |

★ `demand[1:4]` returns **three** values (positions 1, 2, 3).

### 3.4 Descriptive statistics

`a.sum()`, `a.mean()`, `np.median(a)`, `a.min()`, `a.max()`, `a.std()`; range = max − min.

- Two branches can share a mean while one has a much larger standard deviation. The lower SD is the more **consistent** branch.
- ★ NumPy's `std()` divides by **n** (population). For 10, 20, 30, 40, 50 it is √200 = **14.14**. Pandas' `.std()` divides by n − 1 and gives 15.81.

### 3.5 Random numbers and simulation

```python
np.random.seed(10)                      # same numbers every run
demand = np.random.randint(40, 81, 30)  # 30 days, 40 to 80 (81 excluded)
short  = np.where(demand > 65)[0]       # days when 65 units is not enough
```

Simulation shows what **could** happen under your assumptions. It does not predict what will happen. ★ Resetting the same seed before the same call reproduces the same values in the same order.

### 3.6 SciPy: service level and stockout risk

Demand is normal with mean 100 and SD 15.

```python
from scipy import stats
stats.norm.cdf(110, 100, 15)    # service level with 110 in stock = 0.7475
1 - 0.7475                      # stockout risk = 0.2525
stats.norm.ppf(0.90, 100, 15)   # stock needed for a 90% service level = 119.2
```

- **Service level** = P(demand ≤ stock). **Stockout risk** = 1 − service level.
- `cdf`: stock → probability. `ppf`: probability → stock.
- ★ Mean 80, SD 12, 90% target: 80 + 1.28155 × 12 = 95.38, so stock **96**. Always round **up**, or you miss the target.

### 3.7 Matrices

```python
M = np.array([[20, 15, 10], [18, 25, 12], [30, 20, 15]])  # rows = stores, cols = products
M[0, 0]; M[0, :]; M[:, 0]     # value, row, column
M.sum(axis=1)                 # row totals    [45 55 65]
M.sum(axis=0)                 # column totals [68 60 37]
M @ prices                    # matrix multiplication: revenue per store
M.T                           # transpose
np.linalg.det(M); np.linalg.inv(M); np.linalg.eig(M)
```

- **axis=1 → one total per row; axis=0 → one total per column.**
- `@` needs columns of the first = rows of the second.
- **Eigenvector:** a direction the matrix does not turn. **Eigenvalue:** how much it stretches or shrinks along that direction.
- ★ `[[4,6,2],[5,3,7]] @ [50,100,150]` = **[1100, 1600]**. Its transpose has shape (3, 2).

### 3.8 Linear equations

Two combos, two known totals: 2x + y = 100 and x + 2y = 110.

```python
A = np.array([[2, 1], [1, 2]]);  b = np.array([100, 110])
np.linalg.solve(A, b)        # [30. 40.]  → check with A @ solution
```

Factory example: 3x + y = 90, 2x + 4y = 100 → x = **26**, y = **12**. ★ 3x + y = 70, x + 2y = 40 → 20 and 10; revenue at 200 and 300 = **7,000**.

### 3.9 Optimisation

**Linear (`linprog`)** always **minimises**. To maximise, multiply the objective by −1.

Bakery: maximise 50x + 30y subject to 2x + y ≤ 100 (flour), 3x + y ≤ 120 (labour), x, y ≥ 0.

```python
from scipy.optimize import linprog, minimize
r = linprog(c=[-50, -30], A_ub=[[2, 1], [3, 1]], b_ub=[100, 120],
            bounds=[(0, None), (0, None)], method="highs")
r.x        # best quantities
-r.fun     # maximum profit (flip the sign back)
```

Check the corner points by hand:

| (cakes, cookies) | Profit |
| --- | --- |
| (0, 100) | **3,000** ← best |
| (20, 60) | 2,800 |
| (40, 0) | 2,000 |

The best plan is 0 cakes and 100 cookies. Cakes earn more each, but cookies earn more per kg of flour.

**Non-linear (`minimize`):** cost = (x − 50)² + 100 has its minimum at x = 50, cost 100. `x0` is only a starting guess.

★ Maximise 60x + 40y with 2x + y ≤ 100, x + 2y ≤ 80 → (40, 20), profit 3,200, and `result.fun` prints **−3200**.

### 3.10 Case: e-commerce delivery planning

| Question | Tool |
| --- | --- |
| Which hub is busiest? | Row totals: A 185, B 200, **C 215** |
| Which category is largest? | Column totals: electronics 165, clothing 210, **home 225** |
| Handling revenue per hub | `shipments @ revenue` |
| How many of each delivery plan? | `np.linalg.solve` |
| Best delivery mix | `linprog` |
| Capacity with least mismatch cost | `minimize` |

## Week 4 — Data cleaning and visualisation

**The idea:** a clean table and the right chart. Most wrong conclusions come from skipping the first or misusing the second.

### 4.1 Data quality

| Quality | Problem if it fails |
| --- | --- |
| Complete | Averages computed on part of the data |
| Accurate | Wrong values |
| Consistent | `North` and `NORTH` reported as two regions |
| Valid | Rating of 6 on a 1–5 scale |
| Unique | Duplicate orders inflate revenue |

**Workflow:** inspect → missing values → duplicates → categories and numbers → clean → validate → analyse.

★ Name the problem precisely: `west` / `WEST` is **consistency**; a repeated ID is **uniqueness**; "INR 350" stored as text is a **data type** issue; an 8-hour job among 2-hour jobs is a possible **outlier**.

### 4.2 Missing values

```python
df.isnull().sum()                 # count per column
df.isnull().mean() * 100          # percentage, usually more useful
```

| Situation | Method | Code |
| --- | --- | --- |
| Very few rows missing (under 5–10%) | Drop | `df.dropna()` |
| Numeric, no strong outliers | Mean | `fillna(col.mean())` |
| Numeric with outliers | Median | `fillna(col.median())` |
| Categorical | Mode | `fillna(col.mode()[0])` |
| The gap itself matters | Label it | `fillna("Unknown")` |

> **Slide slips to avoid:** the median slide passes `mean_value` to `fillna`; it should be `median_value`. `mode()` returns a Series, so use `mode()[0]`. And assign the result back: `df["x"] = df["x"].fillna(...)`.

★ Median of the nine observed hours 1, 1, 1.5, 2, 2.5, 2.5, 3, 4, 8 is **2.5**.

### 4.3 Duplicates, outliers, validation

```python
df.duplicated().sum()                            # whole-row repeats
df["Order_ID"].duplicated().sum()                # repeated IDs
df.drop_duplicates()
df.drop_duplicates(subset=["Order_ID"], keep="first")
df[(df["Rating"] < 1) | (df["Rating"] > 5)]      # rule check
```

★ `duplicated(subset="Ticket ID", keep=False)` marks **every** row in a repeated group. It selects rows; it deletes nothing.

**IQR rule:** IQR = Q3 − Q1. Flag values below Q1 − 1.5·IQR or above Q3 + 1.5·IQR.

★ Hours 1, 1, 1.5, 2, 2.5 | 2.5, 2.5, 3, 4, 8 → Q1 = 1.5, Q3 = 3, IQR = 1.5, upper fence 5.25, so 8 is flagged. **Flagged means investigate, not delete.** (That uses the median-of-halves method; Pandas' `quantile` interpolates and can give a slightly different Q1 and Q3.)

**Invalid values:** correct them if you know the truth, otherwise set to missing, remove, or go back to the source.

### 4.4 Text and categories

```python
df.columns = df.columns.str.strip().str.lower().str.replace(" ", "_")
df["region"]  = df["region"].str.strip().str.title()     # ' NORTH' → 'North'
df["payment"] = df["payment"].str.strip().str.upper()    # 'upi' → 'UPI'
df["category"] = df["category"].replace({"Elec": "Electronics", "Cloth": "Clothing"})
```

`.str.replace()` changes **part** of a string; `.replace()` swaps **whole** values. Check `df["region"].unique()` before and after. Case fixes will not repair a typo such as `N0rth`; map it with `.replace()`.

### 4.5 Data types

| Problem | Fix |
| --- | --- |
| Number stored as text | `pd.to_numeric(col, errors="coerce")` |
| Price like "₹1,200" | Remove symbols and commas, then `to_numeric` |
| Date stored as text | `pd.to_datetime(col, errors="coerce")` |
| Month or weekday needed | `.dt.month_name()`, `.dt.day_name()` |

`errors="coerce"` turns impossible values (such as 31 April) into missing (`NaN` / `NaT`) instead of stopping with an error.

### 4.6 Choosing the chart

| Question | Chart |
| --- | --- |
| Change over time | Line |
| Compare categories | Bar (horizontal if ranked or long labels) |
| How one number is spread | Histogram |
| Spread and outliers, or compare groups | Boxplot |
| Link between two numbers | Scatter |
| Many correlations at once | Heatmap |
| Parts of one total, few categories | Pie |

**Good chart:** answers one clear question, has a title, axis labels and units, and no clutter.

### 4.7–4.9 Code

```python
import matplotlib.pyplot as plt, seaborn as sns
plt.plot(month, orders); plt.bar(cat, n); plt.barh(cat, n); plt.pie(n, labels=cat)
plt.hist(df["time"], bins=10); plt.boxplot(df["time"]); plt.scatter(x, y)
plt.title("..."); plt.xlabel("..."); plt.ylabel("..."); plt.show()
corr = df[["hours", "cost", "score"]].corr()
sns.heatmap(corr, annot=True, cmap="coolwarm", vmin=-1, vmax=1, center=0)
```

- **Histogram:** few bins = quick overview; many bins = detail but noise. A histogram is for numbers in ranges; a bar chart is for named categories.
- **Boxplot:** box = middle 50% (Q1 to Q3), line = median, points beyond the whiskers = possible outliers.
- **Skew:** outliers pull the mean, not the median. Mean well above median = long right tail.
- **Correlation r** runs −1 to +1 and measures **linear** association only. ★ r = 0.91 is stronger than −0.42 (compare absolute values). ★ Correlation does not prove cause.
- After every chart write one observation and one possible action. "Fashion has the most orders and the highest return rate → check sizing information."

### 4.10 Case: bike sharing

Clean the daily data, plot rentals over time (trend and season), a histogram and boxplot for unusual days, a scatter of temperature vs rentals, and compare registered with casual users and clear with rainy days. Use the result to plan bike availability, event days and maintenance.

## Week 5 — Hypothesis testing

Week 5 is one idea applied ten ways: state a claim (H₀), measure how surprising the sample is if the claim were true (test statistic → p-value), and reject the claim only when the surprise is big enough (p < α). Every example uses a food-delivery company.

### 5.1 The 9 steps of any hypothesis test

1. **Define the problem.** e.g. app claims mean delivery time = 30 min.
2. **State hypotheses.** H₀ = the existing claim (always has "="): μ = 30. H₁ = what you investigate: μ ≠ 30 (two-tailed), μ > 30 (right-tailed), μ < 30 (left-tailed).
3. **Choose α** (significance level), usually 0.05 = 5% risk of rejecting a true H₀ (Type I error).
4. **Select the test.** Z: large sample or σ known. t: small sample, σ unknown. Chi-square: categorical data. ANOVA: more than two means.
5. **Collect a representative sample.**
6. **Compute the test statistic.**
7. **Find the p-value or critical value.** Two-tailed 5%: ±1.96. One-tailed 5%: 1.645 (sign by direction). One-tailed 1%: 2.33.
8. **Decide.** p < α → reject H₀; p ≥ α → fail to reject H₀. Critical-value method: reject if the statistic falls in the rejection region.
9. **Conclude in plain language.** Say "reject" or "fail to reject" — never "accept" or "prove" H₀.

**p-value** = probability, assuming H₀ is true, of a test statistic at least as extreme as the one observed. Small p = data would be very unusual if H₀ were true.

### 5.1 One-sample Z test

```latex
Z = \frac{\bar{x} - \mu_0}{\sigma / \sqrt{n}}
```

Use s in place of σ when n is large. Worked example: 40 deliveries, x̄ = 34.15, s ≈ 2.01 → SE = 2.01/√40 = 0.317 → Z = (34.15 − 30)/0.317 ≈ 13.08, p ≈ 4.43×10⁻³⁹. Since 13.08 > 1.96, reject H₀: the app takes longer than claimed on average.

- Python: `from statsmodels.stats.weightstats import ztest` → `z, p = ztest(delivery_times, value=30, alternative="two-sided")`. Alternatives: `"two-sided"`, `"larger"`, `"smaller"`.
- A printed p-value of 0.0 is rounding, not exactly zero.
- Trick from activity questions: if n and s stay the same, SE stays the same, so Z scales with (x̄ − μ₀). Original Z = 6.911 with x̄ − μ₀ = 0.93 → new x̄ − μ₀ = 0.50 gives Z = 6.911 × 0.50/0.93 ≈ 3.72.

### 5.2 One-proportion Z test

```latex
Z = \frac{\hat{p} - p_0}{\sqrt{p_0(1-p_0)/n}}
```

- Conditions: np₀ ≥ 5 and n(1 − p₀) ≥ 5.
- Example: claim 90% on time; 170 of 200 → p̂ = 0.85; SE = √(0.9×0.1/200) = 0.02121; Z = −0.05/0.02121 = −2.357; left-tailed critical −1.645; p = 0.0092 < 0.05 → reject. Claim not supported.
- Python: `from statsmodels.stats.proportion import proportions_ztest` → `proportions_ztest(170, 200, 0.90, alternative="smaller", prop_var=0.90)`. `prop_var=p0` makes it use the null proportion in the SE.
- Reverse question (activity): max successes for rejection = solve p̂ < 0.90 − 1.645×0.021213 = 0.8651 → x < 173.02 → **173**.

### 5.3 One-sample t test

```latex
t = \frac{\bar{x} - \mu_0}{s / \sqrt{n}}, \quad df = n - 1, \quad s = \sqrt{\frac{\sum (x_i - \bar{x})^2}{n-1}}
```

- Use when σ is unknown (and n is small).
- Example: 10 deliveries 28, 32, 35, 29, 31, 34, 33, 30, 36, 32 → x̄ = 32, Σ(x−x̄)² = 60, s = √(60/9) = 2.582, SE = 0.8165, t = 2.449, df = 9, right-tailed critical t = 1.833, p = 0.0184 → reject: mean > 30.
- Python: `from scipy.stats import ttest_1samp` → `ttest_1samp(data, 30, alternative="greater")`. scipy alternatives: `"two-sided"`, `"greater"`, `"less"`.
- Bigger n with same x̄ and s → smaller SE → bigger |t| (n 10 → 40 turns 2.449 into 4.90).
- Two-sided p ≈ 2 × one-sided p (in the observed direction): 2 × 0.0184 = 0.0368.

### 5.4 Two-sample Z test (independent means, σ known)

```latex
Z = \frac{(\bar{x}_1 - \bar{x}_2) - (\mu_1 - \mu_2)}{\sqrt{\sigma_1^2/n_1 + \sigma_2^2/n_2}}
```

- Example: Team A (company riders) n = 50, x̄ = 31.2, σ = 4.5; Team B (third-party) n = 60, x̄ = 28.8, σ = 4.0 → SE = √(0.405 + 0.2667) = 0.8196 → Z = 2.4/0.8196 = 2.93, p = 0.0034 → reject: means differ; B is 2.4 min faster in the sample.
- Business caution: significance doesn't prove the delivery model caused it (routes, restaurant wait, rider allocation, navigation, batching may matter).
- Python: `ztest(team_a, team_b, alternative="two-sided", usevar="unequal")`.
- Doubling both sample sizes divides SE by √2, so Z multiplies by √2 (2.93 → 4.14).
- Z is a standardized statistic, not a difference in minutes.

### 5.5 Two-proportion Z test (pooled)

```latex
\hat{p} = \frac{x_1 + x_2}{n_1 + n_2}, \quad Z = \frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\hat{p}(1-\hat{p})\left(\frac{1}{n_1} + \frac{1}{n_2}\right)}}
```

- Example: A 170/200 = 0.85, B 165/180 = 0.9167 → pooled p̂ = 335/380 = 0.8816 → SE = 0.03319 → Z ≈ −2.01, p ≈ 0.0446 → reject at 5% (not at 1%). B's on-time rate is 6.67 points higher.
- Python: `proportions_ztest([170, 165], [200, 180], alternative="two-sided")` — first list = successes, second = totals.
- Negative Z = first proportion lower. Switching to one-sided `"smaller"` keeps Z = −2.008 and halves p to 0.0223.
- Doubling both n with same proportions: Z × √2 → −2.008 × 1.414 = **−2.84**.

### 5.6 Paired (dependent) t test

Use when the same units are measured twice: before/after a system, same riders before/after training, same restaurants, same routes under two methods. Work on the differences dᵢ = Before − After, then run a one-sample t on them.

```latex
t = \frac{\bar{d} - \mu_{d0}}{s_d / \sqrt{n}}, \quad df = n - 1
```

- Example: 10 routes, differences 4, 2, 4, 2, 3, 4, 4, 3, 4, 2 → d̄ = 3.2, Σ(d−d̄)² = 7.60, s\_d = 0.9189, SE = 0.2906, t = 11.012, df = 9, critical 1.833 → reject. Mean 36.5 → 33.3 min.
- H₁: μ\_d > 0 when d = Before − After and you want to show a reduction.
- Python: `from scipy.stats import ttest_rel` → `ttest_rel(before, after, alternative="greater")`. It computes first input − second input.
- **Trap:** swapping inputs but keeping `"greater"` flips t to −11.012 and p to nearly 1.
- Both inputs must have equal length (one value per pair).

### 5.7 Independent two-sample t test

```latex
s_p^2 = \frac{(n_1-1)s_1^2 + (n_2-1)s_2^2}{n_1+n_2-2}, \quad t = \frac{\bar{x}_1 - \bar{x}_2}{s_p\sqrt{1/n_1 + 1/n_2}}, \quad df = n_1+n_2-2
```

- Example: bike (x̄ = 30.0, s = 1.83) vs scooter (x̄ = 36.7, s = 1.89), n = 10 each → s\_p² = 3.46, s\_p = 1.86 → t = −6.7/(1.86×0.447) = −8.05, df = 18, critical ±2.101 → reject. Bikes are faster.
- Python: `from scipy.stats import ttest_ind` → `ttest_ind(bike, scooter, equal_var=True, alternative="two-sided")`.
- `equal_var=True` = pooled variance (assume equal population variances). `equal_var=False` = **Welch's t-test** (no equal-variance assumption).

### 5.8 Chi-square test of independence

Tests whether two **categorical** variables are associated. H₀: independent.

```latex
E = \frac{\text{Row total} \times \text{Column total}}{\text{Grand total}}, \quad \chi^2 = \sum \frac{(O-E)^2}{E}, \quad df = (r-1)(c-1)
```

- Example (200 customers): Bike 70/20/10, Scooter 50/30/20 (Satisfied/Neutral/Dissatisfied). Expected 60/25/15 per row. χ² = 1.67+1.00+1.67+1.67+1.00+1.67 = 8.68, df = 2, critical 5.991, p = 0.013 → reject: satisfaction depends on mode (70% vs 50% satisfied).
- Python: `from scipy.stats import chi2_contingency` → `chi2, p, dof, expected = chi2_contingency(observed)`. Returns statistic, p-value, df, expected table. `correction=False` turns off Yates' correction (relevant for 2×2).
- Association ≠ causation.

### 5.9 F-test for equal variances

Compares the **spread** (consistency) of two independent groups. Put the larger variance on top.

```latex
F = \frac{s_{larger}^2}{s_{smaller}^2}, \quad df_1 = n_{larger}-1, \quad df_2 = n_{smaller}-1
```

- Example: scooter s² = 3.57, bike s² = 3.33 → F = 1.07; df (9, 9); two-tailed 5% uses α/2 = 0.025 → F\_critical = 4.03 → fail to reject. Bikes are faster, but both modes are equally consistent.
- Python: `np.var(x, ddof=1)` for sample variance (ddof=1 divides by n−1); then `from scipy.stats import f`; `f.cdf(F, df1, df2)` = left area, `f.sf(F, df1, df2)` = right area; two-tailed p = 2 × min of the two.

### 5.10 One-way ANOVA

Compares means of 3+ groups (one categorical factor, continuous outcome). H₀: μ₁ = μ₂ = μ₃. H₁: at least one mean differs.

```latex
SSB = \sum n_i(\bar{x}_i - \bar{x}_G)^2, \quad SSW = \sum\sum (x_{ij}-\bar{x}_i)^2, \quad SST = SSB + SSW
```

```latex
MSB = \frac{SSB}{k-1}, \quad MSW = \frac{SSW}{N-k}, \quad F = \frac{MSB}{MSW}
```

| Source | SS | df | MS | F |
| --- | --- | --- | --- | --- |
| Between (bike/scooter/e-bike) | 238.47 | 2 | 119.23 | 42.92 |
| Within | 75.00 | 27 | 2.78 |  |
| Total | 313.47 | 29 |  |  |

Means 30.0 / 36.7 / 31.9, grand mean 32.87. F\_critical(2, 27) = 3.35 → reject. ANOVA says a difference exists but not which pair — use **Tukey's HSD** post-hoc. Python: `from scipy.stats import f_oneway` → `f_oneway(bike, scooter, electric)`.

### 5.11 Case study — FastBite

| Question | Test | Result |
| --- | --- | --- |
| Bike mean < 32 min? | One-sample t (left) | t = −3.45 < −1.833 → significant |
| Bike vs scooter means | Independent t | t = −8.06 → significant |
| Route optimization reduced time? | Paired t | d̄ = 4.5, s\_d = 0.527, t = 27.0 → significant |
| Bike vs scooter variability | F-test | F = 1.07 < 4.03 → not significant |
| Satisfaction vs mode | Chi-square | χ² = 8.67 > 5.991 → significant |
| 3 modes' means | One-way ANOVA | F = 42.92 > 3.35 → significant |

Recommendations: prioritize bikes, keep route optimization (saves \~4.5 min), review scooter operations (parking, congested zones, routes). The difference between modes is in average time, not consistency.

## Week 6 — Linear regression

Regression measures how a numerical outcome changes when one or more predictors change, then uses that to predict. It shows association, not causation.

### 6.1 Why regression

- **Outcome (dependent, y):** the number you want to understand or predict (delivery time, electricity demand, maintenance cost).
- **Predictor (independent, X):** factor that explains it (distance, temperature, machine age).
- Four uses: Understand → Measure → Predict → Decide.
- Limitations: relationship ≠ causation; predictions are estimates; unexpected events; predicting outside the data range is unreliable; important variables may be missing.

### 6.2 Line of best fit

- A straight line summarizing the overall pattern; it passes through the centre of the cloud, not through every point.
- Fitted value = Intercept + Slope × Predictor.
- **Ordinary least squares (OLS)** picks the line that minimizes the **sum of squared residuals**. With an intercept, residuals sum to zero.
- Residual = actual − predicted. Positive residual = underprediction; negative = overprediction.

### 6.3 Simple linear regression in Python

```latex
\hat{y} = b_0 + b_1 x
```

Workflow: prepare data → choose X and y → create model → fit → inspect line.

```python
from sklearn.linear_model import LinearRegression
X = df[["Temperature"]]   # double brackets: sklearn needs a 2-D table
y = df["Demand"]
model = LinearRegression()
model.fit(X, y)
model.coef_[0], model.intercept_   # slope, intercept
model.predict(X)                     # fitted values
```

### 6.4 Interpreting slope and intercept

Example model: Demand = 29.68 + 7.27 × Temperature.

- **Slope b₁ = 7.27 MWh/°C:** each +1 °C is associated with \~7.27 MWh more predicted demand. Positive slope → outcome rises; negative → falls; near zero → little change.
- **Intercept b₀ = 29.68:** fitted demand when x = 0 (may be meaningless if 0 is outside the data).
- At 30 °C: 29.68 + 7.27×30 ≈ 247.78 MWh.
- Change in prediction for a change in x = slope × Δx (e.g. 4.5 min/km × 4 km = 18 min).

### 6.5 Predictions for new values

- `model.predict([[31]])` → ≈ 255 MWh. Several values at once: 31/33/35 °C → 255/270/284.
- **Fitted value** = estimate for an input already in the training data; **prediction** = estimate for a new input.
- **Interpolation** = inside the observed range (20–38 °C) → more reliable. **Extrapolation** = outside (53 °C) → the model still outputs a number, but it may be unreliable.
- Before trusting: in range? still linear? predictors missing? environment changed? precise enough?

### 6.6 Evaluating a regression model

Error = Actual − Predicted. Average signed error is misleading because +5 and −5 cancel to 0.

```latex
MAE = \frac{1}{n}\sum |y_i - \hat{y}_i|, \quad RMSE = \sqrt{\frac{1}{n}\sum (y_i - \hat{y}_i)^2}
```

- Example errors 5, −8, 6, −6, 8 → MAE = 6.6 MWh. Judge it against scale: 6.6 is small vs 250, huge vs 10.
- **MAE** treats all errors equally. Errors 5,5,5,5 and 1,1,1,17 both give MAE 5.
- **RMSE** squares errors, so large misses weigh more; the square root returns original units. Use it when big mistakes are costly. RMSE ≥ MAE always.
- **R²** = share of variation in y explained by the model (0.80 → 80%). It describes fit on the training data, not guaranteed accuracy on new data.
- Lower MAE/RMSE and higher R² = better.

### 6.7 Multiple regression

```latex
\hat{y} = b_0 + b_1 x_1 + b_2 x_2 + b_3 x_3
```

- Example: Delivery time = 10 + 2.5×Distance + 3×Stops + 4×Traffic. For 8 km, 3 stops, traffic 2 → 10 + 20 + 9 + 8 = 47 min.
- Each coefficient = change in prediction per unit of that predictor **holding the others constant** (Route B with 9 km → 49.5 min).
- Watch units: if A is in thousands of rupees, Rs 2,000 = 2 units.
- `statsmodels` gives more detail than sklearn:

```python
import statsmodels.api as sm
X = sm.add_constant(df[["Distance", "Stops", "Traffic"]])  # adds intercept
model = sm.OLS(df["Time"], X).fit()
print(model.summary())   # rsquared, rsquared_adj, F-stat, pvalues
```

- **R² vs adjusted R²:** R² can rise even when a useless predictor is added; adjusted R² penalizes extra predictors and rises only if the predictor helps enough.
- **F-test** (overall): H₀ = no predictor has a useful linear relationship. Prob(F) < 0.05 → model significant overall.
- **Coefficient p-values:** < 0.05 → that predictor is significant after accounting for the others. Lecture example: distance 2.63 (p < 0.001), stops 2.15 (p = 0.007), traffic 4.92 (p < 0.001).
- Size or sign of a coefficient never tells you significance — only its p-value does.

### 6.8 Scenario analysis

- Set a **baseline** (10 km, 2 stops, traffic 1), then change **one factor at a time** (longer route 15 km, more stops 5, heavy traffic 4), predict each, and compare against the baseline.
- Questions: which scenario is slowest? how much extra vs baseline? which factor matters most?
- Uses: route planning, risk, capacity allocation, delivery scheduling, contingency planning.
- Limits: depends on the fitted model; inputs must be realistic and inside the data range; predictions are not guarantees.
- Quick math: difference between scenarios = Σ coefficient × change in that predictor (intercept cancels).

### 6.9 Comparing regression models

| Model | Predictors | Verdict in lecture |
| --- | --- | --- |
| Basic | Distance | Easy, but misses stops and traffic |
| Operational | Distance, Stops, Traffic | **Recommended**: much lower MAE/RMSE, higher adjusted R², all significant |
| Expanded | + Package weight | Negligible gain; weight not significant |

Compare on four fronts: prediction error (MAE, RMSE), fit (R², adjusted R²), significance (F-test, p-values), and practicality (data availability, reliability, interpretability). More complex is not automatically better. An insignificant predictor may add nothing new, duplicate existing information, or be unstable.

### 6.10 Case study — Predicting retail sales

240 days of data: Advertising Spend, Discount %, Customer Footfall, Weekend (1/0 dummy), Competitor Price Index → Daily Sales. Steps: load → EDA → visualize → simple regression → multiple regression → evaluate → scenario analysis → business insights. A dummy variable's coefficient (e.g. Weekend = 100) is the extra predicted sales on weekends vs weekdays, holding others constant.

## Week 7 — Non-linear models and classification

Week 7 fixes two gaps in linear regression: curved relationships (polynomial regression) and yes/no outcomes (logistic regression).

### 7.1 Limitations of linear models

- Linear regression assumes a **constant rate of change**, so it can't capture curves and predicts poorly when the relationship bends.
- Non-linear business patterns: advertising vs sales (diminishing returns), price vs demand (falls sharply after a point), satisfaction vs retention (jumps after a threshold), experience vs productivity, discount vs purchase rate.
- Why demand bends: budget limits, products unattractive past a price, diminishing discount effects, psychology and competition.
- Lecture data: price 10/15/20/30/40/50 → demand 1000/900/600/220/50/10 (the drop is not constant).
- **Warning signs:** curved scatter plot, patterns in residual plots, poor linear fit, unrealistic predictions, business knowledge of thresholds or diminishing returns.
- Underfitting = too simple, misses the pattern; overfitting = too flexible, follows noise.

### 7.2 Polynomial regression in Python

Fits a curve by adding powers of x as extra features, then running ordinary linear regression on them.

| Model | Formula | Shape |
| --- | --- | --- |
| Linear | b₀ + b₁X | Straight line |
| Degree 2 (quadratic) | b₀ + b₁X + b₂X² | One bend / U or ∩ |
| Degree 3 (cubic) | b₀ + b₁X + b₂X² + b₃X³ | S-shape / two bends |

```python
from sklearn.preprocessing import PolynomialFeatures
from sklearn.linear_model import LinearRegression
poly = PolynomialFeatures(degree=2)          # include_bias=True by default adds a column of 1s (X^0)
X_poly = poly.fit_transform(X)               # columns: 1, X, X^2
model = LinearRegression().fit(X_poly, y)
```

- Age vs annual spending example: coefficient of Age = +44.165, Age² = −0.512 → spending rises then falls (downward-opening curve), peaking around age 40–45.
- **Counting features:** `include_bias=False` drops the constant. One input, degree 3 → \[x, x², x³\]. Two inputs (a, b), degree 2 → \[a, b, a², ab, b²\] = 5 columns (the interaction term ab counts).

### 7.3–7.4 Comparing linear and non-linear models

- Always **plot first**. Straight cloud → linear; one bend → degree 2; two bends or S → degree 3.
- Compare with R² (higher better), MAE, MSE/RMSE (lower better).

| Metric (demand data) | Linear | Polynomial deg 2 |
| --- | --- | --- |
| R² | 0.9483 | 0.9997 |
| MAE | 25.11 | 1.89 |
| RMSE | 29.36 | 2.22 |

A linear fit to a curve underpredicts at the ends and overpredicts in the middle. But a very flexible model can overfit: if a degree-5 polynomial has training MSE 4 and test MSE 65 while linear has 25/30, the linear model is better on test data.

### 7.5 Classification problems

- **Classification** predicts a category (label) instead of a number: churn/no churn, default/no default, spam/not, fraud/not, pass/fail.
- Labels are discrete, usually coded **1 = Yes/positive, 0 = No/negative**.
- **Binary** = two labels; **multi-class** = more than two (product category, ticket type, priority high/medium/low).
- Why not regression: it outputs numbers like 11.73 or −0.3 that are neither a probability nor a label.

|  | Regression | Classification |
| --- | --- | --- |
| Predicts | A number | A category |
| Output | Continuous | Discrete |
| Question | How much? | Which category? |
| Examples | Sales, price, demand | Churn, default, spam |
| Models | Linear, polynomial, Ridge, Lasso | Logistic regression, decision tree |

### 7.6 Logistic regression intuition

Logistic regression is a **classification** model despite the name. It outputs a probability (0 to 1) and converts it to a label with a threshold (default 0.5).

```latex
\text{Odds} = \frac{p}{1-p}, \qquad \log\left(\frac{p}{1-p}\right) = b_0 + b_1 x, \qquad p = \frac{1}{1 + e^{-(b_0 + b_1 x)}}
```

- The **sigmoid (S-curve)** squeezes any score z into (0, 1): z very positive → p near 1; z = 0 → p = 0.5; z very negative → p near 0.
- Odds: p = 0.2 → 0.25; p = 0.5 → 1; p = 0.8 → 4 (four times more likely). Ranges: x and log-odds (−∞, ∞); odds \[0, ∞); p (0, 1).
- **Decision boundary:** p ≥ 0.5 exactly when z = b₀ + b₁x ≥ 0. So for z = −3 + 0.6x, the smallest x classified "yes" is x = 5.
- Worked: log-odds = −1.5 + 0.4×5 = 0.5 → p = 1/(1 + e^−0.5) ≈ 0.622.
- Named after the logistic function (first used for population growth that levels off).

### 7.7 Logistic regression in Python

```python
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
X = df[["Age", "Income", "Website_Visits"]]
y = df["Purchase"]                       # 1 = purchased, 0 = not
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
model = LogisticRegression()
model.fit(X_train, y_train)               # learns parameters from training data
labels = model.predict(X_test)            # 0/1 labels
prob = model.predict_proba(X_test)        # 2 columns: P(class 0), P(class 1)
```

Business use: target only high-probability customers (0.94, 0.81 → premium offer; 0.38 → regular promo; 0.09 → no campaign).

### 7.8 Interpreting classification output

- Two outputs: **probability score** (`predict_proba`, column 1 = P(churn)) and **class label** (`predict`, using 0.5).
- Risk bands (churn example): ≥ 0.80 very high → call + offer; 0.60–0.79 high → retention email; 0.40–0.59 medium → monitor; < 0.40 low → no action.
- **Changing the threshold:** custom labels via `(prob[:, 1] >= 0.7).astype(int)`.

| Threshold | Effect | When to use |
| --- | --- | --- |
| 0.3 (lower) | Flags more positives → fewer missed, more false positives | Missing a churner is costly |
| 0.5 (default) | Balanced | General use |
| 0.7 (higher) | Flags fewer → more missed, fewer false positives | Budget is tight |

### 7.9 Evaluating logistic regression

Regression metrics don't apply because a category is simply right or wrong.

- **Accuracy** = correct ÷ total (12 of 15 → 80%). `from sklearn.metrics import accuracy_score`.
- **Confusion matrix** (rows = actual, columns = predicted):

|  | Predicted 0 | Predicted 1 |
| --- | --- | --- |
| **Actual 0** | True Negative (TN) | False Positive (FP) |
| **Actual 1** | False Negative (FN) | True Positive (TP) |

- Loan default (1 = default): TP = defaulter caught; TN = good customer approved; **FP = good customer rejected** (lost revenue); **FN = defaulter approved** (financial loss — usually worse for a bank).
- Accuracy = (TP + TN) / total. Example matrix 80/10/5/25 → (80 + 25)/120 = 87.5%.
- Python: `from sklearn.metrics import confusion_matrix, ConfusionMatrixDisplay` to compute and plot as a heatmap.
- Look at both accuracy and the types of error before deploying.

### 7.10 Case study — Customer purchase and spending

100 customers (Age, Income, Website\_Visits, Monthly\_Spend, Purchase). Two questions, two models:

- How much will a customer spend? (number) → **polynomial regression** on website visits; spending rises with visits but flattens at higher levels.
- Will a customer purchase? (yes/no) → **logistic regression** on age, income, visits.

## Week 8 — Overfitting, regularization and cross-validation

Week 8's message: a simpler model you can validate and explain usually beats a complex one. The tools are train-test split, feature selection, Ridge/Lasso and cross-validation.

### 8.1 Why simpler models win

- **Complexity** = how many variables/parameters a model fits and what shape it assumes.
- **Overfitting** = the model memorizes training data, including noise, and fails on new data (student who memorizes past papers).
- **Bias** = error from a too-simple model (underfitting). **Variance** = error from a too-flexible model chasing noise (overfitting).

|  | Underfitting | Best fit | Overfitting |
| --- | --- | --- | --- |
| Complexity | Too low | Balanced | Too high |
| Training accuracy | Low | Moderate–high | Very high |
| Test accuracy | Low | High | Low |

- FreshMart: simple model (3 variables) 82% train / 79% real; complex (47 variables) 98% train / 51% real.
- Netflix Prize: the $1M 107-model blend was never deployed; a simpler model runs in production.
- **Warning signs:** train beats test by 10–15%+; variables with no business logic; small input changes cause big swings; nobody can explain a prediction; sudden decay over time.

### 8.2 Train-test split

- Split before training: **70–80% train, 20–30% test**. The test set stays locked until the end.
- Online store example: 94% score on training data, 61% in real use → ₹2 crore of unsold stock.

```python
from sklearn.model_selection import train_test_split
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=42)
model = LinearRegression().fit(X_train, y_train)
model.score(X_test, y_test)   # R^2 on unseen data = the score to report
```

- `test_size=0.3` → 30% test. `random_state=42` → same split every run. 10 rows → 7 train / 3 test; 120 rows with 0.25 → 90/30; 200 with 0.2 → 160/40.
- Lecture: test R² = 0.74 vs 0.96 when scored on training data (that is cheating).
- Mistakes: testing on training data; test set too small (5%) or too large (50%). Very small data → use cross-validation.

### 8.3 Feature selection basics

- **Feature** = an input column (predictor, independent variable, attribute).
- Remove **irrelevant** (no link to target), **redundant** (two features saying the same thing, e.g. correlation 0.95 with each other) and **noisy** features.
- Too many features → false patterns, overfitting, black box, slow. FMCG case: 23 variables gave 58% real accuracy; 4 features gave 84%.

| Method | How | Note |
| --- | --- | --- |
| Filter | Statistics such as correlation, variance | Quick first check (used this week) |
| Wrapper | Tries feature combinations | More accurate, slower |
| Embedded | Model selects while training | e.g. Lasso |

- Correlation r ranges from −1 to +1. Strong positive or strong negative → keep. Near 0 → drop candidate. Rule of thumb: |r| < 0.3. A negative correlation is NOT a reason to drop.
- `df.corr()` gives all pairwise correlations. Correlation ≠ causation (ice cream and drowning).
- Lecture: dropping Competitor\_Price (r ≈ 0.06) raised test R² from 0.36 to 0.93.
- Limitation: one-at-a-time correlation misses redundancy between predictors.

### 8.4 Regularization intuition

Regularization adds a penalty for large coefficients, so the model trades a little training error for stable, simpler coefficients (shrinkage). λ (alpha in sklearn) sets the penalty strength: λ = 0 → ordinary least squares; larger λ → more shrinkage.

```latex
\text{Ridge (L2): } \; J = \sum (y_i - \hat{y}_i)^2 + \lambda \sum w_j^2
```

```latex
\text{Lasso (L1): } \; J = \sum (y_i - \hat{y}_i)^2 + \lambda \sum |w_j|
```

- Why needed: correlated features (ad spend and discount) give huge, opposite-sign coefficients (−12.3 and +301.2); Ridge shrinks them to 2.8 and 0.2. E-commerce case: a 1% discount change swung forecasts by ₹50 lakh before regularization.
- **Ridge worked example:** one sale, size 2, price 6, λ = 1. w = 3 → error 0 + penalty 9 = 9. w = 2 → error 4 + penalty 4 = 8 → Ridge prefers w = 2.
- **Lasso worked example:** useless feature (shoe size). w = 0.1 → 0.04 + 0.1 = 0.14; w = 0 → 0 → Lasso sets it to exactly 0.
- Penalty arithmetic: w = (3, −2, 0), λ = 2 → Ridge 2×(9+4+0) = 26; Lasso 2×(3+2+0) = 10.

|  | Ridge (L2) | Lasso (L1) |
| --- | --- | --- |
| Penalty | λ Σ w² | λ Σ \|w\| |
| Effect | Shrinks all toward 0, never exactly 0 | Can set some exactly to 0 |
| Feature removal | No | Yes (automatic selection) |
| Best when | All features matter a little; want stable coefficients | Some features are useless |
| Not sure? | Start with Ridge, then compare both on test data |  |

### 8.5 Ridge regression in Python

```python
from sklearn.linear_model import Ridge
ridge = Ridge(alpha=1.0).fit(X_train, y_train)
ridge.coef_, ridge.score(X_test, y_test)
```

- House prices (10 houses, 6 features incl. a Noise\_Feature): Bedrooms −2.65 → 0.12, Age 5.36 → 0.98, Distance −6.77 → −1.09; R² 0.98 → 0.99.
- alpha 0.01 ≈ plain linear; 1 = mild, good balance; 100 = heavy shrinkage; 1000 = underfits. Find alpha by testing.
- Regularized models assume features are on comparable scales (scale features, fitting the scaler on training data only).

### 8.6 Lasso regression in Python

```python
from sklearn.linear_model import Lasso
lasso = Lasso(alpha=0.1).fit(X_train, y_train)
lasso.coef_    # zeros = features removed
```

- Marketing data (6 features): at alpha 0.1 Lasso zeroed **Influencer\_Cost**, not Noise\_Feature (−0.0248, near zero). It zeroes whatever the penalty finds weakest. R² stayed 0.99.
- Higher alpha → more zeros: alpha 1 removed 4; alpha 100 left only TV\_Ad\_Spend. More zeros are likely but not guaranteed at every step.
- Business reading: keep TV and social media; cut influencer spend. But a zero coefficient doesn't prove zero causal effect.

### 8.7 Comparing Linear, Ridge and Lasso

- Same data, same split, compare R², MAE and RMSE on test data.
- Lecture result: all three R² = 0.99 with similar MAE/RMSE → choose **Lasso** (same accuracy, fewer inputs, clear insight).
- Rule: equal accuracy → choose the simpler, more explainable model. Unsure → compare all three and pick lowest test RMSE.
- Mistakes: comparing on training accuracy; choosing on R² alone; ignoring what Lasso removed; huge alpha unchecked; assuming the winner here wins on every dataset.
- Alpha values of Ridge and Lasso are not directly comparable (different penalties).

### 8.8 Cross-validation intuition

- A single split's score depends on luck (which rows land in test). Cross-validation is like averaging five exams instead of one.
- **K-fold:** cut data into K equal folds (usually 5 or 10); each round one fold tests and K−1 train; every row is tested exactly once; average the K scores.
- Example 5 folds: 0.91, 0.88, 0.93, 0.87, 0.90 → mean 0.898.
- FMCG case: one split R² 0.91 (lucky), 5-fold CV 0.74, real use 0.67.
- Read both the **mean** and the **spread**: \[0.91, 0.89, 0.92, 0.90, 0.88\] → stable; \[0.95, 0.60, 0.88, 0.51, 0.92\] → unreliable.
- Use CV for small data, important decisions, comparing models, models going live. One split is fine for huge data or a quick check.
- Don't use K = 2; CV doesn't fix bad data; it's still an estimate, not a guarantee.

|  | Cross-validation | Bootstrap |
| --- | --- | --- |
| Sampling | Without replacement; each row tested once | With replacement; rows can repeat or be skipped |
| Repeats | K times | Hundreds or thousands |
| Purpose | Stable performance estimate | Uncertainty of a statistic or coefficient |

### 8.9 Cross-validation in Python

```python
from sklearn.model_selection import cross_val_score
scores = cross_val_score(LinearRegression(), X, y, cv=5, scoring='r2')   # array of 5 scores
scores.mean(), scores.std()
```

- No upfront split needed — CV splits internally. Each fold's validation size = rows passed ÷ cv (160 training rows, cv=5 → 32).
- `np.std()` uses population SD (ddof=0) by default: \[0.83, 0.85, 0.84, 0.86, 0.82\] → mean 0.84, std ≈ 0.0141.
- Best case: high mean + low std. High mean + high std = not trustworthy. Compare models on identical folds and pick better mean with lower std.

### 8.10 Case study — Marketing response model

FMCG company, 15 campaigns: TV\_Spend, Digital\_Spend, Discount\_Pct, Influencer\_Cost, Campaign\_Duration → Sales\_Uplift (%). Tasks: (1) fit Linear, Ridge (alpha 1.0), Lasso (alpha 0.1) and compare R²/MAE/RMSE; (2) see which channels Lasso zeroes and what that means for budget; (3) 5-fold CV on all three, compare mean R² and std; (4) recommend a model and a budget reallocation.

## Week 9 — Regression diagnostics

**The idea:** a model can run, show a high R² and still be unreliable. Diagnostics check whether you can trust it before a business acts on it.

### 9.1 What to check and why

**Residual** e = y − ŷ (actual − predicted). Actual 8.40 lakh, predicted 7.95 lakh → +0.45 lakh: the model **under-predicted**.

In a good model the residuals average about zero, show no pattern against fitted values, and keep an even spread.

| Assumption | Plain meaning | How to check | Sign of trouble |
| --- | --- | --- | --- |
| Linearity | Straight-line link | Residuals vs fitted | Curve or U-shape |
| Independence | One error does not affect the next | Residuals in data order | Runs or cycles |
| Constant variance | Errors equally spread | Residuals vs fitted | Funnel |
| Normality of errors | Bell-shaped errors | Histogram, Q-Q plot | Skew, tails off the line |
| No multicollinearity | Predictors not copies of each other | Correlation matrix, VIF | r > 0.8, VIF > 5 |

**Loan example:** without diagnostics the bank would miss that income and credit limit overlap and that errors are large for high-value customers.

### 9.2–9.3 Residual plots

Ice-cream sales, ŷ = 60 + 5x (x = student population). At x = 2, actual 58 vs predicted 70 → residual −12. Plotted against x, the residuals form an even band around zero, so the straight line and the t and F tests are fine.

| Pattern | Meaning | Fix |
| --- | --- | --- |
| Random even band | Healthy | Nothing |
| Curve | Wrong shape | Add x² or another predictor |
| Funnel | Unequal variance | Transform y, weighted least squares |

With one predictor, plots against x and against ŷ look the same. With several predictors, plot against **ŷ**, because it combines them all.

TV advertising example: Sales = 6.95 + 0.055 × TV (r = 0.90, 200 observations). Every extra unit of TV spend adds about 0.055 units of sales.

```python
import statsmodels.api as sm
model = sm.OLS(y, sm.add_constant(X)).fit()
resid = y - model.predict(sm.add_constant(X))
plt.scatter(model.fittedvalues, resid); plt.axhline(0, color="red")
```

- ★ Mean residual = 0 does **not** prove predictions are accurate or that other assumptions hold. OLS with an intercept forces it.
- ★ A symmetric histogram tells you about normality, not constant variance.
- ★ Non-normal residuals do not bias OLS coefficients; they affect the tests.

### 9.4–9.5 Multicollinearity

Two predictors carry nearly the same information (TV and digital budgets raised together), so the model cannot split their effects.

- **Hurts:** coefficients jump when data change slightly, standard errors inflate, signs flip, useful predictors look insignificant.
- **Does not hurt much:** overall prediction. In the lecture, dropping one quarter moves TV from 3.1 to 1.4 and digital from 0.2 to 1.9, yet their total and R² barely move.

**VIF** = 1 ÷ (1 − R²ⱼ), where R²ⱼ comes from regressing predictor j on all the others.

| VIF | Read as |
| --- | --- |
| 1 | No overlap |
| 1–5 | Mild, acceptable |
| 5–10 | Investigate |
| > 10 | Severe |

- ★ R²ⱼ = 0.84 → 6.25; R²ⱼ = 0.96 → 25.
- √VIF is how many times wider the standard error gets. VIF 8.6 → about 2.9×.
- Salary example: Experience 256.4, Age 257.8, Education 1.39. Experience and Age explain each other; keep one.
- Marketing mix: TV 79.55, Digital 79.15, Radio 1.64 (TV–Digital r = 0.99).
- ★ A correlation matrix only sees **pairs**. Overlap spread across three or more predictors needs VIF.

```python
from statsmodels.stats.outliers_influence import variance_inflation_factor
Xc = sm.add_constant(X)
[variance_inflation_factor(Xc.values, i) for i in range(1, Xc.shape[1])]
```

**Fixes:** drop one, combine them ("total ad spend"), collect more varied data, ridge regression, or principal components.

**Standard error by hand** (x = 1…5, ŷ = 2.2 + 0.6x, SSE 2.40): Sₑ = √(2.40/3) = 0.894; S_b1 = 0.894/√10 = 0.283; t = 0.60/0.283 = 2.12; 95% interval 0.60 ± 3.18 × 0.283 = **−0.30 to 1.50**. It includes zero, so five points cannot establish a positive slope.

### 9.6–9.7 Outliers and influence

| Kind | Meaning | Rule of thumb |
| --- | --- | --- |
| Outlier | Large residual | Standardised residual beyond ±3 |
| High leverage | Extreme x value | Hat value > 2(k + 1)/n |
| Influential | Removing it moves the line | Cook's distance > 1 |

**Diwali order:** 29 normal kirana orders plus one bulk order (₹48,000 ad spend → ₹4.8 lakh sales).

| | Without it | With it |
| --- | --- | --- |
| Slope | 4.42 | 5.53 (+25%) |
| Intercept | 21.78 | 1.05 |
| R² | 0.935 | 0.718 |

| Order | Unusual in | Verdict |
| --- | --- | --- |
| Wedding order (normal spend, high sales) | y only | Outlier only |
| New hypermarket (extreme spend, low sales for it) | x, and pulls the line | Influential |
| Diwali order | Both | Both |

★ A small residual can still be influential, because the point drags the line towards itself.

**Salary screening (20 employees):** mean ₹56,800, median ₹54,500, SD ₹21,513, Q1 49,500, Q3 60,500.

- IQR rule: limits ₹33,000 to ₹77,000 → flags E19 (₹15,000) and E20 (₹1,35,000).
- Z rule |z| > 3: flags only E20 (z = 3.64). E19 is z = −1.94, because E20 inflates the SD and **masks** it.
- Without the two, the mean falls ₹2,022 and the SD ₹14,412; the **median does not move**.
- Act: verify against source → explain genuine values → correct only proven errors → report the median and IQR.

★ Watch `> 3` against `>= 3` in code, and remember that a flag means "review", not "delete".

### 9.8 Heteroscedasticity

The spread of errors changes across the range: near $10K predicted sales the errors are a few thousand; near $90K they swing by $20K.

- Coefficients stay **unbiased**. Standard errors, p-values and intervals are wrong.
- **Fix:** log or square-root of y, weighted least squares, robust standard errors, or separate models per group.
- ★ Keep the same OLS coefficients and only repair the inference → **robust standard errors**. Never delete the high-variance group.
- ★ Variance ratio = (larger SD ÷ smaller SD)². SD 12 vs 3 → 16.

### 9.9 Case: diagnosing a sales model (100 regions)

| Check | Result | Verdict |
| --- | --- | --- |
| Fit | R² 0.969, MAE 7.52, RMSE 9.63 | Strong; RMSE > MAE hints at a few big misses |
| Mean residual | 0.0000 | Centred |
| Spread ratio (high/low tier) | 1.47 (< 2) | Variance stable |
| Outliers | 5 of 100; Region 31 is worst (−3.56σ) | Investigate |
| VIF | 1.00–1.02 | No overlap |

**★ The six-step checklist, in order:** linearity → independence → constant variance → normality → multicollinearity (VIF < 5) → influence (Cook's < 1).

★ **Overfitting signal:** train R² 0.96, test R² 0.81. ★ RSS improvement % = (RSS_A − RSS_B) ÷ RSS_A × 100.

### 9.10 Extra points from the slides

- The error assumptions are what make the t-test, F-test and intervals valid. Break them and those can mislead.
- **VIF inside the standard error:** S_b = Sₑ ÷ √Σ(xⱼ − x̄ⱼ)² × √VIF. At VIF 8.6, 20 quarters of data tell you as much about TV alone as 2–3 independent quarters.
- Severe multicollinearity = VIF > 10, which is the same as auxiliary R² > 0.90. Salary case: Experience on the other predictors gives R² 0.9961 → 1/0.0039 ≈ 256.
- ★ Exact link (Electricity = 2 × Hours + 5) → correlation 1 → **perfect** multicollinearity. Drop either.
- Always **plot before you fit**: R² can look fine while one point steers the line.
- Flag for review if **either** rule fires: `IQR_Outlier | Z_Outlier`.
- To detect heteroscedasticity without a plot, split the data into low and high groups and compare residual spread. A ratio under 2 is fine.

## Week 10 — Time-series forecasting

**The idea:** find which patterns the series contains, pick a method that suits them, and compare methods by their errors.

### 10.1 Components

| Component | Time frame | Example |
| --- | --- | --- |
| Trend | Whole period | App growing for years |
| Cyclicality | Longer than 1 year | Business cycle |
| Seasonality | Repeats within a year | Festive-quarter peak |
| Irregularity | Sudden, unexplained | Strike, lockdown |

- **Stationary** = none of the first three, only irregular movement. Naïve, averaging and smoothing methods suit it.
- ★ A drop that repeats in the same quarter every year is **seasonality**, not a cycle.
- ★ **Multiplicative** (Y = T × C × S × I): swings grow with the level. **Additive:** swings stay the same size.

### 10.2 Measuring error

e = actual − forecast. Positive error → the forecast was too low.

| Metric | Formula | Lecture value | Tells you |
| --- | --- | --- | --- |
| ME | Σe ÷ n | 52.43 | Bias (signs cancel) |
| MAD | Σ\|e\| ÷ n | 67.45 | Typical miss, in units |
| MSE | Σe² ÷ n | 5,584.7 | Punishes big misses |
| MPE | Σ(e/x × 100) ÷ n | 3.18% | Bias in % |
| MAPE | Σ(\|e\|/x × 100) ÷ n | 4.03% | Typical miss in % |

★ Multiply all data by 10: MAPE unchanged, MAD × 10, MSE × 100. Use MAPE to compare series of different size.

### 10.3–10.4 Smoothing

| Method | Forecast | Watch out |
| --- | --- | --- |
| Naïve | Last value | Misses trend and season |
| Simple / moving average | Mean of the last n | Choosing n; lags a trend |
| Weighted moving average | Σ(w·x) ÷ Σw | Divide by the **sum of weights** |
| Exponential smoothing | F(t+1) = αX(t) + (1 − α)F(t) | Choosing α |

**Moving average, 4 months:** Jan–Apr = 1,056 + 1,345 + 1,381 + 1,191 = 4,973 ÷ 4 = **1,243.25** for May. Actual 1,259 → error +15.75. Over May–Dec: MAD 80.25, MSE 9,808, MAPE 6.28%.

**Weighted (4, 2, 1, 1):** (4 × 1,191 + 2 × 1,381 + 1,345 + 1,056) ÷ 8 = **1,240.88**.

**Exponential:** actual 5%, forecast 6%. α = 0.3 → 5.7%; α = 0.7 → 5.3%. A larger α reacts faster. Weights on older data fall as α(1 − α)ᵏ: for α = 0.5 they are 0.5, 0.25, 0.125 ….

```python
y.rolling(4).mean().shift(1)          # moving-average forecast
y.ewm(alpha=0.3, adjust=False).mean() # smoothed level; shift(1) for a forecast
```

★ Without `shift(1)`, `rolling(3).mean()` includes the current value, so it is not a forecast. After the shift the first n values are `NaN`.

### 10.5 Trend analysis

Regress y on time t. Remove seasonality first.

UPI volume FY18–FY26 (0.92 to 241.62 billion):

| Model | R² | Comment |
| --- | --- | --- |
| Linear | 0.891 | Predicts negative volumes early and falls 40 billion short in FY26 |
| Quadratic: 15.29 − 16.04t + 4.61t² | 0.998 | Captures accelerating growth; all terms significant |

From the fitted equation, FY27 (t = 10) ≈ **316 billion**. Treat it as an extrapolation: a quadratic keeps accelerating forever, and real growth does not. ★ A perfect fit on past data does not guarantee future accuracy.

`np.polyfit(t, y, 2)` fits it; `np.polyval(coef, 10)` predicts.

### 10.6–10.7 Decomposition (multiplicative)

1. **Centre:** centred 4-quarter moving average → T·C. Two 4-quarter totals ÷ 8: (16,498 + 16,612) ÷ 8 = **4,138.75** for Y1 Q3.
2. **Divide:** actual ÷ T·C × 100 → S·I. 4,224 ÷ 4,138.75 × 100 = **102.06**.
3. **Trim and average:** for each quarter drop the highest and lowest ratio and average the rest → S. Q1: (96.84 + 100.09) ÷ 2 = **98.47**.
4. **Deseasonalise:** actual ÷ (S/100). 4,009 ÷ 0.9847 = **4,071**.
5. **Forecast:** trend of the deseasonalised data × S/100.

Seasonal indices: Q1 98.47, Q2 105.87, Q3 100.53, Q4 95.13 (100 = average quarter; they should add to 400).

- Why bother: orders fell from Q3 to Q4 in **every** year. That is the season, not bad news.
- ★ Index 70 means 30% **below** the underlying level.
- ★ `cma = y.rolling(4).mean().rolling(2).mean().shift(-2)`

### 10.8–10.10 Case: CoolNest air coolers (20 quarters)

Sales rise each year, peak in Q2 and dip in Q4.

| Method | MAD | MAPE |
| --- | --- | --- |
| Naïve | 481.2 | 26.9% |
| Weighted MA (3, 2, 1) | 410.5 | 22.9% |
| Moving average (3) | 378.6 | 20.8% |
| Exponential (α = 0.3) | 328.2 | 17.5% |
| Quadratic trend | 315.8 | 18.3% |
| Linear trend | 313.9 | 18.1% |
| **Decomposition + trend** | **29.5** | **1.8%** |

Indices 0.910, 1.365, 0.941, 0.784; trend = 1218.0 + 41.09t. Year 6 Q1: (1218.0 + 41.09 × 21) × 0.910 = **1,893**. Then 2,898, 2,035 and 1,729.

**Act:** build stock and hire before Q2; cut orders and plan discounts for Q4; recompute the indices as data arrive. **Lesson:** with strong seasonality, only the method that models it works.

## Week 11 — Classification: decision trees and random forests

**The idea:** a tree asks yes/no questions that split data into purer groups. A forest lets many trees vote, which is steadier than trusting one.

### 11.1 The tree

- **Supervised** method for classification (mostly) and regression.
- **Root node** = all the data. **Internal (decision) node** = a further split. **Leaf** = the answer.
- **Splitting** = dividing a node. **Pruning** = removing unwanted branches.
- **Algorithm:** start with all data → choose the best attribute using an attribute selection measure (ASM) → split → repeat on each subset until pure or a limit is reached.
- **Job-offer example:** salary ₹50,000–80,000? No → decline. Yes → office close? Yes → accept, No → decline.

| Strengths | Weaknesses |
| --- | --- |
| Easy to read and explain | Overfits easily |
| Handles non-linear patterns | **Unstable:** small data changes can give a different tree |
| Shows which variables matter | Costly with very many features |

Uses: campaign targeting, customer retention, disease risk, fraud detection.

### 11.3 Impurity and the best split

**Impurity** = how mixed a node is. 6 defaults and 0 non-defaults is pure; 3 and 3 is the worst case. A good split reduces it.

| | Entropy / information gain | Gini index |
| --- | --- | --- |
| Formula | H = −Σ pᵢ log₂ pᵢ | 1 − Σ pᵢ² |
| Two-class range | 0 to 1 | 0 to 0.5 |
| Used by | ID3 | CART (binary splits) |
| Choose | **Highest** information gain | **Lowest** weighted Gini |
| Cost | Uses logs, slightly slower | Faster |

**Information gain = H(parent) − weighted H(children)**, each child weighted by its share of rows.

**Worked: loan default, 6 customers (3 default, 3 not), H(parent) = 1.**

| Split | Children | Weighted entropy | Gain |
| --- | --- | --- | --- |
| **Income** | High: 0/3, Low: 3/0 — both pure | 0 | **1.000** ← choose |
| Existing loan | Yes: 2/1, No: 1/2 — each 0.918 | 0.918 | 0.082 |

### 11.4–11.5 Worked Gini example: play golf? (14 days)

**First split:**

| Attribute | Groups (yes/no) | Weighted Gini |
| --- | --- | --- |
| **Outlook** | Sunny 2/3 (0.48), Overcast 4/0 (0), Rain 3/2 (0.48) | 5/14 × 0.48 + 0 + 5/14 × 0.48 = **0.342** ← lowest |
| Humidity | High 3/4 (0.489), Normal 6/1 (0.244) | 0.367 |
| Wind | Weak 6/2 (0.375), Strong 3/3 (0.5) | 0.428 |
| Temperature | Hot 2/2 (0.5), Cool 3/1 (0.375), Mild 4/2 (0.445) | 0.439 |

**Second split:**

- **Overcast** is all Yes → leaf.
- **Sunny:** Temperature 0.2, **Humidity 0**, Wind 0.466 → split on Humidity.
- **Rain:** Temperature 0.466, Humidity 0.466, **Wind 0** → split on Wind.

> **Slide slip:** the slide shows the Sunny–Wind Gini as 0.3596. With Weak 1/2 the Gini is 1 − (1/3)² − (2/3)² = 0.444, not 0.266, so the weighted value is 3/5 × 0.444 + 2/5 × 0.5 = **0.466**. Humidity still wins.

**Final tree:** Overcast → Yes. Sunny + High humidity → No; Sunny + Normal → Yes. Rain + Weak wind → Yes; Rain + Strong wind → No.

### 11.2 Python

```python
from sklearn.tree import DecisionTreeClassifier, plot_tree
X = df[["Income", "CreditScore", "PreviousLoan"]];  y = df["Default"]
model = DecisionTreeClassifier(max_depth=3, random_state=42).fit(X, y)
plot_tree(model, feature_names=X.columns, class_names=["No Default", "Default"], filled=True)
model.predict([[35, 600, 1]])      # same column order as X
```

- Reading a node: the rule, `gini`, `samples`, `value` (count per class), `class`. **Left branch = True.**
- Slide example: 6 repaid, 4 defaulted → Gini = 1 − (0.6² + 0.4²) = **0.48**. Splitting at credit score ≤ 615 gives two pure leaves.
- `criterion="entropy"` switches from Gini.

### 11.6 Overfitting

| Shallow tree | Deep tree |
| --- | --- |
| Few levels, easy to read | Many levels, hard to read |
| Learns main patterns | Learns noise |
| Better on new data | Near 100% on training, worse on test |

**Spot it:** a large gap between training and test accuracy. **Control it:** `max_depth`, `min_samples_split`, `min_samples_leaf`, pruning, and always judging on test data.

### 11.7–11.8 Random forest

One tree is unstable, so build many and let them vote.

- **Ensemble learning** = combining several models. Five doctors are safer than one.
- **Bagging (bootstrap aggregating):** draw random samples with replacement → grow one tree on each → **majority vote**. A random forest also tries only a random subset of features at each split, so its trees differ more.
- Votes of 3 Default, 2 No Default → **Default**.

| Bagging | Boosting |
| --- | --- |
| Models built independently, in parallel | Built one after another |
| Random samples of data | Each model focuses on the previous one's errors |
| Majority vote | Weighted combination |
| Reduces **variance** | Reduces **error (bias)** |
| Random forest | AdaBoost, XGBoost |

```python
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=42)
forest = RandomForestClassifier(n_estimators=50, random_state=42).fit(X_train, y_train)
forest.predict(X_test)
```

`n_estimators` = number of trees.

### 11.9 Which model?

| | Logistic regression | Decision tree | Random forest |
| --- | --- | --- | --- |
| Interpretation | Easy | Easy | Moderate |
| Accuracy (lecture) | Medium | High | Highest |
| Overfitting | Low | **High** | Low |
| Pick it for | Explaining drivers | Simple rules | Best prediction |

In the churn demo, logistic regression and random forest both reached about 0.85 and the single tree about 0.70. The table is a general guide, not a law: always test on your own data, and compare **confusion matrices**, not accuracy alone. For churn, ask which model misses fewer churners.

### 11.10 Case: employee attrition (IBM HR data, 1,470 employees)

- Attrition is the **minority class**, so accuracy flatters the model.
- Patterns: overtime goes with more leaving; leavers tend to have lower income; some departments lose more people.
- Prepare: Yes/No → 1/0; `pd.get_dummies()` for other categories; drop identifiers.

| Class | Precision | Recall | F1 | Support |
| --- | --- | --- | --- | --- |
| Stay (0) | 0.89 | 0.99 | 0.93 | 252 |
| **Leave (1)** | 0.77 | **0.24** | 0.36 | 42 |

Accuracy is 88%, yet the model finds only **24% of the people who actually leave**. Always predicting "stay" would already score 252/294 = 85.7%. HR cares about **recall** on leavers, since a false negative is someone lost without warning.

- **Precision** = of those predicted to leave, how many did. **Recall** = of those who left, how many we caught.
- Top features: monthly income, age, monthly rate, total working years, overtime.
- **Limits:** importance is not cause; reasons for leaving are not in the data; retrain as behaviour changes; use it to support people, not to penalise them.

### 11.11 Practice patterns (activity questions)

*These come from the Week 11 activity sets. The answers are worked out, not taken from the portal's key.*

| Pattern | Answer |
| --- | --- |
| Gini, 5 churn and 15 stay | 1 − (0.25² + 0.75²) = **0.375** |
| Gini, 14 and 6 | **0.42** |
| Entropy, 30 and 10 | **0.811** |
| Weighted Gini: Gold 8/0, Silver 6/4, Regular 2/10 | (0 + 10 × 0.48 + 12 × 0.278) ÷ 30 = **0.271** |
| Parent entropy 0.95; children 0.45, 0.30, **0.20**, 0.60 | Split on 0.20; gain **0.75** |
| Depth 2 / 4 / 8 / none → test accuracy 76, **87**, 74, 61% | Depth **4** (best on **test**) |
| `n_estimators=80` | 80 trees, not depth |
| 240 rows, `test_size=0.25` | 60 predictions |
| 7 trees vote | 4 or more 1s → class 1 |
| Bank needs ≥ 85% accuracy, explanation and speed | Logistic regression |
| Avoid calling fraud genuine | Compare **false negatives**, not just accuracy |

- A single tree swung between 74% and 89% when the data changed slightly; the forest stayed at 89–92%.
- `plot_tree` only draws the tree. It does not retrain it.
- `pd.crosstab(df["OverTime"], df["Attrition"])` → leavers ÷ group total. This shows association, not cause.
- `pd.get_dummies(df["Department"], prefix="Department")`: 4 other features + 3 department dummies = 7 columns.
- `X_test.iloc[[5]]` is the **sixth** test row. Always score against `y_test`, never `y_train`.

## Week 12 — Clustering

**The idea:** there are no labels this time. Clustering groups similar records so the business can treat each group differently.

### 12.1 Foundations

- **Unsupervised learning:** no target column. Goal: similar points together, different points apart.
- Data = an **n × p matrix** (n objects, p variables).
- **Uses:** customer segmentation, social-network groups, anomaly or fraud detection (points that fit no cluster).

```text
Clustering ── Partitioning ── K-means (centre = mean), K-medoids (centre = a real point)
           └─ Hierarchical ── Agglomerative (merge up), Divisive (split down)
```

An outlier pulls a K-means centre towards it. **K-medoids** resists this because its centre must be an actual data point.

**Similarity vs dissimilarity:** high similarity = alike; **low dissimilarity = alike**. A dissimilarity matrix has a zero diagonal and is symmetric.

**Distances** between A(0, 0) and B(3, 4):

| Measure | Formula | Value |
| --- | --- | --- |
| Euclidean | √Σ(difference²) | √(9 + 16) = **5** |
| Manhattan | Σ\|difference\| | 3 + 4 = **7** |
| Minkowski | (Σ\|difference\|ʳ)^(1/r) | r = 1 → 7, r = 2 → 5, r → ∞ → 4 |

**A valid distance:** never negative; zero to itself; symmetric; triangle inequality d(i, j) ≤ d(i, h) + d(h, j).

**Before clustering:** keep variables tied to the goal; drop identifiers (roll number, customer ID); handle missing values first. If two objects share no recorded variable, their distance is undefined, so remove one or impute.

### 12.2 K-means: how it works

1. Choose K and place K starting centroids.
2. **Assign** each point to the nearest centroid.
3. **Update** each centroid to the mean of its points.
4. Repeat until assignments stop changing (or a maximum number of iterations is reached).

**Goal:** high similarity inside clusters, low similarity between them.

**WCSS** (within-cluster sum of squares; `inertia_` in scikit-learn) = Σ over clusters Σ ‖x − μ‖². Point (2, 3) with centroid (4, 5) contributes 4 + 4 = 8.

**Elbow method:** run K = 1 to 8, plot WCSS and pick the K where the drop slows. WCSS **always** falls as K rises, so never choose the K with the lowest WCSS. Slide example: 1,000 at K = 1, 290 at K = 3, 150 at K = 8 → K = 3.

**Scaling.** Customer A (25 yrs, ₹30,000) vs B (35 yrs, ₹50,000): squared gaps are 100 and 400,000,000, so income supplies more than 99.9% of the distance. Changing units can also change which variable dominates. Standardise: **z = (x − μ) ÷ σ**.

- Not compulsory: skip it when the variables share a unit, or when raw size matters.
- **Weights:** domain experts can give important variables more pull; a weight of zero ignores a variable.

### 12.3 K-means by hand (7 customers, K = 2)

Orders per month and order value (₹100s): 1(2, 2), 2(2, 4), 3(6, 6), 4(8, 10), 5(7, 8), 6(9, 8), 7(5, 8). Start: K1 = customer 1, K2 = customer 3. This lecture updates the centroid after each assignment.

| Assign | To K1 | To K2 | Joins | New centroid |
| --- | --- | --- | --- | --- |
| 2 (2, 4) | 2.00 | 4.47 | K1 | K1 = (2, 3) |
| 4 (8, 10) | 9.22 | 4.47 | K2 | K2 = (7, 8) |
| 5 (7, 8) | 7.07 | 0.00 | K2 | K2 = (7, 8) |
| 6 (9, 8) | 8.60 | 2.00 | K2 | K2 = (7.5, 8) |
| 7 (5, 8) | 5.83 | 2.50 | K2 | K2 = (7, 8) |

**Result:** K1 = {1, 2}, centre (2, 3), low-frequency and low-value. K2 = {3, 4, 5, 6, 7}, centre (7, 8). Nobody changes on a re-check, so it stops.

(The standard version assigns **all** points first and then updates. Here it gives the same answer.)

### 12.4 K-means in Python

```python
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans
X = df[["Annual_Income", "Spending_Score"]]          # not Customer_ID
scaler = StandardScaler();  X_scaled = scaler.fit_transform(X)
wcss = [KMeans(k, random_state=42, n_init=10).fit(X_scaled).inertia_ for k in range(1, 7)]
model = KMeans(n_clusters=2, random_state=42, n_init=10).fit(X_scaled)
df["Cluster"] = model.labels_
centres = scaler.inverse_transform(model.cluster_centers_)   # back to rupees
```

- `random_state` = repeatable; `n_init=10` = try 10 starts and keep the best.
- Labels 0, 1 … are names, not ranks.
- One slide fits the model on `df`. Fit on the **scaled features**, as above.

### 12.5 Hierarchical clustering

Builds a tree of nested clusters. No K is needed in advance.

| | Agglomerative (AGNES) | Divisive (DIANA) |
| --- | --- | --- |
| Direction | Bottom-up | Top-down |
| Starts with | n single points | One cluster |
| Each step | **Merge** the closest pair | **Split** a cluster |
| Ends with | One cluster | n single points |

**Linkage** = how the distance between two clusters is measured:

| Linkage | Distance used |
| --- | --- |
| Single | **Closest** pair (minimum) |
| Complete | **Farthest** pair (maximum) |
| Average | Mean of all pairs |
| Centroid | Between the centres |
| Ward | Merge that adds least to within-cluster variance |

**Dendrogram:** leaves = objects; the **height** of a join = the distance at which they merged (low = similar). **Cut it horizontally:** the number of vertical lines crossed = the number of clusters. A higher cut gives fewer clusters.

### 12.6–12.7 Agglomerative by hand (single linkage)

Visits per month and spend (₹100s): C1(3, 3), C2(7, 6), C3(8, 7), C4(3, 4), C5(1, 3), C6(12, 6), C7(8, 10). There are 7 × 6 ÷ 2 = **21** distances.

| Merge | Joined | Distance |
| --- | --- | --- |
| 1 | C1 + C4 | 1.00 |
| 2 | C2 + C3 | 1.41 |
| 3 | C5 + {C1, C4} | 2.00 |
| 4 | C7 + {C2, C3} | 3.00 |
| 5 | C6 + {C2, C3, C7} | 4.12 |
| 6 | {C1, C4, C5} + {C2, C3, C6, C7} | 4.47 |

**Update rule:** d({C1, C4}, X) = min[d(C1, X), d(C4, X)]. For C5: min(2.00, 2.24) = 2.00.

**Cutting:** between 4.12 and 4.47 → 2 clusters: *occasional, low spend* {C1, C4, C5} and *regular, higher spend* {C2, C3, C6, C7}. Between 3.00 and 4.12 → 3 clusters, with C6 alone.

### 12.8 In Python

```python
from scipy.cluster.hierarchy import linkage, dendrogram
from scipy.spatial.distance import pdist, squareform
from sklearn.cluster import AgglomerativeClustering
squareform(pdist(X, metric="euclidean"))        # full distance matrix
dendrogram(linkage(X, method="single"), labels=df["Object"].tolist())
df["Cluster"] = AgglomerativeClustering(n_clusters=2, linkage="single").fit_predict(X)
```

### 12.9 Which one?

| | K-means | Hierarchical |
| --- | --- | --- |
| K | Fixed in advance | Chosen by cutting the tree |
| Output | Flat, separate groups | Nested tree |
| Reassignment | Points can move between iterations | Merges are not undone |
| Large data | Fast | Expensive |
| Cluster shape | Prefers round clusters | Depends on the linkage |
| Choose when | K known, large data | You need the nesting or a dendrogram |

### 12.10 Case: mall customers

Features: annual income and spending score (1–100). Both methods give almost the same **five** segments, which suggests they are real.

| Segment | Customers | Avg income (k$) | Avg spend | Action |
| --- | --- | --- | --- | --- |
| Moderate – moderate | 81 | 55.3 | 49.5 | Regular engagement |
| High income – high spend | 39 | 86.5 | 82.1 | Premium service, loyalty rewards |
| Low income – high spend | 22 | 25.7 | 79.4 | Loyalty programme, suitable offers |
| High income – low spend | 35 | 88.2 | 17.1 | Personalised offers to raise spend |
| Low income – low spend | 23 | 26.3 | 20.9 | Budget offers, seasonal discounts |

Name clusters from their averages, not their numbers. Two runs or two methods can number the same group differently.

## Appendix A — Pick the right tool (Weeks 5–8)

These notes cover all Week 5–8 lecture slides (MS2201, Prof. Ramesh Anbanandam) plus every graded and practice assignment question with answers. Read this table first; each week below explains the "why".

**Week 5 — which hypothesis test?**

| Situation | Test | Python | df |
| --- | --- | --- | --- |
| 1 mean vs a claimed value, σ known or n large | One-sample Z | `ztest(data, value=30, alternative=...)` (statsmodels) | — |
| 1 mean vs claimed value, σ unknown, small n | One-sample t | `ttest_1samp(data, 30, alternative=...)` | n − 1 |
| 1 proportion vs claimed % | One-proportion Z | `proportions_ztest(170, 200, 0.90, alternative=...)` | — |
| 2 independent means, σ known | Two-sample Z | `ztest(a, b, usevar="unequal")` | — |
| 2 independent proportions | Two-proportion Z (pooled) | `proportions_ztest([170,165],[200,180])` | — |
| Same units measured twice (before/after) | Paired t | `ttest_rel(before, after, alternative="greater")` | n − 1 (pairs) |
| 2 independent means, σ unknown | Independent t | `ttest_ind(a, b, equal_var=True/False)` | n₁ + n₂ − 2 |
| 2 categorical variables associated? | Chi-square independence | `chi2_contingency(table)` | (r−1)(c−1) |
| 2 variances (consistency) | F-test | `f.sf(F, df1, df2)` (scipy.stats) | n₁−1, n₂−1 |
| 3+ group means | One-way ANOVA | `f_oneway(g1, g2, g3)` | k−1, N−k |

**Weeks 6–8 — which model?**

| Target / problem | Model | Evaluate with |
| --- | --- | --- |
| Number, straight-line pattern | Linear regression (simple or multiple) | MAE, RMSE, R², adjusted R², p-values |
| Number, curved pattern (diminishing returns) | Polynomial regression (degree 2 = one bend, 3 = S-shape) | R², MSE/RMSE, MAE |
| Category (yes/no) | Logistic regression | Accuracy, confusion matrix |
| Number, many features, correlated or unstable coefficients | Ridge (L2) — keeps all features | Test R²/RMSE, CV mean + std |
| Number, some features useless | Lasso (L1) — sets some coefficients to exactly 0 | Test R²/RMSE, CV mean + std |

**Five rules that decide most exam questions**

1. Reject H₀ when p < α. Compare p with every α asked (0.0184 rejects at 5% but not at 1%).
2. Never say "prove", "exactly", "every", "causes". Tests and regressions show evidence and association, not causation or certainty.
3. The p-value is NOT the probability that H₀ is true; it is P(result this extreme | H₀ true).
4. Judge models on test data (or cross-validation), never training scores. High train + low test = overfitting.
5. Significant ANOVA says "at least one mean differs" — use a post-hoc test (Tukey HSD) to find which.

## Appendix B — Assignment answers and traps (Weeks 5–8)

Graded answers are the portal's marked-correct options. Practice answers are worked out from the lecture formulas; Week 5–7 official practice solutions are under Supplementary Content → Practice Assignment Solutions if you want to cross-check.

### Week 5 — Graded

| Q | Tests | Answer | Key working / trap |
| --- | --- | --- | --- |
| 1 | One-sample Z, left tail | A: Z = −2.50, reject | (27.5−30)/(8/√64) = −2.5 < −1.645 |
| 2 | ttest\_1samp output | A, B, C | p is NOT P(H₀ true) |
| 3 | Two-sample Z | −2.71 | −4/√(36/40 + 64/50) = −4/1.476 |
| 4 | Same employees before/after | B: `ttest_rel(after, before, "greater")` | Paired, and after − before > 0 |
| 5 | Paired t from differences | 8.66 | d̄ = 5, s\_d = 1.414, t = 5/(1.414/√6) |
| 6 | F-test df | A: F = 4, df (10, 12) | 64/16; df = n − 1 |
| 7 | Chi-square | A, B, D | Basic×Satisfied E = 100×120/200 = 60; no causation |
| 8 | ANOVA conclusion | C | At least one differs; need post-hoc |
| 9 | f\_oneway | A, B, D | Significant ≠ all pairs differ |
| 10 | Reading several p-values | B | 0.073 > 0.05 → insufficient, not "proven equal" |

### Week 5 — Practice

| Q | Answer | Working / trap |
| --- | --- | --- |
| 1 | A | 1-sample t, independent t, paired t, chi-square |
| 2 | 515.68 | 500 + 1.96×80/10 |
| 3 | A, C | 0.032 rejects at 5% only; D is the classic wrong p-value meaning |
| 4 | B | p = 0.0003 < 0.05 |
| 5 | −2.00 | (13.5−15)/(3/4) |
| 6 | A, B, C | Never "every future delivery" |
| 7 | B | equal\_var=False = Welch's t |
| 8 | A, B, D | 0.0446 > 0.01 so C is wrong |
| 9 | −2.84 | −2.008 × √2 |
| 10 | 4.00 | var 10 / var 2.5 (ddof=1) |
| 11 | A, B, C | 2×2 → df 1; no causation |
| 12 | 15 | 60×30/120 |
| 13 | B | Not "all three differ" |
| 14 | 36.00 | (240/2)/(90/27) = 120/3.333 |
| 15 | A, C, D | 0.080 not significant; ANOVA doesn't prove all differ |

### Week 6 — Graded

| Q | Answer | Working / trap |
| --- | --- | --- |
| 1 | A, B, C | Errors −10, 10, 10, −10: SSE 400, MAE 10, RMSE 10 (not 20) |
| 2 | 17 | Slope 4, intercept 5 → 5 + 4×3 |
| 3 | B: +5 min | 52 − (12 + 35) |
| 4 | 5.00 | RMSE\_B² = 36/4 = 9; RMSE\_A² = 4 |
| 5 | A, B, C | Rs 2,000 = 2 units × 5; 2 pts × 15; 20 × 4 |
| 6 | 12 | A = 56, B = 50, C = 62 |
| 7 | A, B, D | Lowest MAE alone doesn't force Model 3 |
| 8 | C | Weekend p = 0.18; big coefficient ≠ significant |
| 9 | 380 | 3×50 + 10×3 + 5×20 + 100×1 |
| 10 | A, B | R² is training fit, not a guarantee |

### Week 6 — Practice

| Q | Answer | Working / trap |
| --- | --- | --- |
| 1 | A, B, D | Line need not pass through every point |
| 2 | 40 | y = 10 + 5x at x = 6 |
| 3 | C: 18 min | 4.5 × 4 km |
| 4 | A, B, C | 200 + 0.015×30,000 = 650; extrapolation is less reliable |
| 5 | 13.23 | Errors 10, −10, 10, −20 → √(700/4) |
| 6 | A, B, C | Regression doesn't prove causation |
| 7 | 14 | 2×3 + 3×1 + 5×1 |
| 8 | A, B, D | Highest R² doesn't force Model C |
| 9 | B | Weekend p = 0.43 |
| 10 | A, B | 0.08 > 0.05 is not significant |

### Week 7 — Graded

| Q | Answer | Working / trap |
| --- | --- | --- |
| 1 | A, C, D | Increments 90, 80, 70, 60 shrink |
| 2 | 28 | ŷ(10) = 220, ŷ(6) = 192 |
| 3 | 5 | a, b, a², ab, b² (include\_bias=False) |
| 4 | B | Polynomial overfits: train 4, test 65 |
| 5 | 5 | p ≥ 0.5 ⇔ −3 + 0.6x ≥ 0 |
| 6 | A, B, C | Column 0 = No Purchase, so customer 2's is 0.65 |
| 7 | 1 | Only 0.55 changes label |
| 8 | 75.0 | 6 of 8 correct |
| 9 | A, B, C | Accuracy = 105/120 = 87.5%, not 90% |
| 10 | A, B, D | R² ≠ "88% accurate for every student" |

### Week 7 — Practice

| Q | Answer | Working / trap |
| --- | --- | --- |
| 1 | A, B, D | Gains 18, 12, 8, 4 shrink |
| 2 | 116 | Row x = 5 → x³ = 125; row x = 3 → x² = 9 |
| 3 | 10.50 | MSE linear 13, polynomial 2.5 |
| 4 | B | Amount = regression; will-invest = classification |
| 5 | 0.622 | log-odds 0.5 → 1/(1 + e^−0.5) |
| 6 | A, B, D | 120 × 0.75 = 90 train; `predict` gives labels |
| 7 | 3 | 6 labels at 0.4 vs 3 at 0.7 |
| 8 | 86 | (72 + 14)/100 |
| 9 | A, B, C | Errors = 15 + 20 = 35, not 25 |
| 10 | A, B, C | 0.68 ≥ 0.6 → yes, but not "certain" |

### Week 8 — Graded

| Q | Answer | Working / trap |
| --- | --- | --- |
| 1 | 32.0 | 160 train rows / 5 scores |
| 2 | A, B, D | Negative correlation is not a reason to drop |
| 3 | 31 | 24 + 0.5 × (4 + 1 + 9) |
| 4 | A, B, D | Higher alpha usually, not always, adds zeros |
| 5 | B | Linear: train 0.97 vs test 0.66 = overfitting |
| 6 | 0.05 | Means 0.84 − 0.79 |
| 7 | 0.0141 | np.std (ddof = 0) |
| 8 | A, B, D | Alphas of Ridge vs Lasso aren't comparable |
| 9 | 7.50 | MSE = (4 + 9 + 16 + 1)/4 |
| 10 | A, C, D | A zero Lasso coefficient ≠ no causal effect |

### Week 8 — Practice

| Q | Answer | Working / trap |
| --- | --- | --- |
| 1 | 60 | 90 train − 30 test |
| 2 | A, C | 4 features have \|r\| ≥ 0.3 |
| 3 | 16 | Ridge 26 − Lasso 10 |
| 4 | A, B, D | Not "highest training R²" |
| 5 | 235 | MSE 250 − MAE 15 |
| 6 | B | Means: Linear 0.80, Ridge 0.83, Lasso 0.81 |
| 7 | 0.020 | √(0.002/5) |
| 8 | A, B, D | cv = 5 returns 5 scores |
| 9 | 50.00 | 3 of 6 coefficients are zero |
| 10 | A, C, D | Don't cut channels just because Lasso zeroed them |

### Patterns that repeat across every assignment

- Any option with **prove, exactly, every, always, causes, guarantees** is almost always wrong.
- **p-value** meaning: probability of data this extreme if H₀ is true — never the probability H₀ is true.
- **Significance vs size:** a large coefficient or a positive sign is not significance; only p < α is.
- **Training vs test:** choose models on test metrics or CV mean (with low std), not training R².
- **Units and scaling:** "in thousands" and "percentage points" change the multiplier.
- **Python details:** `ttest_rel(a, b)` uses a − b; `predict_proba` column 1 = P(class 1); `np.var(ddof=1)` = sample variance; `np.std()` defaults to ddof = 0.
