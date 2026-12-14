# The chat route. Receives { prompt, skill, history } from the frontend
# and streams the model's answer back as plain text.
from fastapi import APIRouter
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field

from llm import GeminiProvider


class Message(BaseModel):
    role: str       # "user" or "assistant"
    content: str


class ChatRequest(BaseModel):
    prompt: str
    skill: str = "general"        # general | creative_writer | coding_assistant
    history: list[Message] = Field(default_factory=list)  # earlier finished questions and answers


router = APIRouter()
provider = GeminiProvider()


@router.post("/stream")
async def stream_chat(request: ChatRequest):
    async def generate():
        try:
            async for piece in provider.stream(request.prompt, request.skill, request.history):
                yield piece
        except Exception as e:
            # The frontend looks for "[Stream Error: ...]" at the end of the text
            yield f"\n[Stream Error: {e}]"

    return StreamingResponse(generate(), media_type="text/plain")
