import Icon from '../../../shared/components/Icon';
import { Brand } from '../../../shared/components/Brand';

export default function ChatSidebar({
  isOpen,
  onClose,
  chats,
  activeChat,
  chatGroups,
  search,
  onSearchChange,
  onNewConversation,
  onSelectChat,
  onDeleteChat,
  memory,
  onOpenMemory,
  health,
  theme,
  onToggleTheme,
}) {
  return (
    <>
      {isOpen && <button className="mobile-scrim" aria-label="Close menu" onClick={onClose} />}
      <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-head">
          <Brand onClick={onClose} />
          <button className="icon-button mobile-close" type="button" onClick={onClose} aria-label="Close sidebar">
            <Icon name="close" />
          </button>
        </div>

        <button className="new-chat" type="button" onClick={onNewConversation}>
          <Icon name="plus" size={19} /><span>New conversation</span>
        </button>

        <div className="sidebar-section-head"><span>YOUR SPACE</span><span className="chat-count">{chats.length}</span></div>
        <label className="search-wrap">
          <Icon name="search" size={17} />
          <input
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search conversations"
            aria-label="Search conversations"
          />
        </label>

        <nav className="chat-list" aria-label="Conversation history">
          {chatGroups.map(([group, items]) => (
            <div className="chat-group" key={group}>
              <div className="chat-group-label">{group}</div>
              {items.map((chat) => (
                <div className={`chat-row ${chat.id === activeChat?.id ? 'selected' : ''}`} key={chat.id}>
                  <button className="chat-select" type="button" onClick={() => onSelectChat(chat.id)} title={chat.title}>
                    <Icon name="message" size={16} /><span>{chat.title}</span>
                  </button>
                  <button
                    className="delete-chat"
                    type="button"
                    onClick={() => onDeleteChat(chat.id)}
                    aria-label={`Delete ${chat.title}`}
                    title="Delete conversation"
                  >
                    <Icon name="trash" size={15} />
                  </button>
                </div>
              ))}
            </div>
          ))}
          {!chatGroups.length && <p className="no-chats">No conversations found.</p>}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-site-links">
            <a href="/">About DEKU <span>↗</span></a>
            <a href="/docs">Documentation <span>↗</span></a>
          </div>
          <button className="memory-card" type="button" onClick={onOpenMemory}>
            <span className="memory-icon"><Icon name="memory" size={18} /></span>
            <span className="memory-copy">
              <strong>Personal memory</strong>
              <small>{memory.trim() ? 'Your context is saved' : 'Add context for better answers'}</small>
            </span>
            <Icon name="edit" size={15} />
          </button>
          <div className="sidebar-footer-row">
            <span className={`health-dot ${health}`} />
            <span className="health-text">{health === 'online' ? 'API connected' : health === 'offline' ? 'API unavailable' : 'Checking API'}</span>
            <button
              className="theme-toggle"
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={17} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
