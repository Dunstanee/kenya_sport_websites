/**
 * Flag of Kenya — black, red, and green with white fimbriation;
 * Maasai shield and crossed spears at the centre (stylised).
 */
export default function KenyaFlag({ className = '', title = 'Flag of Kenya' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 90 60"
      role="img"
      aria-label={title}
    >
      <title>{title}</title>
      <rect width="90" height="19" fill="#000000" />
      <rect y="19" width="90" height="2" fill="#FFFFFF" />
      <rect y="21" width="90" height="18" fill="#BB0000" />
      <rect y="39" width="90" height="2" fill="#FFFFFF" />
      <rect y="41" width="90" height="19" fill="#006600" />
      <g stroke="#1a1a1a" strokeLinecap="round" strokeWidth="1.4">
        <line x1="43" y1="10" x2="37" y2="52" />
        <line x1="47" y1="10" x2="53" y2="52" />
      </g>
      <ellipse cx="45" cy="30" rx="10.5" ry="14.5" fill="#000000" />
      <ellipse cx="45" cy="30" rx="9" ry="12.5" fill="#BB0000" />
      <ellipse cx="45" cy="28" rx="4" ry="5" fill="#FFFFFF" opacity="0.92" />
      <path
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1"
        d="M40.5 33h9M41 36.5h8"
        strokeLinecap="round"
      />
    </svg>
  )
}
