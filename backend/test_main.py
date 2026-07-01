"""
EaseGrow Backend API Tests.
Run with: cd /workspace/backend && python -m pytest test_main.py -v
"""
import json
import os
import sys
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

# Ensure we can import main.py
sys.path.insert(0, str(Path(__file__).parent))
from main import app, LEADS_FILE, _write_leads  # noqa: E402

client = TestClient(app)


@pytest.fixture(autouse=True)
def clean_leads():
    """Reset leads file before each test."""
    _write_leads([])
    yield
    _write_leads([])


# ---------------------------------------------------------------------------
# Health
# ---------------------------------------------------------------------------

def test_health_check():
    """GET /api/health returns 200 and healthy status."""
    response = client.get("/api/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert data["service"] == "easegrow-api"


# ---------------------------------------------------------------------------
# Create Lead
# ---------------------------------------------------------------------------

def test_create_lead_success():
    """POST /api/leads with valid data returns 201 and the created lead."""
    payload = {
        "name": "Jane Doe",
        "email": "jane@example.com",
        "company": "Acme Corp",
        "message": "Interested in AI receptionist",
    }
    response = client.post("/api/leads", json=payload)
    assert response.status_code == 201
    data = response.json()
    assert "id" in data
    assert data["name"] == "Jane Doe"
    assert data["email"] == "jane@example.com"
    assert data["company"] == "Acme Corp"
    assert data["message"] == "Interested in AI receptionist"
    assert "created_at" in data


def test_lead_persisted_to_file():
    """Lead is written to leads.json after a successful POST."""
    payload = {
        "name": "Persisted User",
        "email": "persisted@test.com",
        "company": "TestCo",
        "message": "Check persistence",
    }
    response = client.post("/api/leads", json=payload)
    assert response.status_code == 201

    stored = json.loads(LEADS_FILE.read_text())
    assert len(stored["leads"]) == 1
    assert stored["leads"][0]["email"] == "persisted@test.com"


def test_create_lead_without_company():
    """Company is optional — should still succeed."""
    payload = {
        "name": "Solo Founder",
        "email": "solo@example.com",
        "message": "No company field",
    }
    response = client.post("/api/leads", json=payload)
    assert response.status_code == 201
    assert response.json()["company"] == ""


# ---------------------------------------------------------------------------
# Validation
# ---------------------------------------------------------------------------

def test_invalid_email_rejected():
    """POST with a malformed email returns 422."""
    payload = {
        "name": "Bad Email",
        "email": "not-an-email",
        "message": "Should fail",
    }
    response = client.post("/api/leads", json=payload)
    assert response.status_code == 422


def test_missing_name_rejected():
    """POST without name returns 422."""
    payload = {
        "email": "test@example.com",
        "message": "No name",
    }
    response = client.post("/api/leads", json=payload)
    assert response.status_code == 422


def test_missing_message_rejected():
    """POST without message returns 422."""
    payload = {
        "name": "No Message",
        "email": "test@example.com",
    }
    response = client.post("/api/leads", json=payload)
    assert response.status_code == 422


def test_empty_string_rejected():
    """Empty strings for required fields are rejected."""
    payload = {
        "name": "",
        "email": "test@example.com",
        "message": "",
    }
    response = client.post("/api/leads", json=payload)
    assert response.status_code == 422


def test_message_too_long_rejected():
    """Messages over 2000 chars are rejected."""
    payload = {
        "name": "Long Sender",
        "email": "long@test.com",
        "message": "x" * 2001,
    }
    response = client.post("/api/leads", json=payload)
    assert response.status_code == 422


# ---------------------------------------------------------------------------
# List Leads
# ---------------------------------------------------------------------------

def test_list_leads_empty():
    """GET /api/leads on empty store returns count 0."""
    response = client.get("/api/leads")
    assert response.status_code == 200
    data = response.json()
    assert data["count"] == 0
    assert data["leads"] == []


def test_list_leads_after_create():
    """GET /api/leads returns previously created leads."""
    client.post("/api/leads", json={
        "name": "List Test",
        "email": "list@test.com",
        "message": "Should appear in list",
    })
    response = client.get("/api/leads")
    assert response.status_code == 200
    data = response.json()
    assert data["count"] == 1
    assert data["leads"][0]["name"] == "List Test"
