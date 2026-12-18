export default [
  {
    "id": "BASE-001",
    "version": "1.0.0",
    "title": "Baseline sample coverage",
    "formula": "n_valid/n_eligible",
    "definition": "Document eligibility and missingness.",
    "example": "80/100: .8.",
    "model": 8,
    "status": "educational"
  },
  {
    "id": "BASE-002",
    "version": "1.0.0",
    "title": "Baseline percentile rank",
    "formula": "(count below + .5 count equal)/n",
    "definition": "Midrank convention; fixed cohort.",
    "example": "2 below,2 equal of 10: .3.",
    "model": 8,
    "status": "educational"
  },
  {
    "id": "BASE-003",
    "version": "1.0.0",
    "title": "Relative baseline change",
    "formula": "100(current−baseline)/baseline",
    "definition": "Nonzero baseline.",
    "example": "260 vs 250: 4%.",
    "model": 8,
    "status": "educational"
  },
  {
    "id": "BASE-004",
    "version": "1.0.0",
    "title": "Pooled mean",
    "formula": "Σnᵢμᵢ/Σnᵢ",
    "definition": "Disjoint cohorts and comparable units.",
    "example": "10 at 250,20 at 265: 260.",
    "model": 8,
    "status": "educational"
  },
  {
    "id": "BASE-005",
    "version": "1.0.0",
    "title": "Expected putt makes",
    "formula": "Σpᵢ",
    "definition": "Calibrated per-attempt probabilities.",
    "example": ".8+.5+.2=1.5.",
    "model": 8,
    "status": "educational"
  }
];
