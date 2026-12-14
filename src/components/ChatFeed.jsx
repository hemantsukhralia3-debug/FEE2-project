import { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as Highlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { CYCLES_PER_PAGE, getVisibleCycles } from '../utils/cycles';

function CodeBlock({ language, code }) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="code-block">
      <div className="code-head">
        <span>{language}</span>
        <button onClick={copy}>{copied ? 'Copied' : 'Copy'}</button>
      </div>
      <Highlighter language={language} style={vscDarkPlus} customStyle={{ margin: 0, background: 'transparent', fontSize: 14 }}>
        {code}
      </Highlighter>
    </div>
  );
}

// Tells ReactMarkdown how to draw code: fenced blocks get CodeBlock, inline code stays simple.
const markdownParts = {
  code({ className, children }) {
    const match = /language-(\w+)/.exec(className || '');
    if (!match) return <code className="inline-code">{children}</code>;
    return <CodeBlock language={match[1]} code={String(children).replace(/\n$/, '')} />;
  },
};

export default function ChatFeed({ chatId, username, messages, isGenerating, error, onRetry, onDismissError }) {
  const feedRef = useRef(null);
  const bottomRef = useRef(null);
  const oldHeight = useRef(null); // set only while older messages are being added
  const [visibleCount, setVisibleCount] = useState(CYCLES_PER_PAGE);

  const { visibleMessages, hasOlder } = getVisibleCycles(messages, visibleCount);

  // new chat selected -> go back to showing 5 cycles
  useEffect(() => setVisibleCount(CYCLES_PER_PAGE), [chatId]);

  const loadOlder = () => {
    if (!hasOlder || oldHeight.current !== null) return;
    oldHeight.current = feedRef.current.scrollHeight;
    setVisibleCount((n) => n + CYCLES_PER_PAGE);
  };

  // after older messages are added, keep the screen where it was
  useEffect(() => {
    if (oldHeight.current !== null) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight - oldHeight.current;
      oldHeight.current = null;
    } else {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [visibleMessages.length, messages[messages.length - 1]?.content]);

  const onScroll = () => {
    if (feedRef.current.scrollTop < 30) loadOlder();
  };

  return (
    <div className="feed" ref={feedRef} onScroll={onScroll}>
      <div className="feed-column">
        {error && (
          <div className="error-bar" role="alert">
            <span>{error}</span>
            <span className="row">
              <button className="btn-ghost" onClick={onRetry}>Retry</button>
              <button className="btn-ghost" onClick={onDismissError}>Dismiss</button>
            </span>
          </div>
        )}

        {messages.length === 0 && (
          <div className="empty">
            <h1>What are you working on, {username}?</h1>
            <p>Ask a question, get the weather, look something up on Wikipedia, or paste code to debug.</p>
          </div>
        )}

        {hasOlder && <button className="btn-ghost center" onClick={loadOlder}>Show earlier messages</button>}

        {visibleMessages.map((msg, i) => {
          const isLast = i === visibleMessages.length - 1;
          const waiting = msg.role === 'assistant' && msg.content === '' && isGenerating && isLast;
          return (
            <div key={msg.id} className={`msg ${msg.role}`}>
              {msg.role === 'user' && <p>{msg.content}</p>}
              {msg.role === 'assistant' && (waiting ? <span className="caret" /> : <ReactMarkdown components={markdownParts}>{msg.content}</ReactMarkdown>)}
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
