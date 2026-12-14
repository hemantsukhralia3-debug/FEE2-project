import { useEffect, useRef } from 'react';
import Message from './Message';

export default function MessageList({ activeChat, messages, isActiveBusy, onRegenerate }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: isActiveBusy ? 'auto' : 'smooth',
      block: 'end',
    });
  }, [messages.length, messages[messages.length - 1]?.content, activeChat?.id, isActiveBusy]);

  return (
    <div className="messages">
      <div className="conversation-date">
        <span />
        {new Date(activeChat?.updatedAt || Date.now()).toLocaleDateString(undefined, {
          weekday: 'long', month: 'long', day: 'numeric',
        })}
        <span />
      </div>
      {messages.map((message, index) => (
        <Message
          key={message.id}
          message={message}
          isLast={index === messages.length - 1}
          isBusy={isActiveBusy && index === messages.length - 1}
          onRegenerate={onRegenerate}
        />
      ))}
      <div ref={bottomRef} />
    </div>
  );
}
