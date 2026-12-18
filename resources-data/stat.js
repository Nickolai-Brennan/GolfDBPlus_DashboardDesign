export default [
  {
    "id": "STAT-001",
    "version": "1.0.0",
    "title": "Arithmetic mean",
    "formula": "x̄=Σxᵢ/n",
    "definition": "n>0; use comparable observations.",
    "example": "Scores 68,70,72 average 70.",
    "model": 1,
    "status": "educational"
  },
  {
    "id": "STAT-002",
    "version": "1.0.0",
    "title": "Median",
    "formula": "Middle ordered value; average middle pair for even n",
    "definition": "Ignore missing only under documented policy.",
    "example": "Carry 240,250,300: median 250.",
    "model": 1,
    "status": "educational"
  },
  {
    "id": "STAT-003",
    "version": "1.0.0",
    "title": "Sample variance",
    "formula": "s²=Σ(xᵢ−x̄)²/(n−1)",
    "definition": "n≥2; squared measurement units.",
    "example": "Scores 68,70,72: variance 4 strokes².",
    "model": 1,
    "status": "educational"
  },
  {
    "id": "STAT-004",
    "version": "1.0.0",
    "title": "Standard deviation",
    "formula": "s=√s²",
    "definition": "Sample variance convention.",
    "example": "Previous scores: SD 2 strokes.",
    "model": 1,
    "status": "educational"
  },
  {
    "id": "STAT-005",
    "version": "1.0.0",
    "title": "Percentile (linear interpolation)",
    "formula": "h=(n−1)p; Q=x⌊h⌋+(h−⌊h⌋)(x⌈h⌉−x⌊h⌋)",
    "definition": "Sorted zero-indexed observations; p∈[0,1].",
    "example": "100,120,140,160: Q75=145.",
    "model": 1,
    "status": "educational"
  },
  {
    "id": "STAT-006",
    "version": "1.0.0",
    "title": "Interquartile range",
    "formula": "IQR=Q75−Q25",
    "definition": "Same percentile convention.",
    "example": "Q75=145, Q25=115: IQR=30 yd.",
    "model": 1,
    "status": "educational"
  },
  {
    "id": "STAT-007",
    "version": "1.0.0",
    "title": "Z-score",
    "formula": "z=(x−μ)/σ",
    "definition": "Reference SD positive; fixed cohort.",
    "example": "Carry 290 vs mean 270, SD 10: z=2.",
    "model": 1,
    "status": "educational"
  },
  {
    "id": "STAT-008",
    "version": "1.0.0",
    "title": "Pearson correlation",
    "formula": "r=Σ(x−x̄)(y−ȳ)/√[Σ(x−x̄)²Σ(y−ȳ)²]",
    "definition": "Paired observations; nonzero variance; not causation.",
    "example": "Pairs (1,2),(2,4),(3,6): r=1.",
    "model": 1,
    "status": "educational"
  },
  {
    "id": "STAT-009",
    "version": "1.0.0",
    "title": "Standard error",
    "formula": "SE=s/√n",
    "definition": "Independent observations or adjusted effective n.",
    "example": "SD 10 yd, n=100: SE=1 yd.",
    "model": 1,
    "status": "educational"
  },
  {
    "id": "STAT-010",
    "version": "1.0.0",
    "title": "Confidence interval",
    "formula": "x̄±t₁₋α/₂,n−1 s/√n",
    "definition": "Independent approximately normal sample mean; use clustered methods for repeated shots.",
    "example": "Mean 250, SD 10, n=25: 95% CI ≈245.87–254.13 yd.",
    "model": 1,
    "status": "educational"
  },
  {
    "id": "STAT-011",
    "version": "1.0.0",
    "title": "Coefficient of variation",
    "formula": "CV=s/|x̄|",
    "definition": "Ratio-scale data; nonzero mean.",
    "example": "SD 10, mean 250: 4%.",
    "model": 1,
    "status": "educational"
  },
  {
    "id": "STAT-012",
    "version": "1.0.0",
    "title": "Median absolute deviation",
    "formula": "MAD=median(|x−median(x)|)",
    "definition": "Robust spread; unscaled.",
    "example": "240,250,300: MAD=10.",
    "model": 1,
    "status": "educational"
  },
  {
    "id": "STAT-013",
    "version": "1.0.0",
    "title": "Sample covariance",
    "formula": "cov=Σ(x−x̄)(y−ȳ)/(n−1)",
    "definition": "Paired n≥2.",
    "example": "(1,2),(2,4),(3,6): covariance 2.",
    "model": 1,
    "status": "educational"
  },
  {
    "id": "STAT-014",
    "version": "1.0.0",
    "title": "Wilson interval",
    "formula": "(p+z²/(2n) ± z√(p(1−p)/n+z²/(4n²)))/(1+z²/n)",
    "definition": "Independent Bernoulli trials.",
    "example": "50/100, z=1.96: approximately 40.4–59.6%.",
    "model": 1,
    "status": "educational"
  }
];
