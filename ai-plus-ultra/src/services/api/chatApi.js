// Matches the FastAPI service: POST /api/stream and GET /health.
export const API_URL = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');

export async function checkHealth() {
  try {
    const response = await fetch(`${API_URL}/health`, { signal: AbortSignal.timeout(5000) });
    return response.ok;
  } catch { return false; }
}

export async function streamChat({ prompt, skill, history = [], signal, onText }) {
  let response;
  try {
    response = await fetch(`${API_URL}/api/stream`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'text/plain' },
      body: JSON.stringify({ prompt, skill, history: history.map(({ role, content }) => ({ role, content })) }),
      signal,
    });
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new Error(`Cannot reach the API at ${API_URL}. Make sure the FastAPI server is running.`);
  }
  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    throw new Error(detail || `The API returned HTTP ${response.status}.`);
  }
  if (!response.body) throw new Error('The API response did not include a readable stream.');

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let fullText = '';
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      fullText += decoder.decode(value, { stream: true });
      const partialError = fullText.match(/\n?\[(?:AI|Stream) Error:\s*[\s\S]*?\]\s*$/);
      onText?.(partialError ? fullText.slice(0, partialError.index) : fullText);
    }
    fullText += decoder.decode();
  } finally {
    reader.releaseLock();
  }

  const errorMatch = fullText.match(/\n?\[(?:AI|Stream) Error:\s*([\s\S]*?)\]\s*$/);
  if (errorMatch) {
    onText?.(fullText.slice(0, errorMatch.index));
    throw new Error(errorMatch[1].trim());
  }
  onText?.(fullText);
  return fullText;
}
