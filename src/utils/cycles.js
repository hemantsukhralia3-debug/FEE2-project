// A "cycle" = one user message + the assistant reply to it.
// We only show the newest 5 cycles and reveal 5 more each time the user scrolls up.
export const CYCLES_PER_PAGE = 5;

export function getVisibleCycles(messages, visibleCount) {
  const userIndexes = [];
  messages.forEach((m, i) => {
    if (m.role === 'user') userIndexes.push(i);
  });

  const firstShown = Math.max(0, userIndexes.length - visibleCount);
  const startAt = userIndexes.length > 0 ? userIndexes[firstShown] : 0;

  return {
    visibleMessages: messages.slice(startAt),
    hasOlder: firstShown > 0,
  };
}
