export function DoodleUnderline({ className = '' }) {
  return (
    <svg
      viewBox="0 0 260 18"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M3 12.5C58 4.5 178 3.2 257 9.5"
        stroke="#FF6B2B"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M12 15.5C82 9.5 192 8.5 246 13"
        stroke="#0D0D0D"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="6 5"
      />
    </svg>
  );
}

export function DoodleArrow({ className = '' }) {
  return (
    <svg
      viewBox="0 0 90 52"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M6 38C24 14 54 10 80 24"
        stroke="#0D0D0D"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray="4 4"
      />
      <path
        d="M71 14L83 25L68 29"
        stroke="#0D0D0D"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DoodleSpark({ className = '' }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M20 3L22.8 15.2L35 18L22.8 20.8L20 33L17.2 20.8L5 18L17.2 15.2L20 3Z"
        fill="#F5FF00"
        stroke="#0D0D0D"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DoodleSquiggle({ className = '' }) {
  return (
    <svg
      viewBox="0 0 120 14"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M2 8C10 2 18 2 26 8C34 14 42 14 50 8C58 2 66 2 74 8C82 14 90 14 98 8C106 2 114 2 118 7"
        stroke="#0D0D0D"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
