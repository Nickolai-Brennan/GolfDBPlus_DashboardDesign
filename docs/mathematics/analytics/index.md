# Analytics

## Analytical questions

Descriptive: what happened? Diagnostic: what associations explain the change? Predictive: what might happen? Prescriptive: which action maximizes a defined objective under constraints?

## Grain and aggregation

GolfDB+ flows from shot to hole, round, event, season and career. Count eligible observations before computing rates. Combining 9/10 and 1/2 gives 10/12, not the unweighted average of 90% and 50%.

## Benchmarking and time series

Freeze baseline populations and compare matched shot contexts. Rolling averages must use only information available at the evaluation time. Field-relative scoring compares players on a comparable course and round.

## Prediction and evaluation

Split by time and event to avoid leakage. MAE measures absolute error; RMSE emphasizes larger errors. Brier score evaluates binary probability forecasts. Assess calibration and interval coverage on held-out events.

## Practice

Design a 2025 baseline and 2026 evaluation for carry distance. Specify eligibility, units, minimum samples and uncertainty before comparing.

Related formulas: ANLY, BASE and ML categories.

## Feature engineering and leakage
Construct rolling features using only observations preceding prediction time. Split by event date, freeze the baseline and retain a final untouched test set. Missingness indicators can reveal collection bias.

## Calibration and decisions
For forecasts .8 and .3 with outcomes 1 and 0, Brier score is (.04+.09)/2=.065. Compare against a simple historical-rate baseline. A calibrated forecast is not necessarily a profitable or optimal decision.

## Implementation exercise
Python: `sum((p-y)**2 for p,y in [(0.8,1),(0.3,0)])/2`. SQL: `SELECT avg(power(p-y,2)) FROM (VALUES (.8,1),(.3,0)) t(p,y);`. Both yield .065.
