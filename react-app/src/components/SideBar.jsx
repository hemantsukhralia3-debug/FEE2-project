import React, { useState, useRef, useEffect } from 'react';
import './SideBar.css';

const SKILL_OPTIONS = [
  { 
    id: 'general', 
    label: 'General Assistant', 
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="8" x2="12" y2="12"></line>
        <line x1="12" y1="16" x2="12.01" y2="16"></line>
      </svg>
    ) 
  },
  { 
    id: 'creative_writer', 
    label: 'Creative Writer', 
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19l7-7 3 3-7 7-3-3z"></path>
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path>
        <path d="M2 2l7.586 7.586"></path>
        <circle cx="11" cy="11" r="2"></circle>
      </svg>
    ) 
  },
  { 
    id: 'coding_assistant', 
    label: 'Coding Assistant', 
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6"></polyline>
        <polyline points="8 6 2 12 8 18"></polyline>
      </svg>
    ) 
  }
];

export default function SideBar({
  chats = [],
  activeChatId,
  onSelectChat,
  onCreateChat,
  onDeleteChat,
  selectedSkill,
  onSkillChange,
  theme,
  onThemeChange
}) {
  const [isSkillOpen, setIsSkillOpen] = useState(false);
  const [showAllChats, setShowAllChats] = useState(false);
  const skillDropdownRef = useRef(null);

  const activeSkillObj = SKILL_OPTIONS.find(s => s.id === selectedSkill) || SKILL_OPTIONS[0];

  useEffect(() => {
    function handleClickOutside(event) {
      if (skillDropdownRef.current && !skillDropdownRef.current.contains(event.target)) {
        setIsSkillOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const safeChats = Array.isArray(chats) ? chats : [];
  const visibleChats = showAllChats ? safeChats : safeChats.slice(0, 5);

  return (
    <aside className="sidebar">
      {/* Sleek Logo & Brand Header */}
      <div className="sidebar-header">
        <div className="brand-badge">
          <div className="brand-logo">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
            </svg>
          </div>
          <span className="brand-title">AI Plus Ultra</span>
        </div>
      </div>

      <div className="sidebar-controls">
        <button onClick={onCreateChat} className="new-chat-btn">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          New Chat
        </button>

        <div className="control-group" ref={skillDropdownRef}>
          <label className="sidebar-label">PERSONA / SKILL</label>
          <div className="custom-dropdown">
            <button 
              type="button"
              className={`dropdown-trigger ${isSkillOpen ? 'open' : ''}`}
              onClick={() => setIsSkillOpen(!isSkillOpen)}
            >
              <div className="trigger-left">
                {activeSkillObj.icon}
                <span>{activeSkillObj.label}</span>
              </div>
              <svg className={`dropdown-chevron ${isSkillOpen ? 'rotated' : ''}`} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </button>

            {isSkillOpen && (
              <div className="dropdown-menu">
                {SKILL_OPTIONS.map((opt) => (
                  <div
                    key={opt.id}
                    className={`dropdown-item ${selectedSkill === opt.id ? 'active' : ''}`}
                    onClick={() => {
                      onSkillChange(opt.id);
                      setIsSkillOpen(false);
                    }}
                  >
                    <div className="item-left">
                      {opt.icon}
                      <span>{opt.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="control-group">
          <label className="sidebar-label">THEME</label>
          <div className="theme-segmented-control">
            <button 
              className={`segmented-btn ${theme === 'dark' ? 'active' : ''}`}
              onClick={() => onThemeChange('dark')}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
              Dark
            </button>
            <button 
              className={`segmented-btn ${theme === 'light' ? 'active' : ''}`}
              onClick={() => onThemeChange('light')}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
              Light
            </button>
          </div>
        </div>
      </div>

      <div className="sidebar-chats">
        <label className="sidebar-label">RECENT CHATS</label>
        <div className="chats-list">
          {visibleChats.map((chat) => (
            <div
              key={chat.id}
              className={`chat-item ${chat.id === activeChatId ? 'active' : ''}`}
              onClick={() => onSelectChat(chat.id)}
            >
              <span className="chat-item-title">{chat.title || 'Untitled Chat'}</span>
              <button
                className="delete-chat-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteChat(chat.id);
                }}
                title="Delete Chat"
              >
                ✕
              </button>
            </div>
          ))}

          {safeChats.length > 5 && (
            <button 
              className="toggle-more-chats"
              onClick={() => setShowAllChats(!showAllChats)}
            >
              {showAllChats ? 'Show Less' : `... (+${safeChats.length - 5} more chats)`}
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}