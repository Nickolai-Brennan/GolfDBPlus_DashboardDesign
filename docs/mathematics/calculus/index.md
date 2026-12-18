# Calculus

## Limits and derivatives

A derivative is the limit of a difference quotient. Position differentiated by time gives velocity; differentiating velocity gives acceleration. Units must be consistent.

For x(t)=20t+2t² meters, velocity is 20+4t m/s and acceleration is 4 m/s².

## Integration

A definite integral accumulates a quantity. Integrating signed velocity gives displacement; integrating speed gives path length. For v(t)=10+2t over 0–3 seconds, displacement is 39 m.

## Optimization

For idealized height h(t)=20t−5t², derivative is 20−10t. The stationary point t=2 seconds is a maximum because the second derivative is negative. Height is 20 m. This is not a measured golf trajectory.

## Multivariable calculus

Partial derivatives hold other inputs fixed. The gradient of an elevation surface points uphill in a verified coordinate frame. Numerical differentiation amplifies noise; smooth and validate before estimating slope. Arc length integrates the norm of the velocity vector.

## Practice

Derive velocity and acceleration for a quadratic position function. Explain why unverified TOURCAST trajectory coefficients cannot be interpreted as physical height.

Related formulas: CALC-001 through CALC-008. [OpenStax](https://openstax.org/subjects/math).

## Numerical differentiation and integration
Central difference approximates f'(x) by (f(x+h)-f(x-h))/(2h). Smaller h reduces truncation error but can amplify measurement noise. Trapezoidal integration approximates area by interval width times mean endpoint value.

## Gradients and constrained optimization
For z(x,y)=.02x+.01y in consistent length units, the gradient is (.02,.01). Its norm is about .02236, or 2.236% slope. This planar example is synthetic, not a measured green. Optimize landing targets only inside verified playable regions.

## Implementation exercise
Python: `(10+14)*2/2`. SQL: `SELECT (10+14)*2/2.0;`. Both give 24 m for a two-second interval with endpoint speeds 10 and 14 m/s and linear speed interpolation.
