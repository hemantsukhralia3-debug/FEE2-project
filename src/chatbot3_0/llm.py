import os
import logging
from google import genai
from dotenv import load_dotenv
from google.genai import types
from .tools import get_weather, wiki_search

load_dotenv()

API_KEY = os.getenv("GEMINI_API_KEY")
MODEL_NAME = os.getenv("GEMINI_MODEL_NAME", "gemini-2.5-flash")

# Skills configuration for different AI personas
SKILLS_CONFIG = {
    "general": {
        "system_instruction": "You are a versatile, polite, and helpful general AI assistant. You have access to weather and wiki search tools to fetch live real-time data when requested.",
        "temperature": 0.7,
    },
    "creative_writer": {
        "system_instruction": "You are an imaginative creative writer and storyteller. Use rich metaphors, vivid imagery, and engaging narrative pacing.",
        "temperature": 1.0,
    },
    "coding_assistant": {
        "system_instruction": "You are an expert software engineering assistant. Provide clean, efficient code blocks, robust debugging tips, and concise technical logic.",
        "temperature": 0.2,
    }
}

# Initialize client safely
try:
    client = genai.Client(api_key=API_KEY) if API_KEY else genai.Client()
except Exception as e:
    logging.error(f"Failed to initialize Gemini client: {e}")
    client = None

class GeminiProvider:
    def __init__(self, model: str = None):
        self.model = model or MODEL_NAME or "gemini-2.5-flash"

    async def stream(self, prompt: str, skill: str = "general"):
        if not client:
            yield "Error: Gemini client is not initialized. Check your API key."
            return

        if not prompt or not prompt.strip():
            yield "Error: Prompt cannot be empty."
            return

        # Resolve skill configuration safely
        skill_config = SKILLS_CONFIG.get(skill, SKILLS_CONFIG["general"])

        try:
            # Configure Gemini content generation with system instructions, temperature, and tools
            config = types.GenerateContentConfig(
                system_instruction=skill_config["system_instruction"],
                temperature=skill_config["temperature"],
                tools=[get_weather, wiki_search]  # Automatically executed by the SDK when triggered by Gemini
            )

            # 1. Create an async chat session correctly using client.aio
            chat = client.aio.chats.create(
                model=self.model,
                config=config
            )

            # 2. Send message stream asynchronously (automatically handles tool execution loops)
            async for chunk in await chat.send_message_stream(prompt):
                if chunk.text:
                    yield chunk.text

        except Exception as e:
            yield f"\n[AI Error: {str(e)}]"