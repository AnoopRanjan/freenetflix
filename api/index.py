"""Lightweight stateless Python FastAPI backend for local use and Vercel Serverless (/api/*).

Run locally:
    python api/index.py
"""

import os
from pathlib import Path
import re
from typing import Optional
from urllib.parse import quote_plus, urlparse
from urllib.robotparser import RobotFileParser

from fastapi import FastAPI, HTTPException, Query
from fastapi.responses import FileResponse, Response
from fastapi.staticfiles import StaticFiles
import httpx
from pydantic import BaseModel

ROOT_DIR = Path(__file__).resolve().parent.parent
ASSETS_DIR = ROOT_DIR / "assets"
USER_AGENT = "DataAIFDEAcademy/1.0 (+educational-resource-verifier)"

OFFICIAL_CHANNELS = {
    "microsoft azure",
    "microsoft developer",
    "microsoft reactor",
    "microsoft fabric",
    "microsoft mechanics",
    "microsoft",
    "databricks",
    "openai",
    "hugging face",
    "google cloud tech",
    "aws",
    "amazon web services",
    "snowflake",
    "github",
    "apache",
}


class VerifyRequest(BaseModel):
    url: str


def classify_channel(channel_name: str) -> str:
    """Classify channel as official vendor upload vs independent educator."""
    lowered = (channel_name or "").strip().lower()
    for official in OFFICIAL_CHANNELS:
        if official in lowered:
            return "official"
    return "community"


def parse_iso8601_duration(duration_str: str) -> str:
    """Convert YouTube ISO 8601 duration (PT1H24M5S) into HH:MM:SS or MM:SS."""
    if not duration_str:
        return "N/A"
    m = re.match(r"^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$", duration_str)
    if not m:
        return duration_str
    h, mins, secs = int(m.group(1) or 0), int(m.group(2) or 0), int(m.group(3) or 0)
    return f"{h}:{mins:02d}:{secs:02d}" if h > 0 else f"{mins}:{secs:02d}"


def build_youtube_search_links(query: str) -> list[dict]:
    """Return direct YouTube search links when API key is not configured."""
    q = (query or "Microsoft Fabric Azure AI Foundry").strip()
    return [
        {
            "label": f"YouTube Search: {q}",
            "url": f"https://www.youtube.com/results?search_query={quote_plus(q)}",
        },
        {
            "label": f"Official Microsoft Search: {q}",
            "url": f"https://www.youtube.com/results?search_query={quote_plus(q + ' Microsoft')}",
        },
    ]


app = FastAPI(title="Data + AI + FDE Lightweight API", version="2.0.0")


@app.get("/api/health")
def health():
    """Health check endpoint."""
    return {
        "status": "ok",
        "mode": "lightweight-stateless-python",
        "youtube_api_configured": bool(os.getenv("YOUTUBE_API_KEY", "").strip()),
    }


