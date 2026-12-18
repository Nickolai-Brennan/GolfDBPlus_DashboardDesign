# Statistics

## Population, sample and grain

A population is the target set; a sample is the observed subset. Shots within a player or round are correlated. Missing radar data may be selective, not random.

## Location and dispersion

Mean is sum divided by count. Median is the middle ordered value. Sample variance is $s^2=\sum(x_i-\bar{x})^2/(n-1)$ for n at least two. Scores 68,70,72 have mean 70 and sample SD 2 strokes.

## Quantiles and association

Use a declared quantile interpolation method. Pearson correlation measures linear association, not causation. Covariance retains product units; correlation is dimensionless.

## Inference

Standard error s/sqrt(n) assumes independent observations. Confidence intervals quantify uncertainty in an estimator, not the range of individual shots. Use player or round clustered resampling when appropriate. Report effect sizes and coverage, not just significance.

## Practice

Compare two golfers with equal mean carry but different SD. Explain why missing radar records can bias that comparison.

Related formulas: STAT-001 through STAT-014. [NIST handbook](https://www.itl.nist.gov/div898/handbook/).

## Distributions and inference
A Bernoulli variable represents a single eligible make/miss. Its variance is p(1-p). A binomial count assumes independent trials with common p; heterogeneous putt distances violate this assumption.

## Regression and uncertainty
Least squares minimizes squared residuals. Inspect residuals, leverage and out-of-sample error. For repeated shots use clustered resampling at player or event level. A confidence interval for a mean differs from a prediction interval for a future shot.

## Implementation exercise
Python: `statistics.stdev([68,70,72])` after importing statistics. SQL: `SELECT stddev_samp(x) FROM (VALUES (68),(70),(72)) t(x);`. Both return 2. Report sample size alongside dispersion.
