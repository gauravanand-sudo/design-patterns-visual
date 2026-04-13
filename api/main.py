from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from data import PATTERNS

app = FastAPI(title="Design Patterns API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["GET"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {"status": "ok", "patterns": len(PATTERNS)}


@app.get("/patterns")
def list_patterns():
    return [
        {
            "id": p["id"],
            "name": p["name"],
            "category": p["category"],
            "tagline": p["tagline"],
        }
        for p in PATTERNS
    ]


@app.get("/patterns/{pattern_id}")
def get_pattern(pattern_id: str):
    for p in PATTERNS:
        if p["id"] == pattern_id:
            return p
    raise HTTPException(status_code=404, detail="Pattern not found")


@app.get("/patterns/category/{category}")
def by_category(category: str):
    results = [p for p in PATTERNS if p["category"] == category]
    if not results:
        raise HTTPException(status_code=404, detail="Category not found")
    return results
