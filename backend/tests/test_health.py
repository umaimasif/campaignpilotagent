import pytest
from fastapi.testclient import TestClient

from app.db import mongo
from app.main import app


@pytest.fixture
def client():
    with TestClient(app) as c:
        yield c


def test_root(client):
    r = client.get("/")
    assert r.status_code == 200
    assert r.json()["name"] == "CampaignPilot AI"


def test_health(client):
    r = client.get("/health")
    assert r.status_code == 200
    assert r.json() == {"status": "ok"}


def test_database_health_ok_when_ping_succeeds(client, monkeypatch):
    # STUB test: proves the endpoint's logic, NOT a real MongoDB connection.
    async def fake_ping():
        return None

    monkeypatch.setattr(mongo, "ping", fake_ping)
    r = client.get("/health/database")
    assert r.status_code == 200
    assert r.json()["status"] == "ok"


def test_database_health_503_and_no_leak_when_ping_fails(client, monkeypatch):
    async def broken_ping():
        raise RuntimeError("secret-host:27017 password=hunter2")

    monkeypatch.setattr(mongo, "ping", broken_ping)
    r = client.get("/health/database")
    assert r.status_code == 503
    assert "hunter2" not in r.text and "secret-host" not in r.text


def test_cors_allows_configured_origin_only(client):
    ok = client.get("/health", headers={"Origin": "http://localhost:3000"})
    assert ok.headers.get("access-control-allow-origin") == "http://localhost:3000"
    bad = client.get("/health", headers={"Origin": "http://evil.example"})
    assert "access-control-allow-origin" not in bad.headers
