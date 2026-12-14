# Python for Data Analytics — Weeks 5–8 Notes

## Cheat sheet: pick the right tool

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

## Assignments — answers and the trap each tests

Graded answers are the portal's marked-correct options (you scored full marks on Week 5). Practice answers are worked out from the lecture formulas; Week 5–7 official practice solutions are under Supplementary Content → Practice Assignment Solutions if you want to cross-check.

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
