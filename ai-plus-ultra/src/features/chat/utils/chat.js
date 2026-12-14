import { createId } from '../../../shared/utils/ids';

export function createFreshChat() {
  return {
    id: createId(),
    title: 'New conversation',
    messages: [],
    updatedAt: Date.now(),
  };
}

export function groupChatsByDate(chats) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const yesterday = today - 86400000;
  const groups = new Map();

  [...chats]
    .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
    .forEach((chat) => {
      const date = new Date(chat.updatedAt || Date.now());
      const day = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
      const label = day >= today ? 'Today' : day >= yesterday ? 'Yesterday' : 'Earlier';
      if (!groups.has(label)) groups.set(label, []);
      groups.get(label).push(chat);
    });

  return [...groups.entries()];
}

export function buildRequestHistory(messages, memory) {
  const history = messages
    .filter((message) => ['user', 'assistant'].includes(message.role) && message.content)
    .map(({ role, content }) => ({ role, content }))
    .slice(-20);

  if (memory.trim()) {
    history.unshift(
      { role: 'user', content: `User context to remember: ${memory.trim()}` },
      { role: 'assistant', content: 'I will use this context when relevant.' },
    );
  }

  return history;
}
