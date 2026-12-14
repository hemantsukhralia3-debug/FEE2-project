import { useChatWorkspace } from '../features/chat/hooks/useChatWorkspace';
import ChatComposer from '../features/chat/components/ChatComposer';
import ChatHeader from '../features/chat/components/ChatHeader';
import ChatSidebar from '../features/chat/components/ChatSidebar';
import MemoryDialog from '../features/chat/components/MemoryDialog';
import MessageList from '../features/chat/components/MessageList';
import WelcomeScreen from '../features/chat/components/WelcomeScreen';
import Icon from '../shared/components/Icon';

export default function ChatPage() {
  const workspace = useChatWorkspace();

  const chooseSuggestion = (suggestion) => {
    workspace.setSkill(suggestion.skill);
    workspace.setDraft(suggestion.prompt);
    workspace.textareaRef.current?.focus();
  };

  return (
    <div className="app-shell">
      <ChatSidebar
        isOpen={workspace.sidebarOpen}
        onClose={() => workspace.setSidebarOpen(false)}
        chats={workspace.chats}
        activeChat={workspace.activeChat}
        chatGroups={workspace.chatGroups}
        search={workspace.search}
        onSearchChange={workspace.setSearch}
        onNewConversation={workspace.newConversation}
        onSelectChat={workspace.selectChat}
        onDeleteChat={workspace.deleteChat}
        memory={workspace.memory}
        onOpenMemory={() => workspace.setMemoryOpen(true)}
        health={workspace.health}
        theme={workspace.theme}
        onToggleTheme={() => workspace.setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
      />

      <main className="main-panel" id="home">
        <ChatHeader
          activeChat={workspace.activeChat}
          health={workspace.health}
          isBusy={workspace.isBusy}
          isActiveBusy={workspace.isActiveBusy}
          onOpenSidebar={() => workspace.setSidebarOpen(true)}
          onStop={workspace.stopGeneration}
        />

        <section className="conversation" aria-live="polite">
          {workspace.messages.length === 0 ? (
            <WelcomeScreen onChooseSuggestion={chooseSuggestion} />
          ) : (
            <MessageList
              activeChat={workspace.activeChat}
              messages={workspace.messages}
              isActiveBusy={workspace.isActiveBusy}
              onRegenerate={workspace.regenerate}
            />
          )}
          {workspace.error && (
            <div className="error-notice" role="alert">
              <span>{workspace.error}</span>
              <button type="button" onClick={() => workspace.setError('')} aria-label="Dismiss error">
                <Icon name="close" size={16} />
              </button>
            </div>
          )}
        </section>

        <ChatComposer
          textareaRef={workspace.textareaRef}
          draft={workspace.draft}
          onDraftChange={workspace.handleDraftChange}
          onKeyDown={workspace.handleComposerKeyDown}
          onSend={workspace.send}
          onStop={workspace.stopGeneration}
          skill={workspace.skill}
          onSkillChange={workspace.setSkill}
          activeSkill={workspace.activeSkill}
          isBusy={workspace.isBusy}
          isActiveBusy={workspace.isActiveBusy}
        />
      </main>

      {workspace.memoryOpen && (
        <MemoryDialog
          memory={workspace.memory}
          onChange={workspace.setMemory}
          onClose={() => workspace.setMemoryOpen(false)}
        />
      )}
    </div>
  );
}
