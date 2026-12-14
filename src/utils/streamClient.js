// Talks to the FastAPI backend and reads the reply piece by piece.
const API_URL = 'http://127.0.0.1:8000/api/stream';

export async function streamChat({ prompt, skill, onChunk }) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt, skill }),
  });
  if (!response.ok || !response.body) throw new Error('Backend error');

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let text = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    text += decoder.decode(value, { stream: true });
    onChunk(text); // give the partial answer to React so it shows live
  }
  return text;
}
