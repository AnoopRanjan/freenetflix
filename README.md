# Data + AI + FDE Learning Academy — Pure Web + Lightweight Python Edition

A **100% static-compatible HTML + CSS + JavaScript** web application with an optional **lightweight stateless Python FastAPI backend (`api/index.py`)** for **GitHub Pages**, **Vercel**, or local execution.

---

## Architecture Overview

| Layer | Files | Purpose |
| :--- | :--- | :--- |
| **Pure Static Web App** | `index.html`, `assets/css/styles.css`, `assets/js/academy_data.js`, `assets/js/netflix_player.js`, `assets/js/ml_studio_bot.js`, `assets/js/app.js` | Runs anywhere (GitHub Pages, Vercel CDN, local server) with `localStorage` persistence, Netflix-inspired official YouTube streaming, Chart.js, Mermaid.js, and client-side Proxy ML Studio RAG chatbot |
| **Lightweight Python API** | `api/index.py`, `requirements.txt` | Stateless FastAPI server (`python api/index.py`) providing `/api/health`, server-side `/api/youtube/search` proxy, and `robots.txt`-compliant `/api/resources/verify` |
| **Deployment Config** | `vercel.json` | Routes `/api/*` to `api/index.py`, serves `index.html` & `assets/*` statically, and enforces `Referrer-Policy: strict-origin-when-cross-origin` so embedded YouTube players work cleanly |

---

## 1. Deploy on GitHub Pages (Pure HTML/CSS/JS Only)

1. Push `index.html` and `assets/` to your GitHub repository.
2. Open **Repository Settings &rarr; Pages**.
3. Under **Build and deployment**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` / `/ (root)`
4. Save — your site runs immediately with zero backend required. All progress, quizzes, notes, bookmarks, and the Proxy ML Studio RAG bot run directly in the browser.

---

## 2. Deploy on Vercel (Static + Optional Lightweight Python API)

`vercel.json` is already configured in the repository root:

- **Framework Preset**: `Other`
- **Build Command**: *(leave empty)*
- **Output Directory**: `.` *(or leave default)*
- **Install Command**: `pip install -r requirements.txt` *(automatic when `api/index.py` is present)*
- **Environment Variables** (Project Settings &rarr; Environment Variables):
  - `YOUTUBE_API_KEY` *(optional)* — enables live YouTube Data API v3 discovery via `/api/youtube/search` without exposing your key in browser JavaScript.
- **Required Headers (included in `vercel.json`)**:
  - `Referrer-Policy: strict-origin-when-cross-origin` (prevents YouTube Error 153 embed blocking on Vercel domains).

---

## 3. Run Locally

```bash
pip install -r requirements.txt
python api/index.py
```

Open `http://127.0.0.1:8000` in your browser.

---

## 4. Run Tests

```bash
python -m pytest -v
```
