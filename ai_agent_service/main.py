import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from api_routes import router

app = FastAPI(title="DEKU.ai API", version="1.0")

# Keep the local Vite origins usable by default. Add the deployed frontend origin
# to CORS_ORIGINS when hosting the API publicly (comma-separated list).
origins = [
    origin.strip()
    for origin in os.getenv(
        "CORS_ORIGINS",
        "http://localhost:5173,http://127.0.0.1:5173",
    ).split(",")
    if origin.strip()
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization"],
)

app.include_router(router, prefix="/api")


@app.get("/")
async def root():
    return {"status": "server is running", "app": "DEKU.ai"}


@app.get("/health")
async def health():
    return {"status": "healthy"}
