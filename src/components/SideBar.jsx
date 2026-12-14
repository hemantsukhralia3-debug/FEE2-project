import Logo from './Logo';

export default function SideBar({ user, chats, activeChatId, theme, onSelect, onNew, onDelete, onOpenDocs, onToggleTheme, onLogout }) {
  return (
    <aside className="sidebar">
      <Logo />
      <button className="btn-primary wide" onClick={onNew}>New chat</button>
      <button className="btn-ghost" onClick={onOpenDocs}>Documentation</button>

      <nav className="chat-list">
        {chats.map((chat) => (
          <div
            key={chat.id}
            className={chat.id === activeChatId ? 'chat-item active' : 'chat-item'}
            onClick={() => onSelect(chat.id)}
          >
            <span>{chat.title}</span>
            <button
              className="icon-btn"
              aria-label="Delete chat"
              onClick={(e) => {
                e.stopPropagation(); // don't also select the chat
                onDelete(chat.id);
              }}
            >
              ×
            </button>
          </div>
        ))}
      </nav>

      <div className="sidebar-foot">
        <div className="user">
          <span className="avatar">{user.username[0].toUpperCase()}</span>
          <span className="user-text">
            <strong>{user.username}</strong>
            <small>{user.email}</small>
          </span>
        </div>
        <div className="row">
          <button className="btn-ghost" onClick={onToggleTheme}>{theme === 'dark' ? 'Light' : 'Dark'}</button>
          <button className="btn-ghost" onClick={onLogout}>Log out</button>
        </div>
      </div>
    </aside>
  );
}
