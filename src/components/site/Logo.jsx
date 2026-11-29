import Link from 'next/link';

export function LogoMark() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="var(--primary)" />
      <path d="M10 9h5.5a7 7 0 0 1 0 14H10Z" fill="none" stroke="var(--on-primary)" strokeWidth="2.8" strokeLinejoin="round" />
      <circle cx="24.5" cy="24.5" r="3.5" fill="var(--accent)" />
    </svg>
  );
}

export default function Logo(props) {
  return (
    <Link className="logo" href="/" {...props}>
      <LogoMark />DomAI
    </Link>
  );
}

// The small round mark next to DomAI's chat replies.
export function AiMark() {
  return (
    <div className="ai-mark">
      <svg viewBox="0 0 32 32">
        <path d="M10 9h5.5a7 7 0 0 1 0 14H10Z" fill="none" stroke="var(--text)" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="25" cy="25" r="4" fill="var(--accent)" />
      </svg>
    </div>
  );
}
