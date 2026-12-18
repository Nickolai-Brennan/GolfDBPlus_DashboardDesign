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
