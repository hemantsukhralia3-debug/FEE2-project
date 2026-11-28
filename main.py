from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from src.chatbot3_0.api_routes import router

app = FastAPI(title="Chatbot API", description="API for streaming chatbot responses", version="3.0")
app.include_router(router, prefix="/api", tags=["chatbot"])

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def read_root():
    return {"Status": "server is running"}

@app.get("/health")
async def health_check():
    return {"Status": "healthy"}

