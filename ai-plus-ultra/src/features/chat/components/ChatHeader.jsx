import Icon from '../../../shared/components/Icon';
import { LogoMark } from '../../../shared/components/Brand';

export default function ChatHeader({ activeChat, health, isBusy, isActiveBusy, onOpenSidebar, onStop }) {
  return (
    <header className="topbar">
      <button className="icon-button menu-button" type="button" onClick={onOpenSidebar} aria-label="Open sidebar">
        <Icon name="menu" />
      </button>
      <div className="topbar-context">
        <span className="topbar-kicker">DEKU WORKSPACE</span>
        <span className="topbar-title">{activeChat?.title || 'New conversation'}</span>
      </div>
      <div className="topbar-right">
        <a className="topbar-docs-link" href="/docs">Docs <span>↗</span></a>
        {isBusy && !isActiveBusy && (
          <button className="running-chip" type="button" onClick={onStop}>Response running <span>Stop</span></button>
        )}
        <span className={`connection-label ${health}`}><i />{health === 'online' ? 'Connected' : health === 'offline' ? 'Offline' : 'Connecting'}</span>
        <div className="topbar-avatar"><LogoMark small /></div>
      </div>
    </header>
  );
}
