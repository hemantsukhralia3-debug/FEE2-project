// Talks to the FastAPI backend and reads the reply piece by piece.
// Locally it uses your own computer; on Vercel set VITE_API_URL to the deployed backend.
const BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

export async function streamChat({ prompt, skill, history, onChunk }) {
  let response;
  try {
    response = await fetch(`${BASE_URL}/api/stream`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, skill, history }),
    });
  } catch {
    throw new Error(`Cannot reach the backend at ${BASE_URL}. Start the FastAPI server, then retry.`);
  }
  if (!response.ok || !response.body) throw new Error(`The backend answered with an error (${response.status}).`);

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let text = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    text += decoder.decode(value, { stream: true });
    onChunk(text); // give the partial answer to React so it shows live
  }

  // The backend reports problems INSIDE the text, as "[AI Error: ...]" at the very end.
  const problem = text.match(/\[(?:AI|Stream) Error: ([\s\S]*)\]\s*$/);
  if (problem) throw new Error(`The AI service reported an error: ${problem[1]}`);

  return text;
}
