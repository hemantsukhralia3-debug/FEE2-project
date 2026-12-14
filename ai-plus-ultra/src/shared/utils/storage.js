/** Safely read and write JSON values in browser storage. */
export function readStorage(key, fallback, legacyKey) {
  try {
    const stored = localStorage.getItem(key) ?? (legacyKey ? localStorage.getItem(legacyKey) : null);
    return stored == null ? fallback : JSON.parse(stored);
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be disabled or full; the app remains usable for this session.
  }
}
