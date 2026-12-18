export default [
  {
    "id": "CALC-001",
    "version": "1.0.0",
    "title": "Derivative",
    "formula": "f′(t)=limₕ→₀ [f(t+h)−f(t)]/h",
    "definition": "Differentiable function; units output/time.",
    "example": "x(t)=20t+2t² meters: velocity at 3 s =32 m/s.",
    "model": 6,
    "status": "educational"
  },
  {
    "id": "CALC-002",
    "version": "1.0.0",
    "title": "Second derivative",
    "formula": "a(t)=d²x/dt²",
    "definition": "Twice differentiable position.",
    "example": "x(t)=20t+2t²: acceleration 4 m/s².",
    "model": 6,
    "status": "educational"
  },
  {
    "id": "CALC-003",
    "version": "1.0.0",
    "title": "Definite integral",
    "formula": "∫ₐᵇ v(t)dt=x(b)−x(a)",
    "definition": "Signed displacement, not necessarily path length.",
    "example": "v=10+2t m/s over 0–3 s: 39 m.",
    "model": 6,
    "status": "educational"
  },
  {
    "id": "CALC-004",
    "version": "1.0.0",
    "title": "Chain rule",
    "formula": "(f∘g)′=f′(g)g′",
    "definition": "Differentiable functions.",
    "example": "Height h(t)=(2t+1)²: h′=4(2t+1).",
    "model": 6,
    "status": "educational"
  },
  {
    "id": "CALC-005",
    "version": "1.0.0",
    "title": "Optimization",
    "formula": "f′(t)=0; check endpoints and second derivative",
    "definition": "Stationary points are candidates, not guaranteed maxima.",
    "example": "h=20t−5t² peaks at t=2 s, height 20 m.",
    "model": 6,
    "status": "educational"
  },
  {
    "id": "CALC-006",
    "version": "1.0.0",
    "title": "Arc length",
    "formula": "L=∫√(x′²+y′²+z′²)dt",
    "definition": "Common spatial units and verified axes.",
    "example": "Straight path r(t)=(3t,4t,0), 0≤t≤2: length 10 m.",
    "model": 6,
    "status": "educational"
  },
  {
    "id": "CALC-007",
    "version": "1.0.0",
    "title": "Partial derivative",
    "formula": "∂f/∂x",
    "definition": "Hold other variables fixed.",
    "example": "f(x,y)=x²+3y: ∂f/∂x=2x.",
    "model": 6,
    "status": "educational"
  },
  {
    "id": "CALC-008",
    "version": "1.0.0",
    "title": "Trapezoidal integration",
    "formula": "A≈Σ Δt(vᵢ+vᵢ₊₁)/2",
    "definition": "Ordered timestamps; approximate integral.",
    "example": "Velocity 10→14 over 2 s: 24 m.",
    "model": 6,
    "status": "educational"
  }
];
