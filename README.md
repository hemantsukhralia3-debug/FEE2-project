# AI Plus Ultra

    npm install
    npm run dev          # open the printed localhost address

Backend (separate): run your FastAPI server on http://127.0.0.1:8000 with `POST /api/stream`
accepting `{ "prompt": str, "skill": str }` and returning a streamed plain-text body.
Skill values: `general`, `creative_writer`, `coding_assistant`.

FastAPI must allow the Vite dev server (CORS):

    from fastapi.middleware.cors import CORSMiddleware
    app.add_middleware(CORSMiddleware, allow_origins=["http://localhost:5173"],
                       allow_methods=["*"], allow_headers=["*"])
