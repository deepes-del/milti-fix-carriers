interface BrandMarkProps {
  inverted?: boolean;
  className?: string;
}

export function BrandMark({ inverted = false, className = '' }: BrandMarkProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="2"
          y="4"
          width="28"
          height="24"
          rx="5"
          fill={inverted ? '#0284C7' : '#0B1F3A'}
        />
        <path
          d="M8 22V10L16 17L24 10V22"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="22" y="4" width="8" height="8" rx="2.5" fill="#EA580C" />
      </svg>
      <span
        className={`font-[var(--font-display)] text-[17px] font-bold tracking-tight ${
          inverted ? 'text-white' : 'text-[#0B1F3A]'
        }`}
      >
        Multifix Carrier
      </span>
    </span>
  );
}
