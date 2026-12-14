# Talks to Gemini. Picks the persona, gives the model its tools and its memory.
import os

from dotenv import load_dotenv
from google import genai
from google.genai import types

from tools import get_weather, wiki_search

load_dotenv()  # reads GEMINI_API_KEY from the .env file

MODEL_NAME = os.getenv("GEMINI_MODEL_NAME", "gemini-2.5-flash")

# One entry per persona. The frontend sends the key as "skill".
SKILLS = {
    "general": {
        "instruction": "You are a versatile, polite and helpful assistant. Use the weather and Wikipedia tools when the question needs live or factual data.",
        "temperature": 0.7,
    },
    "creative_writer": {
        "instruction": "You are an imaginative creative writer. Use vivid imagery, rich metaphors and engaging pacing.",
        "temperature": 1.0,
    },
    "coding_assistant": {
        "instruction": "You are an expert software engineer. Give clean code, clear debugging tips and concise technical explanations.",
        "temperature": 0.2,
    },
}

try:
    client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))
except Exception:
    client = None  # no valid key; stream() will report it


class GeminiProvider:
    async def stream(self, prompt, skill="general", history=None):
        # Problems are sent as "[AI Error: ...]" so the frontend can show its error bar.
        if client is None:
            yield "\n[AI Error: Gemini is not set up. Add GEMINI_API_KEY to the .env file.]"
            return
        if not prompt.strip():
            yield "\n[AI Error: The prompt is empty.]"
            return

        persona = SKILLS.get(skill, SKILLS["general"])

        # Earlier messages in Gemini's format ("assistant" is called "model" there)
        past = [
            types.Content(
                role="model" if m.role == "assistant" else "user",
                parts=[types.Part(text=m.content)],
            )
            for m in (history or [])
        ]

        try:
            config = types.GenerateContentConfig(
                system_instruction=persona["instruction"],
                temperature=persona["temperature"],
                tools=[get_weather, wiki_search],  # the SDK runs these automatically when Gemini asks
            )
            chat = client.aio.chats.create(model=MODEL_NAME, config=config, history=past)

            async for chunk in await chat.send_message_stream(prompt):
                if chunk.text:
                    yield chunk.text
        except Exception as e:
            yield f"\n[AI Error: {e}]"
