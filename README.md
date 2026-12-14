# DEKU.ai — full source project

A locally runnable AI chat workspace with a public product landing page, an in-app workspace, and a full developer/user guide.

## Pages

- `/` — product landing page describing DEKU.ai and its implemented features.
- `/app` — chat workspace.
- `/docs` — setup guide, feature reference, API documentation and troubleshooting.

All three pages are served by the same React/Vite single-page application. `public/_redirects` is included for static hosts that support Netlify-style SPA fallback rules. Configure the equivalent rewrite rule on other hosts if deep links such as `/docs` need to work after refresh.

## 1. Configure the backend

Open a terminal in `backend/ai_agent_service`. On Windows PowerShell, use the explicit virtual-environment Python path so the `uvicorn` executable does not need to be on `PATH`:

```powershell
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install --upgrade pip
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
Copy-Item .env.example .env
notepad .env
```

Set your own Gemini credential in `.env`:

```env
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL_NAME=gemini-2.5-flash
CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
```

Start FastAPI from the same directory:

```powershell
.\.venv\Scripts\python.exe -m uvicorn main:app --reload --port 8000
```

On macOS/Linux, create and activate `.venv`, install `requirements.txt`, copy `.env.example` to `.env`, then run `uvicorn main:app --reload --port 8000`. The health endpoint is `http://127.0.0.1:8000/health`.

## 2. Start the frontend

Open another terminal in `frontend/ai-plus-ultra`:

```bash
npm install
npm run dev
```

Open the Vite URL printed in the terminal (normally `http://localhost:5173`). The default API URL is `http://127.0.0.1:8000`. To change it, copy `.env.example` to `.env` and set the API base URL (do not append `/api/stream`):

```env
VITE_API_URL=http://127.0.0.1:8000
```

## 3. Production build

From `frontend/ai-plus-ultra`:

```bash
npm run build
npm run preview
```

For production hosting, configure SPA fallback/rewrite routing so `/`, `/app`, and `/docs` all serve `index.html`. Add the production frontend origin to backend `CORS_ORIGINS`.

## Frontend source organization

The frontend has been refactored into focused modules rather than one large React component. Route-level composition lives in `frontend/ai-plus-ultra/src/pages/`; chat presentation components live under `src/features/chat/components/`; chat state and request orchestration live in `src/features/chat/hooks/useChatWorkspace.js`; and backend communication is isolated in `src/services/api/chatApi.js`. Shared UI primitives and browser utilities live under `src/shared/`.

See [`frontend/ai-plus-ultra/ARCHITECTURE.md`](frontend/ai-plus-ultra/ARCHITECTURE.md) for the complete source tree and responsibility boundaries.

## Included features

- Public DEKU.ai landing page describing the actual app capabilities and limitations.
- Documentation page with setup instructions, PowerShell commands, personas, local storage behavior, API contract, privacy notes and troubleshooting.
- Responsive dark/light DEKU.ai chat workspace, DEKU mark and favicon.
- Searchable browser-local conversations, new/delete conversation controls and editable local memory.
- Three personas: General, Creative Writing and Coding.
- Streaming replies using the FastAPI contract (`POST /api/stream`).
- Markdown, tables, code blocks, copy/regenerate actions, stop generation and animated thinking state.
- Backend health indicator and configurable CORS origins.

## Current limitations

The backend has no authentication, user accounts or server-side conversation storage. Chat history and editable memory remain in this browser's localStorage; they are not encrypted cloud accounts or synchronized across devices. Prompts and conversation history are sent to the configured backend, which sends them to Gemini. Add authentication, authorization, rate limiting, HTTPS, secure secrets management and an appropriate data-retention policy before a public deployment.

The original backend `.env` and Python virtual environment are intentionally not included. Create your own `.env` from `.env.example` and use your own API key.
