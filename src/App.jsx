import { useEffect, useState } from 'react';
import Landing from './components/Landing';
import AuthModal from './components/AuthModal';
import SideBar from './components/SideBar';
import ChatFeed from './components/ChatFeed';
import ChatBar from './components/ChatBar';
import { streamChat } from './utils/streamClient';
import { createChat, getSession, loadChats, loadTheme, logOut, saveChats, saveTheme } from './utils/storage';

export default function App() {
  // ---- state ----
  const [user, setUser] = useState(getSession);                       // null when logged out
  const [chats, setChats] = useState(() => (user ? loadChats(user.id) : []));
  const [activeId, setActiveId] = useState(() => (user ? loadChats(user.id)[0].id : ''));
  const [skill, setSkill] = useState('general');                      // which persona
  const [theme, setTheme] = useState(loadTheme);
  const [showAuth, setShowAuth] = useState(false);
  const [view, setView] = useState('chat');                          // 'chat' or 'docs' (home page)
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');
  const [failedPrompt, setFailedPrompt] = useState('');

  // ---- side effects ----
  useEffect(() => {
    document.documentElement.dataset.theme = theme; // CSS reads this to switch colours
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    if (user) saveChats(user.id, chats); // save to THIS user's own key
  }, [user, chats]);

  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

  // ---- auth ----
  const handleAuth = (loggedInUser) => {
    const userChats = loadChats(loggedInUser.id);
    setUser(loggedInUser);
    setChats(userChats);
    setActiveId(userChats[0].id);
    setShowAuth(false);
    setView('chat');
  };

  const handleLogout = () => {
    logOut();
    setUser(null);
    setChats([]);
    setError('');
    setView('chat');
  };

  // ---- docs page: shown when logged out, or when a logged-in user opens it from the sidebar ----
  if (!user || view === 'docs') {
    return (
      <>
        <Landing
          user={user}
          theme={theme}
          onToggleTheme={toggleTheme}
          onLogin={() => setShowAuth(true)}
          onOpenChat={() => setView('chat')}
        />
        {!user && showAuth && <AuthModal onClose={() => setShowAuth(false)} onSuccess={handleAuth} />}
      </>
    );
  }

  // ---- chats ----
  const activeChat = chats.find((c) => c.id === activeId) || chats[0];

  const updateChat = (id, change) => setChats((all) => all.map((c) => (c.id === id ? change(c) : c)));

  const newChat = () => {
    const chat = createChat();
    setChats([chat, ...chats]);
    setActiveId(chat.id);
    setError('');
  };

  const deleteChat = (id) => {
    const rest = chats.filter((c) => c.id !== id);
    const next = rest.length > 0 ? rest : [createChat()];
    setChats(next);
    if (id === activeId) setActiveId(next[0].id);
  };

  // ---- sending a message ----
  const sendMessage = async (text) => {
    const chatId = activeChat.id;
    const stamp = Date.now();
    const userMsg = { id: `u${stamp}`, role: 'user', content: text };
    const replyMsg = { id: `a${stamp}`, role: 'assistant', content: '' };

    // 1. add the user message and an empty reply
    updateChat(chatId, (c) => ({
      ...c,
      title: c.messages.length === 0 ? text.slice(0, 32) : c.title,
      messages: [...c.messages, userMsg, replyMsg],
    }));

    // 2. helper that writes text into the empty reply
    const setReplyText = (content) =>
      updateChat(chatId, (c) => ({
        ...c,
        messages: c.messages.map((m) => (m.id === replyMsg.id ? { ...m, content } : m)),
      }));

    setIsGenerating(true);
    setError('');
    try {
      // 3. stream: every chunk calls setReplyText with the text so far
      await streamChat({ prompt: text, skill, onChunk: setReplyText });
    } catch {
      setReplyText('The assistant could not answer.');
      setError('Cannot reach the backend at http://127.0.0.1:8000. Start the FastAPI server, then retry.');
      setFailedPrompt(text);
    }
    setIsGenerating(false);
  };

  const retry = () => {
    if (failedPrompt && !isGenerating) sendMessage(failedPrompt);
  };

  // ---- logged in: show the chat app ----
  return (
    <div className="app">
      <SideBar
        user={user}
        chats={chats}
        activeChatId={activeChat.id}
        theme={theme}
        onSelect={(id) => { setActiveId(id); setError(''); }}
        onNew={newChat}
        onDelete={deleteChat}
        onOpenDocs={() => setView('docs')}
        onToggleTheme={toggleTheme}
        onLogout={handleLogout}
      />
      <main className="main">
        <ChatFeed
          chatId={activeChat.id}
          username={user.username}
          messages={activeChat.messages}
          isGenerating={isGenerating}
          error={error}
          onRetry={retry}
          onDismissError={() => setError('')}
        />
        <ChatBar skill={skill} onSkillChange={setSkill} onSend={sendMessage} isGenerating={isGenerating} />
      </main>
    </div>
  );
}
