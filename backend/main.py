"""
EaseGrow Backend API — FastAPI application.
Handles lead capture (saved to JSON file) and health checks.
"""
import json
import os
import uuid
from datetime import datetime, timezone
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel, EmailStr, Field

# ---------------------------------------------------------------------------
# Configuration
# ---------------------------------------------------------------------------
DATA_DIR = Path(__file__).parent / "data"
LEADS_FILE = DATA_DIR / "leads.json"

# Allowed CORS origins — read from env so it travels across environments
ALLOWED_ORIGINS = [
    origin.rstrip("/")
    for origin in os.getenv(
        "CORS_ORIGINS",
        "http://localhost:3000,http://localhost:5173",
    ).split(",")
    if origin.strip()
]

# ---------------------------------------------------------------------------
# Models
# ---------------------------------------------------------------------------

class LeadCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=100)
    email: EmailStr
    company: str = Field(default="", max_length=200)
    message: str = Field(..., min_length=1, max_length=2000)


class LeadResponse(BaseModel):
    id: str
    name: str
    email: str
    company: str
    message: str
    created_at: str

# ---------------------------------------------------------------------------
# App
# ---------------------------------------------------------------------------

app = FastAPI(
    title="EaseGrow API",
    description="Backend API for the EaseGrow AI agency website.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

def _ensure_data_file() -> None:
    """Create the leads JSON file with a fresh structure if it doesn't exist."""
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    if not LEADS_FILE.exists():
        LEADS_FILE.write_text(json.dumps({"leads": []}, indent=2))


def _read_leads() -> list[dict]:
    """Read all leads from the JSON store."""
    _ensure_data_file()
    try:
        data = json.loads(LEADS_FILE.read_text())
        return data.get("leads", [])
    except (json.JSONDecodeError, KeyError):
        return []


def _write_leads(leads: list[dict]) -> None:
    """Persist the full leads list to the JSON store."""
    _ensure_data_file()
    LEADS_FILE.write_text(json.dumps({"leads": leads}, indent=2))


# ---------------------------------------------------------------------------
# Routes
# ---------------------------------------------------------------------------

@app.get("/api/health")
async def health_check():
    """Health check endpoint."""
    return {"status": "healthy", "service": "easegrow-api", "version": "1.0.0"}


@app.post("/api/leads", response_model=LeadResponse, status_code=201)
async def create_lead(lead: LeadCreate):
    """Capture a new lead and persist it to the JSON store."""
    new_lead = {
        "id": str(uuid.uuid4()),
        "name": lead.name.strip(),
        "email": str(lead.email),
        "company": lead.company.strip(),
        "message": lead.message.strip(),
        "created_at": datetime.now(timezone.utc).isoformat(),
    }

    leads = _read_leads()
    leads.append(new_lead)
    _write_leads(leads)

    return JSONResponse(status_code=201, content=new_lead)


@app.get("/api/leads")
async def list_leads():
    """Return all captured leads (for potential admin use)."""
    return {"leads": _read_leads(), "count": len(_read_leads())}
