# Algebra

Algebra expresses relationships between unknowns, measurements and parameters. Distinguish a variable (changes per observation), a parameter (fixed for a model version) and a constant.

## Equations and functions

For a linear equation $ax+b=c$, subtract b and divide by nonzero a. A function maps each admissible input to one output. Its domain must exclude invalid denominators and logarithms of nonpositive values.

Example: total distance 280 yd minus roll 25 yd gives carry 255 yd.

## Weighted scores and normalization

$R=\sum w_i x_i/\sum w_i$. Require nonnegative weights and a positive sum. Ratings 90 and 80 with weights .6 and .4 yield 86. Do not average unlike units without a documented normalization. Min–max scaling uses frozen bounds; values outside those bounds may exceed 0–100 unless clipping is specified.

## Polynomials and logarithms

Quadratic roots solve $ax^2+bx+c=0$; check the discriminant and physical domain. Logarithms compress positive measurements such as follower counts. A tenfold increase adds one to a base-10 logarithm.

## Practice

Compute the rating with weights .4 and .6 (answer 84). Explain why changing the normalization cohort changes ratings even when raw performance is unchanged.

Related formulas: ALG-001 through ALG-008. Further reading: [OpenStax](https://openstax.org/subjects/math).

## Systems and inequalities
Solve x+y=100 and 2x+y=160 by subtraction: x=60, y=40. In constrained rating models require weights >=0 and sum=1. A feasible region is the intersection of all constraints.

## Nonlinear functions and sensitivity
For R=100/(1+exp(-z)), the midpoint is 50 at z=0; the response saturates near the bounds. Do not interpret a normalized score as a calibrated probability.

## Implementation exercise
Python: `sum(x*w for x,w in zip([90,80],[.6,.4]))`. SQL: `SELECT 90*.6+80*.4;`. Both yield 86. Test zero total weights and missing inputs.