@app.get("/api/youtube/search")
async def youtube_search(
    q: str = Query(default="Microsoft Fabric DP-700"),
    result_type: str = Query(default="video"),
    max_results: int = Query(default=6, ge=1, le=20),
    page_token: Optional[str] = Query(default=None),
):
    """Server-side YouTube Data API v3 proxy keeping YOUTUBE_API_KEY off the client."""
    api_key = os.getenv("YOUTUBE_API_KEY", "").strip()
    if not api_key:
        return {
            "mode": "fallback_links",
            "message": "Set YOUTUBE_API_KEY in Vercel/server environment for live YouTube Data API v3 results.",
            "items": [],
            "search_links": build_youtube_search_links(q),
            "next_page_token": None,
        }

    params = {
        "part": "snippet",
        "q": q.strip(),
        "type": result_type if result_type in ("video", "playlist") else "video",
        "maxResults": max_results,
        "key": api_key,
    }
    if page_token:
        params["pageToken"] = page_token

    async with httpx.AsyncClient(timeout=10.0) as client:
        resp = await client.get("https://www.googleapis.com/youtube/v3/search", params=params)
        if resp.status_code != 200:
            raise HTTPException(status_code=resp.status_code, detail="YouTube Data API request failed")
        data = resp.json()

        raw_items = data.get("items", [])
        video_ids = [
            it["id"]["videoId"]
            for it in raw_items
            if it.get("id", {}).get("kind") == "youtube#video" and it["id"].get("videoId")
        ]
        details_map: dict[str, dict] = {}
        if video_ids:
            d_resp = await client.get(
                "https://www.googleapis.com/youtube/v3/videos",
                params={"part": "contentDetails,status", "id": ",".join(video_ids), "key": api_key},
            )
            if d_resp.status_code == 200:
                for v in d_resp.json().get("items", []):
                    details_map[v["id"]] = v

        results = []
        for it in raw_items:
            sn = it.get("snippet", {})
            id_obj = it.get("id", {})
            vid = id_obj.get("videoId")
            pid = id_obj.get("playlistId")
            is_pl = bool(pid and not vid)
            channel = sn.get("channelTitle", "YouTube")
            detail = details_map.get(vid, {}) if vid else {}
            thumbs = sn.get("thumbnails", {})
            thumb_url = (thumbs.get("high") or thumbs.get("medium") or thumbs.get("default") or {}).get("url", "")
            results.append(
                {
                    "title": sn.get("title", "Untitled"),
                    "channel_name": channel,
                    "channel_classification": classify_channel(channel),
                    "youtube_id": vid,
                    "playlist_id": pid,
                    "is_playlist": is_pl,
                    "duration": "Playlist" if is_pl else parse_iso8601_duration(detail.get("contentDetails", {}).get("duration", "")),
                    "published_date": (sn.get("publishedAt") or "")[:10],
                    "youtube_url": f"https://www.youtube.com/playlist?list={pid}" if is_pl else f"https://www.youtube.com/watch?v={vid}",
                    "thumbnail_url": thumb_url or (f"https://i.ytimg.com/vi/{vid}/hqdefault.jpg" if vid else ""),
                    "embeddable": detail.get("status", {}).get("embeddable", True),
                }
            )

        return {
            "mode": "youtube_api_v3",
            "message": f"Loaded {len(results)} live YouTube results.",
            "items": results,
            "search_links": build_youtube_search_links(q),
            "next_page_token": data.get("nextPageToken"),
        }


@app.post("/api/resources/verify")
async def verify_resource_url(payload: VerifyRequest):
    """Verify an official URL politely while respecting robots.txt."""
    url = (payload.url or "").strip()
    parsed = urlparse(url)
    if parsed.scheme not in ("http", "https") or not parsed.netloc:
        raise HTTPException(status_code=400, detail="Valid http/https URL required")

    robots_url = f"{parsed.scheme}://{parsed.netloc}/robots.txt"
    rp = RobotFileParser()
    async with httpx.AsyncClient(timeout=8.0, follow_redirects=True, headers={"User-Agent": USER_AGENT}) as client:
        try:
            r_resp = await client.get(robots_url)
            if r_resp.status_code == 200:
                rp.parse(r_resp.text.splitlines())
                if not rp.can_fetch(USER_AGENT, url):
                    return {"url": url, "verified": False, "http_status": None, "message": "Disallowed by robots.txt"}
            resp = await client.head(url)
            if resp.status_code in (403, 405):
                resp = await client.get(url)
            return {
                "url": url,
                "verified": 200 <= resp.status_code < 400,
                "http_status": resp.status_code,
                "message": f"HTTP {resp.status_code}",
            }
        except httpx.HTTPError as exc:
            return {"url": url, "verified": False, "http_status": None, "message": exc.__class__.__name__}


@app.get("/favicon.ico", include_in_schema=False)
def favicon():
    return Response(status_code=204)


# Serve pure HTML/CSS/JS SPA when run locally via `python api/index.py`
if ASSETS_DIR.exists():
    app.mount("/assets", StaticFiles(directory=str(ASSETS_DIR)), name="assets")


@app.get("/", include_in_schema=False)
def serve_spa_index():
    index_file = ROOT_DIR / "index.html"
    if not index_file.exists():
        raise HTTPException(status_code=404, detail="index.html not found")
    return FileResponse(str(index_file))


if __name__ == "__main__":
    import uvicorn

    host = os.getenv("HOST", "127.0.0.1")
    port = int(os.getenv("PORT", "8000"))
    print(f"Lightweight Academy App running at http://{host}:{port}")
    uvicorn.run(app, host=host, port=port, reload=False)
