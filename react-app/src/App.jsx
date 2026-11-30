import React, { useState, useEffect } from 'react';
import SideBar from './components/SideBar';
import ChatFeed from './components/ChatFeed';
import ChatBar from './components/ChatBar';
import './App.css';

export default function App() {
  const [chats, setChats] = useState(() => {
    try {
      const saved = localStorage.getItem('ai_chats_ultra');
      const parsed = saved ? JSON.parse(saved) : null;
      return Array.isArray(parsed) && parsed.length > 0 
        ? parsed 
        : [{ id: '1', title: 'New Conversation', messages: [] }];
    } catch (e) {
      return [{ id: '1', title: 'New Conversation', messages: [] }];
    }
  });

  const [activeChatId, setActiveChatId] = useState(() => chats[0]?.id || '1');
  const [selectedSkill, setSelectedSkill] = useState('general');
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('ai_theme') || 'dark';
    } catch (e) {
      return 'dark';
    }
  });
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    localStorage.setItem('ai_chats_ultra', JSON.stringify(chats));
  }, [chats]);

  useEffect(() => {
    localStorage.setItem('ai_theme', theme);
  }, [theme]);

  const activeChat = chats.find(c => c.id === activeChatId) || chats[0] || { id: '1', title: 'New Conversation', messages: [] };

  const createNewChat = () => {
    const newChat = {
      id: Date.now().toString(),
      title: 'New Conversation',
      messages: []
    };
    setChats([newChat, ...(Array.isArray(chats) ? chats : [])]);
    setActiveChatId(newChat.id);
  };

  const handleDeleteChat = (chatId) => {
    const safeChats = Array.isArray(chats) ? chats : [];
    const updatedChats = safeChats.filter(c => c.id !== chatId);
    
    if (updatedChats.length === 0) {
      const freshChat = { id: Date.now().toString(), title: 'New Conversation', messages: [] };
      setChats([freshChat]);
      setActiveChatId(freshChat.id);
    } else {
      setChats(updatedChats);
      if (activeChatId === chatId) {
        setActiveChatId(updatedChats[0].id);
      }
    }
  };

  const handleSendMessage = async (userText) => {
    if (isGenerating) return;

    const userMessage = { role: 'user', content: userText };
    const startTime = performance.now();
    const currentSkill = selectedSkill;
    
    const safeChats = Array.isArray(chats) ? chats : [];
    const updatedChats = safeChats.map(chat => {
      if (chat.id === activeChatId) {
        const isFirst = chat.messages.length === 0;
        return {
          ...chat,
          title: isFirst ? (userText.slice(0, 30) + (userText.length > 30 ? '...' : '')) : chat.title,
          messages: [...chat.messages, userMessage, { role: 'assistant', content: '', metadata: null }]
        };
      }
      return chat;
    });

    setChats(updatedChats);
    setIsGenerating(true);

    try {
      const response = await fetch('https://fee2-project.onrender.com/api/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userText, skill: currentSkill })
      });

      if (!response.ok) throw new Error(`Server error: ${response.status}`);

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let accumulatedResponse = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        accumulatedResponse += chunk;

        setChats(prevChats => 
          (Array.isArray(prevChats) ? prevChats : []).map(chat => {
            if (chat.id === activeChatId) {
              const msgs = [...chat.messages];
              msgs[msgs.length - 1] = { role: 'assistant', content: accumulatedResponse, metadata: null };
              return { ...chat, messages: msgs };
            }
            return chat;
          })
        );
      }

      const endTime = performance.now();
      const latencyMs = Math.round(endTime - startTime);
      const estimatedTokens = Math.max(1, Math.round(accumulatedResponse.length / 4));
      const latencySeconds = latencyMs / 1000;
      const tokensPerSec = latencySeconds > 0 ? (estimatedTokens / latencySeconds).toFixed(1) : '0.0';

      const finalMetadata = {
        latency: `${latencyMs}ms`,
        tokens: estimatedTokens,
        speed: `${tokensPerSec} tok/s`,
        skill: currentSkill
      };

      setChats(prevChats => 
        (Array.isArray(prevChats) ? prevChats : []).map(chat => {
          if (chat.id === activeChatId) {
            const msgs = [...chat.messages];
            msgs[msgs.length - 1] = { role: 'assistant', content: accumulatedResponse, metadata: finalMetadata };
            return { ...chat, messages: msgs };
          }
          return chat;
        })
      );

    } catch (error) {
      const errorMsg = `\n[Backend connection notice: Make sure FastAPI is running at https://fee2-project.onrender.com/]\n`;
      setChats(prevChats => 
        (Array.isArray(prevChats) ? prevChats : []).map(chat => {
          if (chat.id === activeChatId) {
            const msgs = [...chat.messages];
            msgs[msgs.length - 1] = { role: 'assistant', content: errorMsg, metadata: null };
            return { ...chat, messages: msgs };
          }
          return chat;
        })
      );
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className={`app-container ${theme}`}>
      <SideBar
        chats={chats}
        activeChatId={activeChatId}
        onSelectChat={setActiveChatId}
        onCreateChat={createNewChat}
        onDeleteChat={handleDeleteChat}
        selectedSkill={selectedSkill}
        onSkillChange={setSelectedSkill}
        theme={theme}
        onThemeChange={setTheme}
      />

      <main className="main-content">
        <ChatFeed 
          messages={activeChat.messages} 
          isGenerating={isGenerating} 
          theme={theme} 
        />

        <ChatBar 
          onSendMessage={handleSendMessage} 
          isGenerating={isGenerating} 
          theme={theme} 
        />
      </main>
    </div>
  );
}