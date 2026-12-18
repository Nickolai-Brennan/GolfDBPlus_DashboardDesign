export default [
  {
    "id": "ML-001",
    "version": "1.0.0",
    "title": "Logistic probability",
    "formula": "p=1/(1+exp(−z))",
    "definition": "z is fitted linear predictor.",
    "example": "z=0: .5.",
    "model": 7,
    "status": "educational"
  },
  {
    "id": "ML-002",
    "version": "1.0.0",
    "title": "Precision",
    "formula": "TP/(TP+FP)",
    "definition": "Positive predicted count >0.",
    "example": "8 TP,2 FP: .8.",
    "model": 7,
    "status": "educational"
  },
  {
    "id": "ML-003",
    "version": "1.0.0",
    "title": "Recall",
    "formula": "TP/(TP+FN)",
    "definition": "Actual positives >0.",
    "example": "8 TP,4 FN: .667.",
    "model": 7,
    "status": "educational"
  },
  {
    "id": "ML-004",
    "version": "1.0.0",
    "title": "F1 score",
    "formula": "2PR/(P+R)",
    "definition": "Positive denominator.",
    "example": "P=.8,R=.667: ≈.727.",
    "model": 7,
    "status": "educational"
  },
  {
    "id": "ML-005",
    "version": "1.0.0",
    "title": "R squared",
    "formula": "1−SSE/SST",
    "definition": "Nonconstant targets; can be negative.",
    "example": "SSE=20,SST=100: .8.",
    "model": 7,
    "status": "educational"
  }
];
