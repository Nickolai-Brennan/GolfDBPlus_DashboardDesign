export default [
  {
    "id": "GDB-001",
    "version": "1.0.0",
    "title": "Caddy Zone points",
    "formula": "2G+0.5Y−2H",
    "definition": "Project scoring components; G,Y,H mutually exclusive per shot; mishit rules still require formalization.",
    "example": "3 green,2 yellow,1 hazard: 5 points.",
    "model": 8,
    "status": "educational"
  },
  {
    "id": "GDB-002",
    "version": "1.0.0",
    "title": "Player rating (proposed)",
    "formula": "R=Σwᵢrᵢ; Σwᵢ=1",
    "definition": "Ratings 0–100; weights not calibrated.",
    "example": "Power 90 (.4), accuracy 80 (.6): 84.",
    "model": 8,
    "status": "proposed"
  },
  {
    "id": "GDB-003",
    "version": "1.0.0",
    "title": "Course difficulty (proposed)",
    "formula": "D=100Σwᵢdᵢ",
    "definition": "Normalized difficulty inputs 0–1; weights sum to one.",
    "example": "Scoring .7 (.6), hazards .5 (.4): 62.",
    "model": 8,
    "status": "proposed"
  },
  {
    "id": "GDB-004",
    "version": "1.0.0",
    "title": "Baseline deviation",
    "formula": "Δ=x_current−x_baseline",
    "definition": "Freeze reference period; comparable units and shot contexts.",
    "example": "Carry 260 vs 250: +10 yd.",
    "model": 8,
    "status": "educational"
  },
  {
    "id": "GDB-005",
    "version": "1.0.0",
    "title": "Event prestige (proposed)",
    "formula": "P=100Σwᵢpᵢ",
    "definition": "Normalized field, history, status and purse; weights uncalibrated.",
    "example": "Field .9 (.5), history .8 (.5): 85.",
    "model": 8,
    "status": "proposed"
  },
  {
    "id": "GDB-006",
    "version": "1.0.0",
    "title": "Range carry band",
    "formula": "b=50⌊carry/50⌋ for carry<300; 300+ otherwise",
    "definition": "Verified yards, nonnegative; missing unknown; not club identity.",
    "example": "Carry 218 yd belongs to [200,250).",
    "model": 8,
    "status": "educational"
  },
  {
    "id": "GDB-007",
    "version": "1.0.0",
    "title": "Mental IQ proxy (proposed)",
    "formula": "M=100(p−0.5)",
    "definition": "p is oriented percentile fraction; not psychological assessment.",
    "example": "p=.8: +30.",
    "model": 8,
    "status": "proposed"
  },
  {
    "id": "GDB-008",
    "version": "1.0.0",
    "title": "Range-to-course delta",
    "formula": "Δ=competition mean−practice mean",
    "definition": "Matched distance bands and units; descriptive only.",
    "example": "260−255=5 yd.",
    "model": 8,
    "status": "educational"
  }
];
