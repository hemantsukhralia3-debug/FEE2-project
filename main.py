from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from src.chatbot3_0.api_routes import router

app = FastAPI(title="Chatbot API", description="API for streaming chatbot responses", version="3.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://fee-2-project-5fs44sbw4-hemant-1c0a.vercel.app"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.middleware("http")
async def log_requests(request: Request, call_next):
    print(f"Incoming request: {request.method} {request.url.path}")
    response = await call_next(request)
    return response

app.include_router(router, prefix="/api", tags=["chatbot"])


@app.get("/")
async def read_root():
    return {"Status": "server is running"}

@app.get("/health")
async def health_check():
    return {"Status": "healthy"}

