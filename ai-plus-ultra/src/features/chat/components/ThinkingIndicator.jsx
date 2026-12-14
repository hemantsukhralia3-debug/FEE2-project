import { LogoMark } from '../../../shared/components/Brand';

export default function ThinkingIndicator() {
  return (
    <div className="thinking-state" role="status" aria-label="DEKU is thinking">
      <span className="thinking-orbit"><LogoMark small /></span>
      <span className="thinking-copy"><strong>DEKU is thinking</strong><small>Connecting the dots</small></span>
      <span className="thinking-bars"><i /><i /><i /><i /></span>
    </div>
  );
}
