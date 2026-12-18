export default [
  {
    "id": "LA-001",
    "version": "1.0.0",
    "title": "Euclidean distance",
    "formula": "d=√[(x₂−x₁)²+(y₂−y₁)²]",
    "definition": "Same coordinate frame and units.",
    "example": "Offsets 30 and 40 ft: 50 ft.",
    "model": 6,
    "status": "educational"
  },
  {
    "id": "LA-002",
    "version": "1.0.0",
    "title": "Dot product",
    "formula": "a·b=Σaᵢbᵢ",
    "definition": "Equal dimensions.",
    "example": "(3,4)·(1,0)=3 ft projection.",
    "model": 6,
    "status": "educational"
  },
  {
    "id": "LA-003",
    "version": "1.0.0",
    "title": "Rotation",
    "formula": "x′=x cosθ−y sinθ; y′=x sinθ+y cosθ",
    "definition": "Consistent angle convention; radians in code.",
    "example": "Rotate (10,0) by 90°: (0,10).",
    "model": 6,
    "status": "educational"
  },
  {
    "id": "LA-004",
    "version": "1.0.0",
    "title": "Covariance matrix",
    "formula": "S=Σ(xᵢ−x̄)(xᵢ−x̄)ᵀ/(n−1)",
    "definition": "Paired coordinates, n≥2.",
    "example": "Points (0,0),(2,2): S=[[2,2],[2,2]].",
    "model": 6,
    "status": "educational"
  },
  {
    "id": "LA-005",
    "version": "1.0.0",
    "title": "Vector magnitude",
    "formula": "||v||=√Σvᵢ²",
    "definition": "Common units.",
    "example": "(3,4,12): magnitude 13.",
    "model": 6,
    "status": "educational"
  },
  {
    "id": "LA-006",
    "version": "1.0.0",
    "title": "Angle between vectors",
    "formula": "θ=acos(a·b/(||a||||b||))",
    "definition": "Nonzero vectors.",
    "example": "(1,0),(0,1): 90°.",
    "model": 6,
    "status": "educational"
  }
];
