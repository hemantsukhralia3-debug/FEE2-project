import { useState } from 'react';

const MODES = [
  ['general', 'General'],
  ['creative_writer', 'Creative'],
  ['coding_assistant', 'Coding'],
];

export default function ChatBar({ skill, onSkillChange, onSend, isGenerating }) {
  const [text, setText] = useState('');

  const send = () => {
    if (!text.trim() || isGenerating) return;
    onSend(text.trim());
    setText('');
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault(); // Enter sends, Shift+Enter adds a new line
      send();
    }
  };

  return (
    <div className="composer-wrap">
      <div className="composer">
        <textarea
          rows={2}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Ask a question, or describe what you need…"
        />
        <div className="composer-row">
          <div className="row">
            {MODES.map(([id, label]) => (
              <button key={id} className={skill === id ? 'chip on' : 'chip'} onClick={() => onSkillChange(id)}>
                {label}
              </button>
            ))}
          </div>
          <button className="btn-primary" onClick={send} disabled={isGenerating || !text.trim()}>
            {isGenerating ? 'Writing…' : 'Send'}
          </button>
        </div>
      </div>
    </div>
  );
}
