interface LogoProps {
  className?: string;
  showWordmark?: boolean;
}

/**
 * Menezes Studio brand mark.
 * White "M" with an overlapping green gradient element forming the inner arrow.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label="Menezes Studio"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="mz-green" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#22C55E" />
          <stop offset="55%" stopColor="#166534" />
          <stop offset="100%" stopColor="#0B3D1F" />
        </linearGradient>
      </defs>

      {/* White M: left bar + left diagonal + right diagonal */}
      <path
        d="M12 88 V18 h13 l25 34 l25 -34 h13 V88 h-13 V44 L50 74 L25 44 V88 Z"
        fill="#FFFFFF"
      />
      {/* Green inner arrow element overlapping the right half */}
      <path
        d="M50 88 V60 l17 -23 l21 0 V88 h-14 V52 L57 68 V88 Z"
        fill="url(#mz-green)"
      />
    </svg>
  );
}

export function Logo({ className, showWordmark = true }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className ?? ""}`}>
      <LogoMark className="h-8 w-8" />
      {showWordmark && (
        <span className="flex items-baseline gap-2">
          <span className="font-display text-lg font-semibold tracking-tight text-white">
            MENEZES
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-brand-hover">
            STUDIO
          </span>
        </span>
      )}
    </span>
  );
}
