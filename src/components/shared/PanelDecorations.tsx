export function SparkleStar({
  className = 'h-5 w-5 text-[var(--ink-primary)]',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 1.5C12.7 7.4 16.6 11.3 22.5 12C16.6 12.7 12.7 16.6 12 22.5C11.3 16.6 7.4 12.7 1.5 12C7.4 11.3 11.3 7.4 12 1.5Z" />
    </svg>
  );
}

export function HeroTopRightWave() {
  return (
    <svg
      viewBox="0 0 360 190"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute top-0 right-0 h-28 w-48 sm:h-48 sm:w-96"
    >
      <path
        d="M52 0C86 64 156 58 214 96C262 128 296 168 360 176V0H52Z"
        fill="#CBB5F2"
        fillOpacity="0.62"
      />
      <path
        d="M124 0C148 54 202 58 258 84C302 104 328 134 360 144V0H124Z"
        fill="#6D45C4"
        fillOpacity="0.82"
      />
      <path
        d="M78 0C112 72 184 54 248 94C294 122 324 154 360 162"
        stroke="#F6B9D6"
        strokeWidth="2"
        strokeOpacity="0.85"
      />
    </svg>
  );
}

export function HeroBottomLeftWave() {
  return (
    <svg
      viewBox="0 0 280 120"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 left-0 h-24 w-56 sm:h-28 sm:w-64"
    >
      <path
        d="M0 14C48 26 78 68 136 80C188 90 228 84 268 120H0V14Z"
        fill="#CDB8F2"
        fillOpacity="0.65"
      />
      <path
        d="M0 54C46 60 80 86 138 98C178 106 206 108 232 120H0V54Z"
        fill="#6D45C4"
        fillOpacity="0.84"
      />
      <path
        d="M10 38C56 44 92 84 156 90C194 94 226 98 254 120"
        stroke="#F5B5D4"
        strokeWidth="1.75"
        strokeOpacity="0.9"
      />
    </svg>
  );
}

export function PanelCornerWave({
  position = 'bottom-right',
}: {
  position?: 'bottom-right' | 'bottom-left';
}) {
  if (position === 'bottom-left') {
    return (
      <svg
        viewBox="0 0 200 72"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-14 w-44"
      >
        <path
          d="M0 18C38 22 72 42 120 48C152 52 178 58 198 72H0V18Z"
          fill="#D4C2F4"
          fillOpacity="0.58"
        />
        <path
          d="M0 44C38 46 72 58 124 62C148 64 166 66 178 72H0V44Z"
          fill="#6E46C4"
          fillOpacity="0.78"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 220 92"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute right-0 bottom-0 h-20 w-48"
    >
      <path
        d="M28 92C56 54 102 48 144 36C174 27 196 14 220 4V92H28Z"
        fill="#D6C4F5"
        fillOpacity="0.6"
      />
      <path
        d="M72 92C98 62 134 56 172 44C194 37 208 26 220 18V92H72Z"
        fill="#6D45C4"
        fillOpacity="0.82"
      />
      <path
        d="M46 92C78 52 126 52 170 36C192 28 206 18 220 10"
        stroke="#F6B9D6"
        strokeWidth="1.75"
        strokeOpacity="0.9"
      />
    </svg>
  );
}

export function HandDrawnSwoosh({
  className = 'h-4 w-40 text-[var(--accent)]',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 180 18"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4 13C48 4 114 2 174 9"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M28 16C72 10 124 9 162 13"
        stroke="#E89BC0"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SubtleHeartFlourish({
  className = 'h-6 w-6 text-[var(--accent-blush-deep)]',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M14 23C14 23 5 17 5 10.6C5 7.6 7.3 5.5 9.9 5.5C11.8 5.5 13.3 6.6 14 8.2C14.7 6.6 16.2 5.5 18.1 5.5C20.7 5.5 23 7.6 23 10.6C23 17 14 23 14 23Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
