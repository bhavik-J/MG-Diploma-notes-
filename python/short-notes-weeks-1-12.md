# Python for Data Analytics (MS2201) — Short Notes, Weeks 1–12

Quick revision. ★ = asked in a practice, graded or activity question. Detail is in the [full notes](full-notes-weeks-1-12.md).

**Contents**

- [Week 1 — Python basics](#week-1--python-basics)
- [Week 2 — Pandas](#week-2--pandas)
- [Week 3 — NumPy and SciPy](#week-3--numpy-and-scipy)
- [Week 4 — Data cleaning and visualisation](#week-4--data-cleaning-and-visualisation)
- [Week 5 — Hypothesis testing](#week-5--hypothesis-testing)
- [Week 6 — Linear regression](#week-6--linear-regression)
- [Week 7 — Non-linear models and logistic regression](#week-7--non-linear-models-and-logistic-regression)
- [Week 8 — Overfitting, regularization, cross-validation](#week-8--overfitting-regularization-cross-validation)
- [Week 9 — Regression diagnostics](#week-9--regression-diagnostics)
- [Week 10 — Time-series forecasting](#week-10--time-series-forecasting)
- [Week 11 — Decision trees and random forests](#week-11--decision-trees-and-random-forests)
- [Week 12 — Clustering](#week-12--clustering)
- [Traps in every quiz](#traps-in-every-quiz)

## Week 1 — Python basics

- **Analysis** = what happened. **Analytics** = what will happen and what to do.
- **Types:** `int`, `float`, `str`, `bool`, `None`. Names cannot start with a digit; case matters.
- `=` stores, `==` compares. `//` whole division, `%` remainder, `**` power.
- **Lists** start at 0. `append`, `remove(value)`. ★ `days[sales.index(max(sales))]` = the day of highest sales.
- **if / elif / else** stops at the **first** true condition → strictest rule first. ★ `and` needs all; `or` needs one (18% drop but 4 complaints → High).
- **Loops:** `range(5)` = 0 to 4. Only indented lines repeat.
- **Functions:** `print` shows; `return` gives back a value you can reuse.
- Growth or drop % = change ÷ **original** × 100.

## Week 2 — Pandas

- `df["A"]` = Series; `df[["A", "B"]]` = DataFrame.
- **Inspect:** `head`, `shape` (no brackets), `info` (types, missing), `describe` (numeric summary).
- **Filter:** `df[(cond1) & (cond2)]`, `|` for OR. Bracket each condition; never `and` / `or`.
- **Sort:** `sort_values("x", ascending=False)`. **Rename / dropna / fillna return a new object**, so assign it.
- `iloc` = position, `loc` = label.
- **Group:** `df.groupby("Region")["Sales"].agg(["sum", "mean", "count"])`; `reset_index()` makes it a table.
- ★ **Merge:** inner = matches only; left = all left rows, `NaN` where missing. 8 rows, 1 unmatched → inner 7, left 8.
- ★ `df.shape` includes added columns: 9 + 4 = 13.

## Week 3 — NumPy and SciPy

- Arrays do maths element by element. List `[1, 2] * 2` repeats; array doubles.
- `arange` **excludes** the end; `linspace` **includes** it. ★ `arange(10, 31, 10) + linspace(0, 20, 3)` = [10, 30, 50].
- Slices exclude the end: ★ `d[1:4]` = 3 values.
- ★ `np.std` divides by n (14.14); Pandas `.std` by n − 1 (15.81).
- Seed = same random numbers. `randint(40, 81)` = 40 to 80.
- `norm.cdf(stock, mean, sd)` = service level. `norm.ppf(level, mean, sd)` = stock needed; **round up** (★ 95.38 → 96). Stockout risk = 1 − service level.
- `axis=1` = one total per **row**; `axis=0` = per **column**.
- `@` needs columns of first = rows of second. ★ `[[4,6,2],[5,3,7]] @ [50,100,150]` = [1100, 1600].
- `np.linalg.solve(A, b)`: ★ 3x + y = 70, x + 2y = 40 → 20, 10.
- **`linprog` minimises.** To maximise, use −c and flip `r.fun`. ★ max 60x + 40y → (40, 20), profit 3,200, `fun` = −3200.

## Week 4 — Data cleaning and visualisation

- **Quality:** complete, accurate, consistent, valid, unique. ★ `west`/`WEST` = consistency; repeated ID = uniqueness; "INR 350" = data type.
- **Missing:** few → drop; numeric → mean; with outliers → **median**; categorical → `mode()[0]`.
- `duplicated(subset="ID", keep=False)` marks **every** repeated row; it deletes nothing.
- **IQR rule:** flag below Q1 − 1.5·IQR or above Q3 + 1.5·IQR. Flagged = investigate.
- Text: `.str.strip().str.title()`. `.str.replace` = part; `.replace({})` = whole value.
- `pd.to_numeric` / `to_datetime(..., errors="coerce")` → bad values become missing.

| Question | Chart |
| --- | --- |
| Over time | Line |
| Categories | Bar |
| Spread of one number | Histogram |
| Outliers, compare groups | Boxplot |
| Two numbers | Scatter |
| Many correlations | Heatmap |
| Parts of a whole | Pie (few slices) |

- Outliers pull the mean, not the median. ★ r = 0.91 is stronger than −0.42; correlation ≠ cause.

## Week 5 — Hypothesis testing

**Core logic:** H₀ = the claim (always has "="); H₁ = what you test (≠ two-tailed, > right, < left). Reject H₀ when **p < α**.

- ★ **p-value** = P(result this extreme | H₀ true). It is NOT the probability that H₀ is true.
- ★ Compare p with every α asked: 0.032 rejects at 5% but not 1%; 0.0446 rejects at 5% only.
- ★ Say "reject" / "fail to reject" ("insufficient evidence"), never "accept", "prove", "every", "causes".
- Critical values: two-tailed 5% = ±1.96; one-tailed 5% = 1.645; one-tailed 1% = 2.33.
- ★ CI for a mean: x̄ ± 1.96 × σ/√n (500 + 1.96×80/10 = 515.68).

**Which test**

| Situation | Test | Python | df |
| --- | --- | --- | --- |
| 1 mean, σ known / n large | One-sample Z | ztest(data, value=30) | — |
| 1 mean, σ unknown, small n | One-sample t | ttest\_1samp(data, 30) | n − 1 |
| 1 proportion | One-proportion Z | proportions\_ztest(170, 200, 0.90) | — |
| 2 means, σ known | Two-sample Z | ztest(a, b, usevar="unequal") | — |
| 2 proportions | Two-proportion Z (pooled) | proportions\_ztest(\[170,165\],\[200,180\]) | — |
| Same units before/after | Paired t | ttest\_rel(before, after) | pairs − 1 |
| 2 independent means, σ unknown | Independent t | ttest\_ind(a, b, equal\_var=…) | n₁ + n₂ − 2 |
| 2 categorical variables | Chi-square | chi2\_contingency(table) | (r−1)(c−1) |
| 2 variances | F-test | f.sf(F, df1, df2) | n₁−1, n₂−1 |
| 3+ means | One-way ANOVA | f\_oneway(g1, g2, g3) | k−1, N−k |

**Formulas**

- ★ One-sample Z = (x̄ − μ₀)/(σ/√n). (27.5 − 30)/(8/√64) = −2.50 → reject (left tail). (13.5 − 15)/(3/4) = −2.00.
- One-proportion Z = (p̂ − p₀)/√(p₀(1−p₀)/n). Needs np₀ ≥ 5 and n(1−p₀) ≥ 5.
- ★ Two-sample Z = (x̄₁ − x̄₂)/√(σ₁²/n₁ + σ₂²/n₂). −4/√(36/40 + 64/50) = −2.71.
- ★ Paired t = d̄/(s\_d/√n) on differences. d̄ = 5, s\_d = 1.414, n = 6 → 8.66.
- ★ F = larger variance / smaller variance. 64/16 = 4, df (10, 12) = n − 1 each. Variances 10/2.5 = 4.00 (use np.var(ddof=1)).
- ★ Chi-square expected = row total × column total / grand total (100×120/200 = 60; 60×30/120 = 15). ★ 2×2 table → df 1.
- ★ ANOVA F = MSB/MSW = (SSB/(k−1))/(SSW/(N−k)). (240/2)/(90/27) = 36.00.

**Python traps**

- ★ ttest\_rel(a, b) computes a − b. Same employees, want after > before → ttest\_rel(after, before, alternative="greater").
- ★ equal\_var=False = **Welch's t** (no equal-variance assumption); True = pooled.
- scipy alternatives: "two-sided", "greater", "less". statsmodels: "two-sided", "larger", "smaller".
- ★ Doubling both n → Z × √2 (−2.008 → −2.84). Bigger n, same x̄ and s → bigger |t|.
- One-sided p ≈ two-sided p ÷ 2 (in the observed direction).

**Conclusions**

- ★ Significant ANOVA = **at least one mean differs**; not "all differ". Find which with **Tukey HSD** post-hoc.
- ★ Chi-square significant = association, not causation.
- ★ p = 0.073 or 0.080 > 0.05 → insufficient evidence, not "proven equal".

## Week 6 — Linear regression

**Regression** = how a numeric outcome (y) changes with predictors (X). ★ Shows association, not causation.

- ★ Line of best fit runs through the centre of the cloud, **not through every point**. OLS minimises the sum of squared residuals.
- **Residual** = actual − predicted. Positive = underprediction.
- ★ Prediction = intercept + slope × x (y = 10 + 5x at x = 6 → 40; 5 + 4×3 = 17).
- ★ Change in prediction = slope × Δx (4.5 min/km × 4 km = 18 min).
- ★ **Interpolation** (inside data range) = reliable; **extrapolation** (outside) = less reliable.
- sklearn: LinearRegression().fit(X, y); model.coef\_, model.intercept\_, model.predict(\[\[31\]\]).

**Error metrics** (lower = better)

- **MAE** = mean of |errors|. Treats all errors equally.
- ★ **RMSE** = √(mean of errors²). Punishes big misses; RMSE ≥ MAE. Errors −10, 10, 10, −10 → MAE 10, RMSE 10 (not 20), SSE 400. Errors 10, −10, 10, −20 → √(700/4) = 13.23.
- ★ RMSE from SSE: RMSE² = SSE/n (36/4 = 9 → RMSE 3).
- ★ **R²** = share of variation in y explained (0.80 = 80%). It is training fit, not a guarantee of accuracy on new data.

**Multiple regression**

- ★ Each coefficient = change in y per unit of that predictor, **holding others constant**.
- ★ Plug in carefully: 3×50 + 10×3 + 5×20 + 100×1 = 380.
- ★ Watch units: "in thousands" → Rs 2,000 = 2 units; percentage points multiply directly.
- ★ Dummy (Weekend = 1/0): coefficient = extra predicted y on weekends vs weekdays.
- ★ Scenario difference = Σ coefficient × change in that predictor (intercept cancels).
- statsmodels OLS gives p-values: sm.OLS(y, sm.add\_constant(X)).fit().summary().

**Significance and model choice**

- ★ Coefficient p < 0.05 → significant. A big coefficient is NOT significant if p is high (Weekend p = 0.18 or 0.43 → not significant; 0.08 > 0.05 → not).
- Overall F-test: Prob(F) < 0.05 → model significant as a whole.
- ★ **Adjusted R²** penalises extra predictors; R² can rise even with a useless one.
- ★ Compare models on error (MAE, RMSE), fit (adj. R²), significance and practicality. Lowest MAE or highest R² alone doesn't force a choice.

## Week 7 — Non-linear models and logistic regression

**Polynomial regression** = add powers of x as features, then run ordinary linear regression.

- ★ Curve sign: **shrinking increments** (90, 80, 70, 60 or 18, 12, 8, 4) = diminishing returns → non-linear.
- Degree 2 = one bend (U or ∩); degree 3 = S-shape, two bends. Always plot first.
- Age +44.165, Age² −0.512 → rises then falls (negative x² term = ∩).
- ★ Feature count (include\_bias=False): one input, degree 3 → x, x², x³. Two inputs (a, b), degree 2 → a, b, a², ab, b² = **5**.
- ★ Plug in each power: x = 5 → x³ = 125; x = 3 → x² = 9.
- ★ Prediction difference = ŷ(x₁) − ŷ(x₂) (220 − 192 = 28). MSE difference: 13 − 2.5 = 10.50.
- ★ Underfitting = too simple; **overfitting** = too flexible. Degree-5 with train MSE 4 / test 65 loses to linear 25 / 30 → pick linear.

**Classification** predicts a category (1 = yes, 0 = no). ★ "How much?" = regression; "which / will they?" = classification.

**Logistic regression** — a classification model despite the name.

- z = b₀ + b₁x (log-odds) → ★ **p = 1/(1 + e^−z)**. Log-odds 0.5 → p = 0.622.
- Odds = p/(1 − p): p 0.2 → 0.25; 0.5 → 1; 0.8 → 4.
- ★ Default threshold 0.5 ⇔ z ≥ 0. For z = −3 + 0.6x, smallest "yes" x = **5**.
- ★ predict\_proba column 1 = P(class 1); column 0 = P(class 0). predict gives labels, not probabilities.
- ★ Changing threshold: count how many labels flip (e.g. only 0.55 changes from 0.5 to 0.6). Lower threshold → more positives flagged (6 at 0.4 vs 3 at 0.7).
- ★ p = 0.68 ≥ 0.6 → classified yes, but never "certain".

**Evaluating a classifier**

|  | Predicted 0 | Predicted 1 |
| --- | --- | --- |
| Actual 0 | TN | FP |
| Actual 1 | FN | TP |

- ★ **Accuracy** = (TP + TN)/total. 6 of 8 = 75.0%; (80 + 25)/120 = 87.5% (not 90%); (72 + 14)/100 = 86%.
- ★ Errors = FP + FN (15 + 20 = 35).
- Bank loan: FN (defaulter approved) usually costs more than FP (good customer rejected).
- ★ R² 0.88 ≠ "88% accurate for every case".

## Week 8 — Overfitting, regularization, cross-validation

**Overfitting** = memorises training noise, fails on new data. ★ Sign: train score far above test (train 0.97, test 0.66). Bias = too simple (underfit); variance = too flexible (overfit).

**Train-test split**

- train\_test\_split(X, y, test\_size=0.3, random\_state=42). random\_state = same split every run.
- ★ Count rows: 120 × 0.25 → 90 train / 30 test (difference 60); 200 × 0.2 → 160 / 40.
- ★ Judge models on **test** metrics or CV mean, never training R².

**Feature selection** (filter method = correlation)

- Drop irrelevant (|r| < 0.3), redundant (features correlated \~0.95 with each other) and noisy features.
- ★ A **negative** correlation is NOT a reason to drop; strong negative = keep. ★ Count features with |r| ≥ 0.3.
- Correlation ≠ causation.

**Regularization** = loss = error + penalty; λ (alpha) sets strength. λ = 0 → plain OLS.

|  | Ridge (L2) | Lasso (L1) |
| --- | --- | --- |
| Penalty | λ Σ w² | λ Σ \|w\| |
| Effect | Shrinks all, never exactly 0 | Can set some to exactly 0 |
| Use when | All features matter a little | Some features are useless |

- ★ Penalty arithmetic: w = (3, −2, 0), λ = 2 → Ridge 2×(9+4+0) = 26; Lasso 2×(3+2+0) = 10; difference 16.
- ★ Ridge loss = MSE + λΣw²: 24 + 0.5×(4+1+9) = 31.
- ★ MSE = mean of squared errors: (4 + 9 + 16 + 1)/4 = 7.50.
- ★ Higher alpha **usually** (not always) gives more zeros. ★ % zeroed: 3 of 6 = 50%.
- ★ A zero Lasso coefficient ≠ no causal effect; don't cut a channel just because Lasso zeroed it.
- ★ Ridge and Lasso alphas are not comparable (different penalties). Scale features first.
- ★ Equal test accuracy → pick the simpler model (often Lasso: fewer inputs).

**Cross-validation (K-fold)**

- Split into K folds; each fold tests once; average the K scores. cross\_val\_score(model, X, y, cv=5, scoring="r2") → ★ returns **5 scores**.
- ★ Fold size = rows passed ÷ cv (160 / 5 = **32**).
- ★ Best model = higher mean + lower std. Mean difference: 0.84 − 0.79 = 0.05. Means 0.80 / 0.83 / 0.81 → Ridge.
- ★ **np.std() uses ddof = 0**: \[0.83, 0.85, 0.84, 0.86, 0.82\] → 0.0141. √(0.002/5) = 0.020.
- Stable scores \[0.91, 0.89, 0.92\] = trustworthy; jumpy \[0.95, 0.60, 0.88\] = not.

## Week 9 — Regression diagnostics

**Why:** a model can run and still be unreliable. High training R² alone proves nothing.

**Residual** e = y − ŷ (actual − predicted). Positive = under-predicted.

**Five assumptions (LINE + no multicollinearity)**

| Assumption | Check | Problem shape |
| --- | --- | --- |
| Linearity | Residuals vs fitted | Curve / U-shape → add x² or log term |
| Independence | Residuals in data order | Runs or cycles (time data) |
| Constant variance (homoscedasticity) | Residuals vs fitted | Funnel opening right |
| Normality of errors | Histogram, Q-Q plot | Skew, tails off the diagonal |
| No multicollinearity | Correlation matrix, VIF | Corr > 0.8, VIF > 5 |

- ★ Healthy residual plot = random cloud around 0, band of even width.
- ★ Mean residual = 0 does NOT mean each prediction is accurate, and does not rule out other problems.
- ★ A symmetric histogram tells you about normality, not about constant variance.
- ★ Non-normal residuals do NOT bias OLS coefficients (they hurt inference).
- ★ Constant variance ≠ linearity. A U-shape breaks linearity even if the spread is even.

**Multicollinearity**

- Predictors carry the same information → coefficients swing, signs flip, standard errors inflate, useful predictors look insignificant. Prediction can still be fine.
- ★ VIF = 1 / (1 − R²ⱼ), where R²ⱼ comes from regressing predictor j on the others. R²ⱼ = 0.84 → 6.25; 0.96 → 25 (mean of those two = 15.63).
- VIF = 1 none · 1–5 mild · > 5 investigate · > 10 severe.
- ★ A correlation matrix only sees pairs. It cannot always catch overlap across 3+ predictors → use VIF.
- ★ Perfect linear relation (Electricity = 2×Hours + 5) → correlation 1 → perfect multicollinearity. Drop either one.
- Python: `variance_inflation_factor(X.values, i)` from statsmodels; `df.corr()` gives a k×k matrix.

**Outliers, leverage, influence**

| Kind | Meaning | Rule of thumb |
| --- | --- | --- |
| Outlier | Large residual | Standardised residual beyond ±3 (case study: 2–3 potential, > 3 strong) |
| Leverage | Extreme x value | Hat value > 2(k+1)/n |
| Influential | Removing it moves the line | Cook's distance > 1 |

- ★ A small residual can still be influential (removing obs B cut the slope 2.4 → 1.2, a 50% fall). Large residual ≠ most influential.
- ★ IQR rule: flag below Q1 − 1.5·IQR or above Q3 + 1.5·IQR (pandas `quantile` interpolates).
- ★ Z = (x − mean)/sd. Watch `> 3` vs `>= 3`: a value at exactly 3 is flagged by one and not the other.
- ★ A flagged point is a point to review, not proof of fraud or error. Check if it is a data error or a genuine rare event before deleting.

**Heteroscedasticity**

- Coefficients stay unbiased; standard errors, p-values and intervals become wrong.
- Fixes: log-transform y, weighted least squares (weights = 1/variance), or robust standard errors.
- ★ To keep the original OLS coefficients and fix inference → **heteroscedasticity-robust standard errors**. Never delete the high-variance group.
- ★ Variance ratio = (high SD / low SD)². SD 12 vs 3 → 16.

**★ Six-step checklist:** linearity → independence → constant variance → normality (Q-Q) → multicollinearity (VIF < 5) → influence (Cook's < 1).

**★ Overfitting signal:** train R² 0.96 vs test 0.81 (gap > 0.10).

**Case study (regional sales, 100 regions):** R² 0.969, MAE 7.52, RMSE 9.63 (RMSE > MAE → a few big misses), mean residual 0, spread ratio 1.47 (< 2 OK), 5 regions flagged by |z|, max VIF 1.02.

**★ RSS comparison:** improvement % = (RSS_A − RSS_B)/RSS_A × 100.

## Week 10 — Time-series forecasting

**Four components**

| Component | Time frame |
| --- | --- |
| Trend | Long-run direction, whole period |
| Cyclicality | Waves longer than 1 year |
| Seasonality | Repeats within a year |
| Irregularity | Sudden, unexplained |

- **Stationary** = no trend, cycle or season, only irregular. Naïve, averaging and smoothing suit it.
- ★ A Q2→Q4 drop repeating every year is **seasonality**, not a cycle.
- ★ Multiplicative model (Y = T×C×S×I) when seasonal swings grow with the level (ratio Q2/Q4 constant). Additive when swings stay a fixed size.

**Error metrics** (error = actual − forecast; positive = forecast too low)

| Metric | Formula | Note |
| --- | --- | --- |
| ME | Σe / n | Signs cancel, shows bias |
| MAD | Σ\|e\| / n | Typical miss in units |
| MSE | Σe² / n | Big misses count most |
| MPE | Σ(e/x·100) / n | Signed % bias |
| MAPE | Σ(\|e\|/x·100) / n | Typical % miss |

- Lecture example: ME 52.43, MAD 67.45, MSE 5,584.7, MPE 3.18%, MAPE 4.03%.
- ★ Scaling all data ×10 leaves MAPE unchanged but changes MAD (×10) and MSE (×100).
- Lower is better; compare methods on the same data.

**Smoothing methods**

| Method | Formula |
| --- | --- |
| Naïve | F_t = X_(t−1) |
| Simple / moving average | F_t = (X_(t−1) + … + X_(t−n)) / n |
| Weighted MA | Σ(w·X) / Σw (e.g. 3,2,1 ÷ 6) |
| Exponential smoothing | F_(t+1) = αX_t + (1 − α)F_t, 0 < α < 1 |

- Larger α = more weight on the latest actual. Weights fall as α(1 − α)ᵏ.
- α = 0.3: 0.3·5% + 0.7·6% = 5.7%. α = 0.7: 5.3%.
- Python: `y.rolling(n).mean().shift(1)`, `y.ewm(alpha=a, adjust=False).mean()`.
- ★ `rolling(3).mean()` without `shift(1)` includes the current value → not a valid forecast. First n−1 values are NaN; after shift, first n are NaN.

**Trend analysis**

- Linear Ŷ = b₀ + b₁t; quadratic adds t² for accelerating growth.
- UPI case: linear R² 0.891 vs quadratic 0.998 (Ŷ = 15.29 − 16.04t + 4.61t²).
- Remove seasonality before fitting trend.
- Python: `np.polyfit(t, y, deg)`, `np.polyval(coef, t_new)`.
- ★ Zero historical MSE does not guarantee future accuracy.

**Decomposition (multiplicative)**

1. Centred moving average (2 × 4-quarter MA ÷ 8) → T·C.
2. Actual ÷ CMA × 100 → S·I (seasonal ratio).
3. For each quarter drop highest and lowest ratio, average the rest → S (seasonal index; 100 = average quarter).
4. Normalise so the indices sum to 400 (quarterly).
5. Deseasonalise: actual ÷ (S/100) → T·C·I.
6. Forecast = trend × S/100.

- ★ Python: `cma = y.rolling(4).mean().rolling(2).mean().shift(-2)`.
- ★ Index 70 = 30% below the underlying level (not 60%).
- ★ Trend × seasonal index beats trend alone when seasonality is strong (MAD fell 67.38%).

## Week 11 — Decision trees and random forests

- **Tree:** root (all data) → internal nodes (rules) → leaves (answer). Splitting divides; pruning removes branches. Left branch = condition **True**.
- **Good:** easy to read, handles non-linear patterns. **Bad:** overfits, unstable.

| | Entropy / information gain | Gini |
| --- | --- | --- |
| Formula | −Σ p log₂ p | 1 − Σ p² |
| Two-class max | 1 | 0.5 |
| Pick | **Highest** gain | **Lowest** weighted Gini |
| Algorithm | ID3 | CART (binary) |

- **Gain** = H(parent) − weighted H(children). 3 vs 3 split perfectly by Income → gain 1; by Existing Loan → 0.082.
- **Gini:** 6 repaid, 4 default → 1 − (0.36 + 0.16) = 0.48. Always **weight by group size**.
- **Golf:** Outlook 0.342 < Humidity 0.367 < Wind 0.428 < Temperature 0.439 → Outlook is the root. Sunny → Humidity; Rain → Wind; Overcast → Yes.
- **Overfitting:** train near 100%, test much lower → `max_depth`, `min_samples_leaf`, pruning.

| Bagging | Boosting |
| --- | --- |
| Parallel, independent | One after another, fixes errors |
| Majority vote | Weighted combination |
| Cuts variance | Cuts error (bias) |
| Random forest | AdaBoost, XGBoost |

- **Random forest** = many trees on random samples and features, then a vote. `n_estimators` = number of trees.
- **Choose:** logistic → explain; tree → simple rules; forest → best prediction.
- **Attrition case:** accuracy 88% but recall on leavers only **0.24**. Always saying "stay" scores 85.7%. With a rare class, look at **recall**, not accuracy.

## Week 12 — Clustering

- **Unsupervised:** no target. High similarity inside, low between. Low dissimilarity = alike.
- **Distances**, (0,0) to (3,4): Euclidean **5**, Manhattan **7**. Minkowski r = 1 → Manhattan, r = 2 → Euclidean.
- Drop IDs, handle missing values, **standardise** z = (x − μ)/σ or the big-number variable dominates.
- **K-means:** choose K → assign to nearest centroid → update means → repeat until stable. K-medoids uses a real point and resists outliers.
- **WCSS** (`inertia_`) always falls as K rises → pick the **elbow**, not the minimum.
- **Hierarchical:** agglomerative = bottom-up merges; divisive = top-down splits.

| Linkage | Uses |
| --- | --- |
| Single | Closest pair |
| Complete | Farthest pair |
| Average | All pairs |
| Ward | Smallest rise in within-cluster variance |

- **Dendrogram:** height of a join = distance. Horizontal cut → vertical lines crossed = clusters. Higher cut = fewer.
- n points → n(n − 1)/2 distances (7 → 21).
- Labels are names, not ranks. Fit on **scaled** data; use `inverse_transform` to read centres.

| | K-means | Hierarchical |
| --- | --- | --- |
| K | Set first | Cut the tree later |
| Points can move | Yes | No |
| Large data | Fast | Expensive |

- **Mall case:** K = 5. High income + high spend → loyalty; high income + low spend → personalised offers.

## Traps in every quiz

- ★ Options with **prove, exactly, every, always, causes, guarantees** are almost always wrong.
- ★ Significance comes only from p < α, never from coefficient size or sign.
- ★ ttest\_rel(a, b) = a − b; predict\_proba\[:, 1\] = P(yes); np.var(ddof=1) = sample variance; np.std() defaults to ddof = 0.
