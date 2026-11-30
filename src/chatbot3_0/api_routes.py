from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from pydantic import BaseModel

class ChatRequest(BaseModel):
    prompt: str
    skill: str = "general"  # Default skill is "general"

router = APIRouter()

@router.post("/stream")
async def streaming(request: ChatRequest):
    from .llm import GeminiProvider
    print('we reached here')

    provider = GeminiProvider()

    async def response_generator():
        try:
            async for chunk in provider.stream(request.prompt, request.skill):
                yield chunk
        except Exception as e:
            # If an error happens mid-stream, yield it gracefully as text
            yield f"\n[Stream Error: {str(e)}]"

    return StreamingResponse(response_generator(), media_type="text/plain")

@router.get("/stream")
async def stream_get():
    return {"message": "Please use POST method to stream responses."}