# DEKU.ai — backend

FastAPI service for the DEKU.ai React frontend. The Gemini provider and existing tool integration are retained.

## Run locally

From this directory:

```bash
python -m venv .venv
# Windows PowerShell: .venv\\Scripts\\Activate.ps1
# macOS / Linux: source .venv/bin/activate
pip install -r requirements.txt
```

Create a local `.env` file from the example and add your own Gemini key:

```bash
# Windows: copy .env.example .env
# macOS / Linux: cp .env.example .env
```

Then run:

```bash
uvicorn main:app --reload --port 8000
```

Health check: `http://127.0.0.1:8000/health`

## Configuration

```env
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL_NAME=gemini-2.5-flash
CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
```

Set `CORS_ORIGINS` to a comma-separated list of exact frontend origins when deploying. Do not commit `.env` or share your real API key.

## API contract

- `GET /health` — health indicator.
- `POST /api/stream` — expects `{ "prompt": "...", "skill": "general", "history": [] }` and streams plain text.
- `skill` values: `general`, `creative_writer`, `coding_assistant`.

The supplied backend has no user authentication or server-side chat persistence. Browser-local conversations and memory are not account security features. Add authentication, rate limiting, and production secrets management before exposing a public deployment.

## Files

- `main.py` — FastAPI app and CORS configuration.
- `api_routes.py` — streaming route and request models.
- `llm.py` — Gemini provider, model configuration and personas.
- `tools.py` — weather and Wikipedia tools.
