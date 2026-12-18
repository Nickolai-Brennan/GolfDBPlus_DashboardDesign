export default [
  {
    "id": "GOLF-001",
    "version": "1.0.0",
    "title": "Fairways in regulation",
    "formula": "100×fairways hit/eligible tee shots",
    "definition": "Exclude par 3; define eligibility and penalties.",
    "example": "10/14=71.43%.",
    "model": 0,
    "status": "educational"
  },
  {
    "id": "GOLF-002",
    "version": "1.0.0",
    "title": "Greens in regulation",
    "formula": "100×GIR holes/eligible holes",
    "definition": "Green reached in par−2 strokes or fewer, including holed outcomes under adopted rules.",
    "example": "12/18=66.67%.",
    "model": 0,
    "status": "educational"
  },
  {
    "id": "GOLF-003",
    "version": "1.0.0",
    "title": "Scrambling",
    "formula": "100×par-or-better after missed GIR/missed GIR",
    "definition": "Completed eligible holes.",
    "example": "4/6=66.67%.",
    "model": 0,
    "status": "educational"
  },
  {
    "id": "GOLF-004",
    "version": "1.0.0",
    "title": "Scoring average",
    "formula": "Σround strokes/completed rounds",
    "definition": "Raw, not field-adjusted.",
    "example": "68+70+69+71 over 4 =69.5.",
    "model": 0,
    "status": "educational"
  },
  {
    "id": "GOLF-005",
    "version": "1.0.0",
    "title": "Strokes gained",
    "formula": "E(start)−1−E(end)",
    "definition": "Versioned lie/distance baseline; holed E=0; account for penalties.",
    "example": "Expected 3.8→2.5 after one stroke: +0.3.",
    "model": 0,
    "status": "educational"
  },
  {
    "id": "GOLF-006",
    "version": "1.0.0",
    "title": "Smash factor",
    "formula": "ball speed/club speed",
    "definition": "Same speed units; positive club speed.",
    "example": "180/120=1.50.",
    "model": 0,
    "status": "educational"
  },
  {
    "id": "GOLF-007",
    "version": "1.0.0",
    "title": "Proximity",
    "formula": "Σremaining distance/n",
    "definition": "Define eligible shots and units; include holed as zero when eligible.",
    "example": "10,20,30 ft: 20 ft.",
    "model": 0,
    "status": "educational"
  },
  {
    "id": "GOLF-008",
    "version": "1.0.0",
    "title": "Birdie or better rate",
    "formula": "100×birdie-or-better holes/completed holes",
    "definition": "Completed holes only.",
    "example": "5/18: 27.78%.",
    "model": 0,
    "status": "educational"
  },
  {
    "id": "GOLF-009",
    "version": "1.0.0",
    "title": "Score to par",
    "formula": "Σ(strokes−par)",
    "definition": "Include applicable penalties.",
    "example": "72 strokes on par 70: +2.",
    "model": 0,
    "status": "educational"
  },
  {
    "id": "GOLF-010",
    "version": "1.0.0",
    "title": "Putting make rate",
    "formula": "100×makes/eligible putts",
    "definition": "Same distance band and lie.",
    "example": "8/20: 40%.",
    "model": 0,
    "status": "educational"
  }
];
