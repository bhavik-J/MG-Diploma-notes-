# Python for Data Analytics Weeks 9–11 — Short Notes

Only what the quizzes test. ★ = asked in a graded question.
Sources: all Week 9 and 10 lecture slides (Drive, 9.1–9.9 and 10.1–10.10), Week 9 and 10 graded assignments (reviewed). Week 11 slides are not uploaded yet and the Week 11 graded assignment is still unattempted (due 23 Dec), so Week 11 is built from its 10 activity question sets.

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

**More on residual plots (9.2, 9.3)**

- The error assumptions are what make the t test, F test, confidence and prediction intervals valid. Break them and those can be wrong.
- Ice-cream example: ŷ = 60 + 5x (x = student population); residuals like −12, 15, 18, −21 sit in an even band → model OK.
- Plot residuals against x or against ŷ. In simple regression both give the same picture; in multiple regression use ŷ (it combines all predictors on one axis).
- Curved pattern → E(ε) is not zero across x → add x² or more predictors. Funnel → transform y or use WLS.
- Python demo (200 obs, TV/Radio/Newspaper ads): TV has r = 0.90 with sales; `sm.OLS` gives Sales = 6.95 + 0.055 × TV. Check residual histogram / Q-Q for shape and residuals vs fitted for funnel or curve.

**Multicollinearity**

- Predictors carry the same information → coefficients swing, signs flip, standard errors inflate, useful predictors look insignificant. Prediction can still be fine.
- The data fixes the combined effect, not the split: drop one quarter and TV goes 3.1 → 1.4 while Digital goes 0.2 → 1.9, yet their sum and R² barely move.
- VIF enters the slope's standard error: S_bj = S_e / √Σ(xⱼ − x̄ⱼ)² × √VIF. TV vs Digital r = 0.94 → R² = 0.88 → VIF = 1/0.12 = 8.6 → SE about √8.6 ≈ 2.9× wider. "Wasted sample": at VIF 8.6, 20 quarters tell you as much about TV alone as 2–3 independent quarters.
- Standard-error worked example (5 points, ŷ = 2.2 + 0.6x): SSE = 2.40, S_e = √(2.40/3) = 0.894, S_b1 = 0.894/√10 = 0.283, t = 0.60/0.283 = 2.12; 95% CI 0.60 ± 3.18 × 0.283 = −0.30 to 1.50, contains 0 → slope not established.
- Salary case (Experience, Age, Education): auxiliary R² 0.9961 → VIF Experience 256.4, Age 257.8; Education R² 0.2778 → VIF 1.39. The pair is the problem, not the third predictor.
- Textbook rule: VIF > 10 or auxiliary R² > 0.90 = severe.
- Python demo (100 weeks of ad spend): TV–Digital r = 0.99, VIF 79.55 and 79.15 (severe); Radio 1.64; Newspaper ≤ 0.18 correlation with everything.
- **Fixes:** drop one (keep the one tied more directly to y), combine them (e.g. "Total Ad Spend", career-stage index), collect more varied data, ridge regression, principal components.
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
- Always plot before you fit: R² and correlation can look fine while one point steers the line.
- **Diwali order case (9.6):** 29 kirana orders plus one Diwali bulk order (₹48,000 spend → ₹4.8 lakh sales). Adding it moves the slope 4.42 → 5.53 (+25%), intercept 21.78 → 1.05, and R² falls 0.935 → 0.718. Compare fits with and without a suspicious point to judge its influence.
- Three types in that case: a wedding order (normal spend, sales far above the line) = outlier only; a new hypermarket (₹1 lakh spend, far beyond every other order) = influential; the Diwali order = both.
- **Salary screening (9.7, 20 employees):** Q1 ₹49,500, Q3 ₹60,500, IQR ₹11,000 → limits ₹33,000–₹77,000, so IQR flags E19 (₹15,000) and E20 (₹135,000). Z-scores: E20 +3.64 (flagged), E19 −1.94 (not). **Masking:** an extreme value inflates the SD and hides other outliers, so the methods disagree.
- Combine rules with OR (`IQR_Outlier | Z_Outlier`) → 2 of 20 sent for review.
- Without E19 and E20: mean falls ₹2,022, SD ₹21,513 → ₹7,101, **median unchanged** (₹54,500). Report the median and IQR as robust measures.
- Business actions: verify against source records → explain genuine values (senior role, intern) → correct only confirmed errors → report robust measures.

