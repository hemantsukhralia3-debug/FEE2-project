import { useState } from 'react';
import Icon from '../../../shared/components/Icon';
import { LogoMark } from '../../../shared/components/Brand';
import MarkdownRenderer from './MarkdownRenderer';
import ThinkingIndicator from './ThinkingIndicator';

export default function Message({ message, onRegenerate, isLast, isBusy }) {
  const [copied, setCopied] = useState(false);

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      // Clipboard access may be unavailable outside a secure browser context.
    }
  };

  return (
    <article className={`message ${message.role}`}>
      {message.role === 'assistant' && <div className="assistant-mark"><LogoMark small /></div>}
      <div className="message-body">
        {message.role === 'user'
          ? <p className="user-text">{message.content}</p>
          : (
            <div className="markdown">
              {message.content
                ? <MarkdownRenderer content={message.content} />
                : isBusy ? <ThinkingIndicator /> : null}
            </div>
          )}
        {message.role === 'assistant' && message.content && !isBusy && (
          <div className="message-actions">
            <button type="button" onClick={copyMessage}>
              <Icon name={copied ? 'check' : 'copy'} size={14} />{copied ? 'Copied' : 'Copy'}
            </button>
            {isLast && (
              <button type="button" onClick={onRegenerate}>
                <Icon name="refresh" size={14} />Regenerate
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
