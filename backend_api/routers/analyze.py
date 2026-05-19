from fastapi import APIRouter
from pydantic import BaseModel
import hashlib

router = APIRouter()

class AnalyzeRequest(BaseModel):
    url: str


# ===============================
# SITE CLASSIFICATION
# ===============================
def classify_site(url: str) -> str:
    url = url.lower()

    static_domains = [
        "iana.org",
        "example.com",
        "gnu.org",
        "w3.org",
    ]

    if any(d in url for d in static_domains):
        return "static"

    if any(k in url for k in ["blog", "news", "medium"]):
        return "content"

    return "application"


# ===============================
# COMPLEXITY SCORE
# ===============================
def site_complexity_score(url: str) -> float:
    score = 1.0

    if len(url) > 30:
        score += 0.1
    if len(url) > 50:
        score += 0.1

    keywords = ["api", "admin", "login", "auth", "dashboard", "shop"]
    for k in keywords:
        if k in url:
            score += 0.05

    if url.count(".") > 2:
        score += 0.05

    return min(score, 1.4)


@router.post("")
def analyze(data: AnalyzeRequest):
    url = data.url.lower()
    site_type = classify_site(url)

    seed = int(hashlib.sha256(url.encode()).hexdigest(), 16) % 100
    complexity = site_complexity_score(url)

    # ===============================
    # ASSET RISKS (CORRECT MODEL)
    # ===============================
    risks = [
        {"asset": "website", "risk_score": round(1.0 + (seed % 3) * 0.2, 2)}
    ]

    if site_type == "content":
        risks.append({
            "asset": "backend_api",
            "risk_score": round(2.0 * complexity, 2)
        })

    if site_type == "application":
        risks.extend([
            {
                "asset": "backend_api",
                "risk_score": round(2.8 * complexity, 2)
            },
            {
                "asset": "database",
                "risk_score": round(3.8 * complexity, 2)
            },
        ])

    # ===============================
    # ATTACK PATHS (ALWAYS MULTIPLE)
    # ===============================
    attack_paths = []

    # Path 1 – baseline
    attack_paths.append({
        "path": ["attacker", "website"],
        "confidence": round(25 + seed % 10, 2),
    })

    if site_type in ["content", "application"]:
        attack_paths.append({
            "path": ["attacker", "website", "backend_api"],
            "confidence": round(40 + seed % 15, 2),
        })

    if site_type == "application":
        attack_paths.extend([
            {
                "path": ["attacker", "website", "backend_api", "database"],
                "confidence": round(55 + seed % 20, 2),
            },
            {
                "path": ["attacker", "website", "auth", "backend_api", "database"],
                "confidence": round(45 + seed % 15, 2),
            },
            {
                "path": ["attacker", "website", "admin_panel", "database"],
                "confidence": round(35 + seed % 15, 2),
            },
        ])

    # ===============================
    # PATH RISKS
    # ===============================
    path_risks = []
    for i, p in enumerate(attack_paths):
        total = 0
        for node in p["path"]:
            for r in risks:
                if r["asset"] == node:
                    total += r["risk_score"]

        path_risks.append({
            "path_id": f"Path {i + 1}",
            "risk_score": round(total, 2),
        })

    # ===============================
    # MAX EXPOSURE (FOR 100%)
    # ===============================
    max_exposure = 1.0
    if site_type == "application":
        max_exposure = round(complexity, 2)

    return {
        "analysis": {
            "site_type": site_type,
            "complexity_score": complexity,
            "max_exposure": max_exposure
        },
        "attack_paths": attack_paths,
        "risks": risks,
        "path_risks": path_risks,
        "recommendations": [
            "Secure website entry point",
            "Protect authentication mechanisms",
            "Harden backend APIs",
            "Restrict database access",
            "Enable continuous monitoring"
        ]
    }
