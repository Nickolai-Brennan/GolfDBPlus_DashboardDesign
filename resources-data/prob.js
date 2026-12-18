export default [
  {
    "id": "PROB-001",
    "version": "1.0.0",
    "title": "Conditional probability",
    "formula": "P(A|B)=P(A∩B)/P(B)",
    "definition": "P(B)>0.",
    "example": "12 birdies in 40 GIR holes: 30%.",
    "model": 7,
    "status": "educational"
  },
  {
    "id": "PROB-002",
    "version": "1.0.0",
    "title": "Expected value",
    "formula": "E[X]=ΣxP(X=x)",
    "definition": "Probabilities sum to one.",
    "example": "Birdie −1 at .3, par 0 at .6, bogey +1 at .1: −0.2 strokes.",
    "model": 7,
    "status": "educational"
  },
  {
    "id": "PROB-003",
    "version": "1.0.0",
    "title": "Bayes theorem",
    "formula": "P(A|B)=P(B|A)P(A)/P(B)",
    "definition": "Use calibrated probabilities.",
    "example": "Prior .2, likelihood .8, evidence .4: posterior .4.",
    "model": 7,
    "status": "educational"
  },
  {
    "id": "PROB-004",
    "version": "1.0.0",
    "title": "Binomial probability",
    "formula": "P(X=k)=C(n,k)pᵏ(1−p)ⁿ⁻ᵏ",
    "definition": "Independent equal-probability trials.",
    "example": "Exactly 2 makes in 3 putts at p=.5: .375.",
    "model": 7,
    "status": "educational"
  },
  {
    "id": "PROB-005",
    "version": "1.0.0",
    "title": "Complement",
    "formula": "P(not A)=1−P(A)",
    "definition": "Exhaustive complement.",
    "example": "Make probability .7: miss .3.",
    "model": 7,
    "status": "educational"
  },
  {
    "id": "PROB-006",
    "version": "1.0.0",
    "title": "Independent joint probability",
    "formula": "P(A∩B)=P(A)P(B)",
    "definition": "Independence required.",
    "example": "Two independent .5 makes: .25.",
    "model": 7,
    "status": "educational"
  }
];
