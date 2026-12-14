import Icon from '../../../shared/components/Icon';

export default function MemoryDialog({ memory, onChange, onClose }) {
  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section className="memory-modal" role="dialog" aria-modal="true" aria-labelledby="memory-title">
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close">
          <Icon name="close" />
        </button>
        <div className="modal-mark"><Icon name="memory" size={22} /></div>
        <p className="eyebrow">MAKE IT YOURS</p>
        <h2 id="memory-title">A little context<br />goes a long way.</h2>
        <p>Save preferences or background you want DEKU to consider in future chats. This stays in this browser.</p>
        <textarea
          value={memory}
          onChange={(event) => onChange(event.target.value)}
          maxLength={1500}
          placeholder="For example: I’m learning Python. I prefer clear explanations with practical examples."
        />
        <div className="memory-character-count">{memory.length}/1500</div>
        <div className="modal-actions">
          <button className="quiet-button" type="button" onClick={onClose}>Done</button>
          <button className="primary-button" type="button" onClick={onClose}>Save memory <Icon name="check" size={15} /></button>
        </div>
      </section>
    </div>
  );
}
