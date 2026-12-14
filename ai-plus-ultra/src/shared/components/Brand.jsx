export function LogoMark({ small = false }) {
  return (
    <span className={`logo-mark ${small ? 'logo-mark-small' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 40 40" fill="none">
        <path d="M8 6.5h12.2c8.1 0 13.3 5 13.3 13.5s-5.2 13.5-13.3 13.5H8V6.5Z" stroke="currentColor" strokeWidth="3.1" strokeLinejoin="round" />
        <path d="M8.5 13.2h9.2c4.1 0 6.8 2.4 6.8 6.8s-2.7 6.8-6.8 6.8H8.5" stroke="currentColor" strokeWidth="3.1" strokeLinecap="round" />
        <path d="m18 13.5 5.2 6.5-5.2 6.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export function Brand({ href = '/app', className = 'brand', onClick }) {
  return (
    <a className={className} href={href} onClick={onClick} aria-label="DEKU.ai">
      <LogoMark />
      <span className="brand-word">DEKU<span>.ai</span></span>
    </a>
  );
}