**Heteroscedasticity**

- Coefficients stay unbiased; standard errors, p-values and intervals become wrong.
- Fixes: log-transform y, weighted least squares (weights = 1/variance), or robust standard errors.
- ★ To keep the original OLS coefficients and fix inference → **heteroscedasticity-robust standard errors**. Never delete the high-variance group.
- ★ Variance ratio = (high SD / low SD)². SD 12 vs 3 → 16.
- "Hetero" = different, "scedasticity" = spread. The fan can widen or narrow. Example: store sales errors of a few thousand at $10K predicted, ±$20K at $90K.
- Effects: misleading confidence intervals, unreliable p-values, inefficient (less precise) estimates, uneven trust in forecasts for large values.
- Detect: residuals vs predicted plot, or split into low/high groups and compare residual spread (case study spread ratio < 2 = OK).
- Fourth remedy: model the groups separately or add an interaction term.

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

**Case study: CoolNest air coolers (10.8–10.9)** — 20 quarters of units sold; Q2 peaks every year, Q4 is lowest.

| Method | MAD | MAPE |
| --- | --- | --- |
| Decomposition + trend | 29.5 | 1.8% |
| Exponential smoothing (α 0.3) | 328.2 | 17.5% |
| Linear trend (Y = 1267.2 + 36.13t) | 313.9 | 18.1% |
| Quadratic trend | 315.8 | 18.3% |
| Moving average (3) | 378.6 | 20.8% |
| Weighted MA (3,2,1) | 410.5 | 22.9% |
| Naïve | 481.2 | 26.9% |

- Smoothing and trend lag or miss the seasonal swings; decomposition wins by a mile.
- Seasonal indices: Q1 0.910, Q2 1.365 (37% above average), Q3 0.941, Q4 0.784 (22% below). Deseasonalised trend Y = 1218.0 + 41.09t.
- Year 6 forecast: 1,893 / 2,898 / 2,035 / 1,729. Action: stock up and hire temps before Q2, cut orders and discount in Q4, recompute indices as data arrives.

## Week 11 — Classification: decision trees and random forests

