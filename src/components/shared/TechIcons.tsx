import type { TechIconId } from '../../types/portfolio';

interface TechBadgeMeta {
  bg: string;
  fg: string;
}

const BADGE_META: Record<TechIconId, TechBadgeMeta> = {
  react: { bg: '#E0F2FE', fg: '#0284C7' },
  javascript: { bg: '#FEF3C7', fg: '#B45309' },
  html: { bg: '#FFEDD5', fg: '#C2410C' },
  css: { bg: '#DBEAFE', fg: '#1D4ED8' },
  flutter: { bg: '#E0F2FE', fg: '#0369A1' },
  dart: { bg: '#DBEAFE', fg: '#1E40AF' },
  python: { bg: '#E0E7FF', fg: '#3730A3' },
  fastapi: { bg: '#CCFBF1', fg: '#0F766E' },
  flask: { bg: '#F3E8FF', fg: '#581C87' },
  nodejs: { bg: '#DCFCE7', fg: '#15803D' },
  postgresql: { bg: '#DBEAFE', fg: '#1E3A8A' },
  mysql: { bg: '#E0F2FE', fg: '#0369A1' },
  firebase: { bg: '#FEF3C7', fg: '#D97706' },
  git: { bg: '#FEE2E2', fg: '#B91C1C' },
  docker: { bg: '#E0F2FE', fg: '#0284C7' },
  postman: { bg: '#FFEDD5', fg: '#EA580C' },
  figma: { bg: '#FCE7F3', fg: '#BE185D' },
  blender: { bg: '#FFEDD5', fg: '#C2410C' },
};

