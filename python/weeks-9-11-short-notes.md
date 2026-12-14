# Python for Data Analytics Weeks 9–11 — Short Notes

Only what the quizzes test. ★ = asked in a graded question.
Sources: Week 9 and 10 lecture slides (Drive), Week 9 and 10 graded assignments (reviewed). Week 11 slides are not uploaded yet and the Week 11 graded assignment is still unattempted (due 23 Dec), so Week 11 follows the lecture titles and standard theory — check it against the lectures.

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

## Week 11 — Classification: decision trees and random forests

*From lecture titles and standard theory; verify with the lectures.*

- **Decision tree:** splits data on the feature that best separates classes; leaves give the class. Easy to read, no scaling needed.
- **Attribute selection measures**
  - Entropy H = −Σ pᵢ log₂ pᵢ (0 = pure; 1 = 50/50 for two classes).
  - Information gain = H(parent) − weighted H(children). Pick the highest.
  - Gini = 1 − Σ pᵢ² (0 = pure; max 0.5 for two classes). Pick the lowest weighted Gini.
- **Overfitting in trees:** deep trees memorise noise. Control with `max_depth`, `min_samples_split`, `min_samples_leaf`, pruning.
- **Random forest:** many trees on bootstrap samples, each split on a random subset of features, majority vote. Lower variance than a single tree; gives feature importances.
- Python: `DecisionTreeClassifier(criterion="gini"|"entropy", max_depth=…)`, `RandomForestClassifier(n_estimators=…)`, `plot_tree`, `.feature_importances_`.
- **Comparing models:** logistic regression (interpretable coefficients, linear boundary) vs decision tree (rules, can overfit) vs random forest (more accurate, less interpretable).
- **Case study:** employee attrition classification.