*From the 10 Week 11 activity question sets (slides aren't posted). I didn't submit them, so the worked answers are my own calculations.*

**Decision tree basics**

- Supervised; works for classification **and** regression; captures nonlinear relationships; easy to read and visualise.
- Root node holds the whole training set → internal nodes test an attribute → leaf nodes give the class. **Pruning** removes unwanted branches.
- Build: start with all training data, pick the best attribute with an **Attribute Selection Measure (ASM)**, split, repeat on each subset until nodes are pure.
- Weakness: a small change in the training data can produce a very different tree; not immune to overfitting.

**Python**

- `X = df[["Age", "Income", "PreviousPurchases"]]`, `y = df["Purchase"]` (target never in X).
- `DecisionTreeClassifier()` creates the model; `fit(X, y)` learns the rules; then `predict`. Spending 1000–3000 → 0 and 5000–7000 → 1, so `predict([[4500]])` → **[1]** (split at 4000).
- `plot_tree(model, feature_names=X.columns, class_names=[...], filled=True)` only draws the tree; it doesn't retrain.

**Attribute selection measures**

```latex
\text{Gini} = 1 - \sum p_i^2 \qquad \text{Entropy} = -\sum p_i \log_2 p_i \qquad \text{IG} = H_{\text{parent}} - \text{weighted } H_{\text{children}}
```

- Pure node: Gini = 0, entropy = 0. A 50/50 two-class node has **maximum** impurity (Gini 0.5, entropy 1).
- A good split lowers the weighted impurity of the children. **CART** (Gini) picks the **lowest** weighted Gini; ID3 picks the **highest** information gain (= lowest weighted entropy after the split).
- Worked: 5 churn / 15 not → Gini = 1 − (0.25² + 0.75²) = **0.375**. 14 / 6 → **0.42**. 8 / 2 → 0.32.
- Entropy 30 / 10: −(0.75 × −0.415 + 0.25 × −2) = **0.811**.
- Weighted Gini = Σ (nₖ/n) × Giniₖ. Gold 8/0, Silver 6/4, Regular 2/10 → (0 + 10 × 0.48 + 12 × 0.278)/30 = **0.271**. Machines 0/10, 5/5, 2/8 → (0 + 0.5 + 0.32)/3 = 0.273.
- Choosing a split: Subscription (0.48, 0.32 → 0.40) vs Satisfaction (0.42, 0.18 → **0.30**) → pick Satisfaction. Age group (10 × 0.48 + 20 × 0.32 + 30 × 0.18)/60 = 0.277, vs Previous Purchases 0.250 → root = Previous Purchases.
- Entropy 0.95 at the parent; children's weighted entropy 0.45 / 0.3 / **0.2** / 0.6 → split on the 0.2 attribute (IG 0.75).
- Below the root, each subset picks its own best attribute (Salaried → Income Group 0.12; Self-employed → Credit History 0.00). A pure subset becomes a leaf; a mixed one splits further.

**Overfitting**

- Great on training data, poor on new data = overfitting (learned noise). Restrict `max_depth` (also `min_samples_split`, `min_samples_leaf`, pruning).
- Depth 2 / 4 / 8 / none → test accuracy 76% / **87%** / 74% / 61% → choose depth 4 (highest **test** accuracy, not training).
- `train_test_split(test_size=0.25, random_state=10)`: 25% for testing; `random_state` makes results reproducible; `max_depth=3` is a cap, not a requirement on every branch.
- `accuracy_score` = correct ÷ total (8 of 10 → 0.80).

**Random forest**

- Many trees, each on a bootstrap sample (**bagging**: trees in parallel; boosting builds them one after another), with random feature subsets; final class by **majority vote**. Individual trees can still be wrong.
- More **stable**: a single tree swung 74–89% (15 points) across small data changes; the forest stayed 89–92% and averaged higher.
- Majority vote across 7 trees: count the 1s per row; 4 or more → class 1.
- `RandomForestClassifier(n_estimators=80)` = 80 trees (not depth). 240 rows with `test_size=0.25` → 60 predictions.
- Example: tree accuracy 7/10 vs forest 9/10 → forest 20 points better.

**Comparing logistic regression, decision tree, random forest**

| Model | Strength | Watch out |
| --- | --- | --- |
| Logistic regression | Interpretable statistical model, fast | Linear boundary |
| Decision tree | Readable decision rules | Overfits, unstable |
| Random forest | Usually most accurate and stable | Harder to interpret; not always the best |

- Compare predictions with **y_test**, never y_train. Accuracy gap example: (230 − 195)/250 = 14 points.
- Pick by business needs: if the bank needs ≥ 85% test accuracy, interpretability and speed → **logistic regression**. To minimise fraud classed as genuine, compare false negatives (actual 1 predicted 0), not just accuracy.

**Case study: employee attrition**

- `pd.crosstab(df["OverTime"], df["Attrition"])` then a bar chart: attrition rate = leavers ÷ group total. It shows association, **not** that overtime causes attrition.
- Prep: map Yes/No to 1/0; `pd.get_dummies(df["Department"], prefix="Department")` then drop the original. Age, MonthlyIncome, OverTime, JobSatisfaction + 3 department dummies → `X.shape[1]` = **7**.
- 500 rows with `test_size=0.20` → 400 train, 100 test; `X_test.iloc[[5]]` = the sixth test row; a predicted 1 is a prediction, not a guarantee.
- Read the confusion matrix (rows = actual, columns = predicted): recall for leavers = TP/(TP + FN), precision = TP/(TP + FP); FN = predicted to stay but left.
- `model.feature_importances_` ranks features (e.g. OverTime, JobSatisfaction, MonthlyIncome) to guide retention; importance is not causation.