export function TechGlyph({ id }: { id: TechIconId }) {
  const meta = BADGE_META[id];

  const renderGlyph = () => {
    switch (id) {
      case 'react':
        return (
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
            <ellipse cx="12" cy="12" rx="9" ry="3.8" />
            <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
          </svg>
        );
      case 'javascript':
        return (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <rect
              x="3.5"
              y="3.5"
              width="17"
              height="17"
              rx="3"
              fill="currentColor"
              fillOpacity="0.16"
              stroke="currentColor"
              strokeWidth="1.7"
            />
            <text
              x="12.5"
              y="16.2"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="800"
              fill="currentColor"
              fontFamily="system-ui, sans-serif"
            >
              JS
            </text>
          </svg>
        );
      case 'html':
        return (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <path
              d="M4.5 3.5h15l-1.4 14.5L12 20.5 5.9 18 4.5 3.5Z"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
              fill="currentColor"
              fillOpacity="0.12"
            />
            <path
              d="M15.8 7.6H8.7l.3 3.4h6.4l-.5 4.6-2.9.9-2.9-.9-.2-2"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );
      case 'css':
        return (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <path
              d="M4.5 3.5h15l-1.4 14.5L12 20.5 5.9 18 4.5 3.5Z"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
              fill="currentColor"
              fillOpacity="0.12"
            />
            <path
              d="M8.4 7.8h7.2l-.4 3.4H9.4m5.8 0-.4 4.2-2.8.9-2.8-.9-.2-1.8"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );
      case 'flutter':
        return (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
            <path d="M13.5 2L4 11.5l3 3L19.5 2h-6zm0 9L8.5 16l5 6h6l-5-6 5-5h-6z" />
          </svg>
        );
      case 'dart':
        return (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
            <path d="M5.5 6.5 14 3l6.5 6.5V19h-9.5L4.5 12.5 5.5 6.5zm2.5 2v6l4.5 4.5h5v-6.5L12.5 7.5H8z" />
          </svg>
        );
      case 'python':
        return (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
            <path d="M12 2.5c-4.3 0-4 1.9-4 1.9v2h4.1v.7H6.3S3.5 6.8 3.5 11.2c0 4.4 2.4 4.2 2.4 4.2h1.5v-2.1s-.1-2.4 2.4-2.4h4.1s2.3 0 2.3-2.2V4.9S16.5 2.5 12 2.5zm-2.3 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6zM12 21.5c4.3 0 4-1.9 4-1.9v-2h-4.1v-.7h5.8s2.8.3 2.8-4.1c0-4.4-2.4-4.2-2.4-4.2h-1.5v2.1s.1 2.4-2.4 2.4h-4.1s-2.3 0-2.3 2.2v3.8S7.5 21.5 12 21.5zm2.3-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z" />
          </svg>
        );
      case 'fastapi':
        return (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
            <circle
              cx="12"
              cy="12"
              r="8.8"
              stroke="currentColor"
              strokeWidth="1.7"
              fill="currentColor"
              fillOpacity="0.12"
            />
            <path
              d="M13 6.2 7.8 13h3.9l-.7 4.8L16.2 11h-3.9l.7-4.8Z"
              fill="currentColor"
            />
          </svg>
        );
      case 'flask':
        return (
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9.2 4h5.6M10.2 4v5.2L5.6 17.6A1.8 1.8 0 0 0 7.2 20h9.6a1.8 1.8 0 0 0 1.6-2.4L13.8 9.2V4" />
            <path d="M7.6 15.2h8.8" />
          </svg>
        );
      case 'nodejs':
        return (
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          >
            <polygon points="12 2.5 20 7 20 17 12 21.5 4 17 4 7 12 2.5" />
            <text
              x="12"
              y="15"
              textAnchor="middle"
              fontSize="7"
              fontWeight="800"
              fill="currentColor"
              stroke="none"
            >
              JS
            </text>
          </svg>
        );
      case 'postgresql':
        return (
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M16.5 6.5c1.8.6 2.8 2.4 2.5 4.8-.3 2.5-1.5 5-3 6-.6.4-1.3.2-1.5-.4" />
            <path d="M7.5 6.5C5.7 7.1 4.7 8.9 5 11.3c.3 2.5 1.5 5 3 6" />
            <path d="M8.5 7.2C9.6 5.8 11 5.2 12 5.2s2.4.6 3.5 2c.7 1.3.9 3 .7 4.7-.2 1.6-.6 3.8-.5 5.4.1 1.2-.5 2-1.3 2-.9 0-1.4-.7-1.4-2.1v-2.4" />
            <circle cx="10.2" cy="10.2" r="0.8" fill="currentColor" stroke="none" />
            <circle cx="13.8" cy="10.2" r="0.8" fill="currentColor" stroke="none" />
          </svg>
        );
      case 'mysql':
        return (
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <ellipse cx="12" cy="6.5" rx="6.5" ry="2.6" />
            <path d="M5.5 6.5v10.5c0 1.4 2.9 2.6 6.5 2.6s6.5-1.2 6.5-2.6V6.5" />
            <path d="M5.5 11.8c0 1.4 2.9 2.6 6.5 2.6s6.5-1.2 6.5-2.6" />
          </svg>
        );
      case 'firebase':
        return (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
            <path d="M5.5 17.5 8 4.2c.1-.6.9-.7 1.2-.2l2.6 4.8 2.8-3.4c.4-.5 1.2-.3 1.3.3l2.6 11.8-6.5 3.6-6.5-3.6z" />
          </svg>
        );
      case 'git':
        return (
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <circle cx="7" cy="6.5" r="2" fill="currentColor" stroke="none" />
            <circle cx="7" cy="17.5" r="2" fill="currentColor" stroke="none" />
            <circle cx="17" cy="12" r="2" fill="currentColor" stroke="none" />
            <path d="M7 8.5v7M9 7.5l6.2 3.5" />
          </svg>
        );
      case 'docker':
        return (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
            <path d="M7 8h2.5v2.3H7V8zm3.2 0h2.5v2.3h-2.5V8zm3.2 0h2.5v2.3h-2.5V8zm-3.2-3h2.5v2.3h-2.5V5zM4 11.3h14.4c1 0 2-.5 2.6-1.3.5.7.4 1.8-.3 2.5-.8.8-2 1.2-2.8 1.2-.8 3.1-3.4 5.3-7.4 5.3-4 0-6.5-2.5-6.5-6.2v-1.5z" />
          </svg>
        );
      case 'postman':
        return (
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="8.2" fill="currentColor" fillOpacity="0.12" />
            <path d="m14.8 9.2-5.4 5.4M10.5 9.2h4.3v4.3" />
            <circle cx="9.4" cy="14.6" r="1.1" fill="currentColor" stroke="none" />
          </svg>
        );
      case 'figma':
        return (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
            <path d="M9 3h3v6H9a3 3 0 1 1 0-6zm3 0h3a3 3 0 1 1 0 6h-3V3zM9 9h3v6H9a3 3 0 1 1 0-6zm6 0a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM9 15h3v3a3 3 0 1 1-3-3z" />
          </svg>
        );
      case 'blender':
        return (
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          >
            <circle cx="13.5" cy="13.5" r="4.5" />
            <circle cx="13.5" cy="13.5" r="1.6" fill="currentColor" stroke="none" />
            <path d="M10.5 10 6 6.5M9.2 13H4.5M10.5 16.5 6.5 19" />
          </svg>
        );
    }
  };

  return (
    <span
      style={{ backgroundColor: meta.bg, color: meta.fg }}
      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full ring-1 ring-[var(--border-soft)]/80 shadow-2xs"
      aria-hidden="true"
    >
      {renderGlyph()}
    </span>
  );
}
