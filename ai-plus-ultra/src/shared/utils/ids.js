/** Generate stable IDs, with a fallback for older browser environments. */
export function createId() {
  return globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
