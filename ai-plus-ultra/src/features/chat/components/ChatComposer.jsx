import { SKILLS } from '../constants/skills';
import Icon from '../../../shared/components/Icon';

export default function ChatComposer({
  textareaRef,
  draft,
  onDraftChange,
  onKeyDown,
  onSend,
  onStop,
  skill,
  onSkillChange,
  activeSkill,
  isBusy,
  isActiveBusy,
}) {
  return (
    <footer className="composer-area">
      <div className={`composer ${isActiveBusy ? 'composer-busy' : ''}`}>
        <textarea
          ref={textareaRef}
          value={draft}
          onChange={onDraftChange}
          onKeyDown={onKeyDown}
          placeholder={isBusy && !isActiveBusy ? 'Another response is still running…' : 'Message DEKU.ai…'}
          rows={1}
          aria-label="Message DEKU.ai"
          disabled={isBusy}
        />
        <div className="composer-bottom">
          <div className="composer-tools">
            <label className="skill-select">
              <span className="skill-select-icon">
                <Icon name={skill === 'coding_assistant' ? 'code' : skill === 'creative_writer' ? 'pen' : 'spark'} size={15} />
              </span>
              <select value={skill} onChange={(event) => onSkillChange(event.target.value)} aria-label="Assistant mode" disabled={isBusy}>
                {SKILLS.map((item) => <option value={item.id} key={item.id}>{item.label}</option>)}
              </select>
              <Icon name="chevron" size={14} className="select-chevron" />
            </label>
            <span className="input-hint">{activeSkill.description}</span>
          </div>
          {isActiveBusy ? (
            <button className="send-button stop-button" type="button" onClick={onStop}>
              <Icon name="stop" size={15} />Stop
            </button>
          ) : (
            <button className="send-button" type="button" onClick={onSend} disabled={!draft.trim() || isBusy}>
              <span>Send</span><Icon name="arrow" size={16} />
            </button>
          )}
        </div>
      </div>
      <p className="disclaimer">DEKU can make mistakes. Verify important information.</p>
    </footer>
  );
}
