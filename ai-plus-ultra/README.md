# DEKU.ai

DEKU.ai is a React 18 + Vite frontend with a FastAPI/Gemini backend. The frontend includes a public landing page (`/`), chat workspace (`/app`) and project documentation (`/docs`).

## Run locally

Requirements: Node.js 18+ and npm. Start the FastAPI backend separately; its default URL is `http://127.0.0.1:8000`.

```bash
cd frontend/ai-plus-ultra
npm install
cp .env.example .env
npm run dev
```

On Windows PowerShell, use `Copy-Item .env.example .env` instead of `cp`.

The backend URL can be changed through `VITE_API_URL` in `.env` (base URL only, without `/api/stream`).

## Build

```bash
npm run build
npm run preview
```

The output is written to `dist/`. Configure the production host to serve `index.html` for unknown paths so `/app` and `/docs` deep links work. A Netlify-compatible `public/_redirects` fallback is included.

## Frontend architecture

The frontend is split by responsibility rather than being implemented in one large component:

- `app/` — route selection.
- `pages/` — landing, documentation and chat page composition.
- `features/chat/components/` — presentational chat UI components.
- `features/chat/hooks/` — chat workspace state and behavior.
- `features/chat/constants/` and `utils/` — personas and chat domain helpers.
- `services/api/` — FastAPI HTTP and streaming integration.
- `shared/` — reusable brand/icon components and browser utilities.
- `styles/` — global page and chat styles.

See [ARCHITECTURE.md](./ARCHITECTURE.md) for the complete source tree and responsibility boundaries.

## Backend contract

- `GET /` — service identity.
- `GET /health` — API availability indicator.
- `POST /api/stream` — JSON `{ "prompt": "...", "skill": "general", "history": [] }`; plain-text streaming response.
- `skill` values: `general`, `creative_writer`, `coding_assistant`.

Chat history and editable memory are stored in this browser's localStorage. The backend has no login, user accounts or server-side chat storage.
