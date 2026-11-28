import React, { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import './ChatFeed.css';

function CodeBlock({ language, value }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="code-block-wrapper">
      <div className="code-block-header">
        <span className="code-language">{language || 'code'}</span>
        <button onClick={handleCopy} className="copy-code-btn">
          {copied ? (
            <>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
              Copied!
            </>
          ) : (
            <>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
              Copy
            </>
          )}
        </button>
      </div>
      <SyntaxHighlighter
        language={language || 'text'}
        style={vscDarkPlus}
        customStyle={{
          margin: 0,
          padding: '16px',
          backgroundColor: '#141415',
          fontSize: '13.5px',
          lineHeight: '1.5',
        }}
      >
        {value}
      </SyntaxHighlighter>
    </div>
  );
}

export default function ChatFeed({ messages, isGenerating, theme, onSendPrompt }) {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isGenerating]);

  const safeMessages = Array.isArray(messages) ? messages : [];

  const PROMPT_SUGGESTIONS = [
    {
      title: "Check Live Weather",
      desc: "What's the current weather forecast in Tokyo right now?",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17.5 19.5a4.5 4.5 0 0 0 2.5-8.5a6 6 0 0 0-11.84-1.63A4.5 4.5 0 0 0 4.5 19.5h13z"></path>
        </svg>
      )
    },
    {
      title: "Search Knowledge Base",
      desc: "Who won the Nobel Prize in Physics in 2024?",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
      )
    },
    {
      title: "Write Clean Code",
      desc: "Architect a scalable FastAPI stream handler with Pydantic validation.",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6"></polyline>
          <polyline points="8 6 2 12 8 18"></polyline>
        </svg>
      )
    },
    {
      title: "Creative Storytelling",
      desc: "Craft a short cyberpunk atmospheric scene set in Neo-Kyoto.",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 19l7-7 3 3-7 7-3-3z"></path>
          <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path>
        </svg>
      )
    }
  ];

  return (
    <div className="chat-feed">
      <div className="chat-feed-inner">
        {safeMessages.length === 0 ? (
          <div className="gemini-landing">
            <h1 className="landing-title">
              Where shall we begin?
            </h1>
            <p className="landing-subtitle">
              Select a suggested topic or enter any prompt to leverage streaming reasoning and live function calling.
            </p>

            <div className="suggestion-grid">
              {PROMPT_SUGGESTIONS.map((item, idx) => (
                <div 
                  key={idx} 
                  className="suggestion-card"
                  onClick={() => onSendPrompt && onSendPrompt(item.desc)}
                >
                  <div className="card-header">
                    <span className="card-icon">{item.icon}</span>
                    <span className="card-title">{item.title}</span>
                  </div>
                  <p className="card-desc">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          safeMessages.map((msg, idx) => (
            <div key={idx} className={`message-row ${msg.role}`}>
              <div className="message-role">
                {msg.role === 'user' ? 'User' : 'Assistant'}
              </div>
              <div className="message-bubble">
                {msg.content === '' && isGenerating && idx === safeMessages.length - 1 ? (
                  <span className="thinking-indicator">
                    <span className="pulsing-dot">●</span>
                    <span>Thinking & streaming...</span>
                  </span>
                ) : msg.role === 'assistant' ? (
                  <>
                    <ReactMarkdown
                      components={{
                        code({ node, inline, className, children, ...props }) {
                          const match = /language-(\w+)/.exec(className || '');
                          const codeString = String(children).replace(/\n$/, '');

                          if (!inline || match) {
                            return <CodeBlock language={match ? match[1] : 'text'} value={codeString} />;
                          }
                          return <code className="inline-code" {...props}>{children}</code>;
                        }
                      }}
                    >
                      {msg.content}
                    </ReactMarkdown>

                    {msg.metadata && (
                      <div className="telemetry-badge-row">
                        <span className="telemetry-tag">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                          {msg.metadata.skill}
                        </span>
                        <span className="telemetry-tag">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                          {msg.metadata.latency}
                        </span>
                        <span className="telemetry-tag">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
                          {msg.metadata.speed}
                        </span>
                        <span className="telemetry-tag">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path></svg>
                          {msg.metadata.tokens} tokens
                        </span>
                      </div>
                    )}
                  </>
                ) : (
                  msg.content
                )}
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}