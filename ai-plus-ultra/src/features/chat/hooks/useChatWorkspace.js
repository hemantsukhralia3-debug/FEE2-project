import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { checkHealth, streamChat } from '../../../services/api/chatApi';
import { readStorage, writeStorage } from '../../../shared/utils/storage';
import { createId } from '../../../shared/utils/ids';
import { DEFAULT_SKILL, SKILLS } from '../constants/skills';
import { buildRequestHistory, createFreshChat, groupChatsByDate } from '../utils/chat';

/** Owns chat state, persistence, API requests and workspace actions. */
export function useChatWorkspace() {
  const [theme, setTheme] = useState(() => readStorage('deku-theme', 'dark'));
  const [chats, setChats] = useState(() => {
    const saved = readStorage('deku-chats', null, 'apu-chats');
    return Array.isArray(saved) && saved.length ? saved : [createFreshChat()];
  });
  const [activeId, setActiveId] = useState(() => readStorage('deku-active', null, 'apu-active'));
  const [skill, setSkill] = useState(DEFAULT_SKILL);
  const [draft, setDraft] = useState('');
  const [memory, setMemory] = useState(() => readStorage('deku-memory', '', 'apu-memory'));
  const [memoryOpen, setMemoryOpen] = useState(false);
  const [health, setHealth] = useState('checking');
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState('');

  const abortRef = useRef(null);
  const textareaRef = useRef(null);

  const activeChat = chats.find((chat) => chat.id === activeId) || chats[0];
  const messages = activeChat?.messages || [];
  const isBusy = busyId !== null;
  const isActiveBusy = busyId === activeChat?.id;
  const filteredChats = useMemo(
    () => chats.filter((chat) => (chat.title || '').toLowerCase().includes(search.toLowerCase())),
    [chats, search],
  );
  const chatGroups = useMemo(() => groupChatsByDate(filteredChats), [filteredChats]);
  const activeSkill = SKILLS.find((item) => item.id === skill) || SKILLS[0];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    writeStorage('deku-theme', theme);
  }, [theme]);

  useEffect(() => writeStorage('deku-chats', chats), [chats]);

  useEffect(() => {
    if (activeChat) {
      if (activeId !== activeChat.id) setActiveId(activeChat.id);
      writeStorage('deku-active', activeChat.id);
    }
  }, [activeChat?.id, activeId]);

  useEffect(() => writeStorage('deku-memory', memory), [memory]);

  useEffect(() => {
    let alive = true;
    const pollHealth = async () => {
      const available = await checkHealth();
      if (alive) setHealth(available ? 'online' : 'offline');
    };

    pollHealth();
    const timer = window.setInterval(pollHealth, 30000);
    return () => {
      alive = false;
      window.clearInterval(timer);
      abortRef.current?.abort();
    };
  }, []);

  const updateChat = useCallback((chatId, updater) => {
    setChats((current) => current.map((chat) => (chat.id === chatId ? updater(chat) : chat)));
  }, []);

  const focusComposer = useCallback(() => {
    window.setTimeout(() => textareaRef.current?.focus(), 0);
  }, []);

  const newConversation = useCallback(() => {
    const chat = createFreshChat();
    setChats((current) => [chat, ...current]);
    setActiveId(chat.id);
    setError('');
    setSidebarOpen(false);
    setDraft('');
    focusComposer();
  }, [focusComposer]);

  const selectChat = useCallback((chatId) => {
    setActiveId(chatId);
    setError('');
    setSidebarOpen(false);
  }, []);

  const deleteChat = useCallback((chatId) => {
    if (busyId === chatId) abortRef.current?.abort();

    const remaining = chats.filter((chat) => chat.id !== chatId);
    if (!remaining.length) {
      const replacement = createFreshChat();
      setChats([replacement]);
      setActiveId(replacement.id);
      return;
    }

    setChats(remaining);
    if (activeId === chatId) setActiveId(remaining[0].id);
  }, [activeId, busyId, chats]);

  const run = useCallback(async (chatId, priorMessages, prompt, selectedSkill) => {
    if (!prompt.trim() || busyId) return;

    const question = { id: createId(), role: 'user', content: prompt.trim(), skill: selectedSkill };
    const answer = { id: createId(), role: 'assistant', content: '' };
    const controller = new AbortController();

    updateChat(chatId, (chat) => ({
      ...chat,
      title: chat.messages.length ? chat.title : prompt.trim().slice(0, 46),
      updatedAt: Date.now(),
      messages: [...priorMessages, question, answer],
    }));

    setBusyId(chatId);
    setError('');
    abortRef.current = controller;

    try {
      await streamChat({
        prompt: prompt.trim(),
        skill: selectedSkill,
        history: buildRequestHistory(priorMessages, memory),
        signal: controller.signal,
        onText: (content) => updateChat(chatId, (chat) => ({
          ...chat,
          messages: chat.messages.map((message) => (
            message.id === answer.id ? { ...message, content } : message
          )),
        })),
      });
    } catch (requestError) {
      if (requestError.name !== 'AbortError') {
        setError(requestError.message || 'Something went wrong. Please try again.');
      }
      updateChat(chatId, (chat) => ({
        ...chat,
        messages: chat.messages.filter((message) => message.id !== answer.id || message.content),
      }));
    } finally {
      setBusyId((current) => (current === chatId ? null : current));
      if (abortRef.current === controller) abortRef.current = null;
    }
  }, [busyId, memory, updateChat]);

  const send = useCallback(() => {
    const value = draft.trim();
    if (!value || isBusy || !activeChat) return;

    setDraft('');
    if (textareaRef.current) textareaRef.current.style.height = 'auto';
    run(activeChat.id, messages, value, skill);
  }, [activeChat, draft, isBusy, messages, run, skill]);

  const regenerate = useCallback(() => {
    if (isBusy || !activeChat) return;
    const lastUserIndex = messages.map((message) => message.role).lastIndexOf('user');
    if (lastUserIndex < 0) return;

    const lastUser = messages[lastUserIndex];
    run(activeChat.id, messages.slice(0, lastUserIndex), lastUser.content, lastUser.skill || skill);
  }, [activeChat, isBusy, messages, run, skill]);

  const handleDraftChange = useCallback((event) => {
    setDraft(event.target.value);
    event.target.style.height = 'auto';
    event.target.style.height = `${Math.min(event.target.scrollHeight, 176)}px`;
  }, []);

  const handleComposerKeyDown = useCallback((event) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      send();
    }
  }, [send]);

  const stopGeneration = useCallback(() => abortRef.current?.abort(), []);

  return {
    theme, setTheme,
    chats, activeChat, activeId, messages,
    skill, setSkill, activeSkill,
    draft, setDraft, memory, setMemory,
    memoryOpen, setMemoryOpen,
    health, isBusy, isActiveBusy, busyId,
    error, setError,
    sidebarOpen, setSidebarOpen,
    search, setSearch, chatGroups,
    textareaRef,
    newConversation, selectChat, deleteChat,
    send, regenerate, handleDraftChange, handleComposerKeyDown, stopGeneration,
  };
}
