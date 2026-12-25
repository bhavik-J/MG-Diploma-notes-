# Python for Data Analytics Weeks 5–8 — Short Notes

Only what the quizzes test. ★ = asked in a practice or graded question.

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

## Traps in every quiz

- ★ Options with **prove, exactly, every, always, causes, guarantees** are almost always wrong.
- ★ Significance comes only from p < α, never from coefficient size or sign.
- ★ ttest\_rel(a, b) = a − b; predict\_proba\[:, 1\] = P(yes); np.var(ddof=1) = sample variance; np.std() defaults to ddof = 0.
