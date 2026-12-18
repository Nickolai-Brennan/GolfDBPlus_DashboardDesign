export default [
  {
    "id": "ANLY-001",
    "version": "1.0.0",
    "title": "Rolling mean",
    "formula": "MAₜ=Σⱼ₌₀ᵏ⁻¹xₜ₋ⱼ/k",
    "definition": "Chronological window; avoid future data.",
    "example": "Last three rounds 68,70,69: 69.",
    "model": 7,
    "status": "educational"
  },
  {
    "id": "ANLY-002",
    "version": "1.0.0",
    "title": "Weighted rate",
    "formula": "Σsuccesses/Σeligible attempts",
    "definition": "Never average percentages without denominator weights.",
    "example": "9/10 and 1/2: 10/12=83.33%.",
    "model": 7,
    "status": "educational"
  },
  {
    "id": "ANLY-003",
    "version": "1.0.0",
    "title": "Linear regression",
    "formula": "ŷ=β₀+β₁x; β₁=Cov(x,y)/Var(x)",
    "definition": "Fit training data only; variance positive.",
    "example": "Illustrative ŷ=75−.02x at x=300: 69.",
    "model": 7,
    "status": "educational"
  },
  {
    "id": "ANLY-004",
    "version": "1.0.0",
    "title": "RMSE",
    "formula": "√[Σ(y−ŷ)²/n]",
    "definition": "Same units as target; held-out predictions.",
    "example": "Errors −1,2: RMSE≈1.58.",
    "model": 7,
    "status": "educational"
  },
  {
    "id": "ANLY-005",
    "version": "1.0.0",
    "title": "MAE",
    "formula": "Σ|y−ŷ|/n",
    "definition": "Held-out paired observations.",
    "example": "Errors −1,2: MAE=1.5.",
    "model": 7,
    "status": "educational"
  },
  {
    "id": "ANLY-006",
    "version": "1.0.0",
    "title": "Brier score",
    "formula": "Σ(p−y)²/n",
    "definition": "Binary outcomes; p∈[0,1].",
    "example": "Predictions .8,.3; outcomes 1,0: .065.",
    "model": 7,
    "status": "educational"
  },
  {
    "id": "ANLY-007",
    "version": "1.0.0",
    "title": "Interval coverage",
    "formula": "Σ1[Lᵢ≤yᵢ≤Uᵢ]/n",
    "definition": "Evaluate on independent outcomes.",
    "example": "80 of 100 actual results inside interval: 80%.",
    "model": 7,
    "status": "educational"
  },
  {
    "id": "ANLY-008",
    "version": "1.0.0",
    "title": "Exponential moving average",
    "formula": "EMAₜ=αxₜ+(1−α)EMAₜ₋₁",
    "definition": "0<α≤1; initialize explicitly.",
    "example": "Prior 70, new 68, α=.5: 69.",
    "model": 7,
    "status": "educational"
  },
  {
    "id": "ANLY-009",
    "version": "1.0.0",
    "title": "Field-relative score",
    "formula": "Δ=field mean−player score",
    "definition": "Same round/course cohort.",
    "example": "Field 72, player 69: +3 strokes.",
    "model": 7,
    "status": "educational"
  },
  {
    "id": "ANLY-010",
    "version": "1.0.0",
    "title": "Bias",
    "formula": "mean(ŷ−y)",
    "definition": "Signed prediction error.",
    "example": "Errors +2,−1: +0.5.",
    "model": 7,
    "status": "educational"
  }
];
