"""Tests for the pure HTML/CSS/JS SPA assets and lightweight Python FastAPI backend."""

import json
from pathlib import Path
import httpx
import pytest
from fastapi.testclient import TestClient

from api.index import app, classify_channel, parse_iso8601_duration


client = TestClient(app)


def test_static_spa_files_exist_and_serve():
    root = Path(__file__).resolve().parent.parent
    js_files = [
        root / "assets" / "js" / "academy_data.js",
        root / "assets" / "js" / "netflix_player.js",
        root / "assets" / "js" / "ml_studio_bot.js",
        root / "assets" / "js" / "app.js",
    ]
    assert (root / "index.html").exists()
    assert (root / "assets" / "css" / "styles.css").exists()
    for jf in js_files:
        assert jf.exists()
        txt = jf.read_text(encoding="utf-8")
        assert txt.lstrip().startswith("/*"), f"{jf.name} should start with JS block comment"

    vercel_cfg = json.loads((root / "vercel.json").read_text(encoding="utf-8"))
    header_keys = {h["key"]: h["value"] for h in vercel_cfg["headers"][0]["headers"]}
    assert header_keys["Referrer-Policy"] == "strict-origin-when-cross-origin"

    r_idx = client.get("/")
    assert r_idx.status_code == 200
    assert "strict-origin-when-cross-origin" in r_idx.text
    assert "Proxy ML Studio AI" in r_idx.text

    r_data = client.get("/assets/js/academy_data.js")
    assert r_data.status_code == 200
    parsed = json.loads(r_data.text.split("window.ACADEMY_DATA = ", 1)[1].rstrip().rstrip(";"))
    assert len(parsed["tracks"]) == 3
    assert len(parsed["modules"]) == 15
    assert len(parsed["videos"]) == 45
    assert len(parsed["roadmapDays"]) == 35
    assert len(parsed["certifications"]) == 18
    assert len(parsed["mlStudioKnowledge"]) == 10


def test_resource_verify_rejects_invalid_url():
    bad = client.post("/api/resources/verify", json={"url": "not-a-url"})
    assert bad.status_code == 400


def test_lightweight_python_api_health_and_youtube_fallback(monkeypatch):
    monkeypatch.delenv("YOUTUBE_API_KEY", raising=False)
    h = client.get("/api/health")
    assert h.status_code == 200
    assert h.json()["status"] == "ok"

    yt = client.get("/api/youtube/search?q=Microsoft+Fabric")
    assert yt.status_code == 200
    body = yt.json()
    assert body["mode"] == "fallback_links"
    assert len(body["search_links"]) >= 2


def test_channel_classifier_and_duration_parser():
    assert classify_channel("Microsoft Mechanics") == "official"
    assert classify_channel("Databricks") == "official"
    assert classify_channel("Independent Creator") == "community"
    assert parse_iso8601_duration("PT1H5M9S") == "1:05:09"
