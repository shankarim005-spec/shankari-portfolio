import React from 'react';

export function PythonIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#3776AB"
        d="M11.9 2C8.9 2 9.1 3.3 9.1 3.3v1.4h2.9v.5H6.5S4 4.9 4 8.2c0 3.3 2.2 3.2 2.2 3.2h1.3V9.9s-.1-2.2 2.2-2.2h3.7s2.1 0 2.1-2V3.8S15.9 2 11.9 2zm-1.4 1.3a.6.6 0 1 1 0 1.2.6.6 0 0 1 0-1.2z"
      />
      <path
        fill="#FFD43B"
        d="M12.1 22c3 0 2.8-1.3 2.8-1.3v-1.4H12v-.5h5.5s2.5.3 2.5-3c0-3.3-2.2-3.2-2.2-3.2h-1.3v1.5s.1 2.2-2.2 2.2h-3.7s-2.1 0-2.1 2v1.9S8.1 22 12.1 22zm1.4-1.3a.6.6 0 1 1 0-1.2.6.6 0 0 1 0 1.2z"
      />
    </svg>
  );
}

export function HtmlIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#E34F26" d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3z" />
      <path fill="#EF652A" d="M12 3.5v16.9l6-1.5L19.4 3.5H12z" />
      <path
        fill="#FFF"
        d="M12 10.2H8.9l-.2-2.3H12V5.7H6.2l.6 6.7H12v-2.2zm0 5.9l-2.5-.7-.2-1.8H7l.3 3.6 4.7 1.3v-2.4z"
      />
      <path
        fill="#EBEBEB"
        d="M12 10.2v2.2h2.8l-.3 3L12 16.1v2.4l4.7-1.3.6-7H12zm0-4.5v2.2h5.5l.2-2.2H12z"
      />
    </svg>
  );
}

export function CssIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#1572B6" d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3z" />
      <path fill="#33A9DC" d="M12 3.5v16.9l6-1.5L19.4 3.5H12z" />
      <path
        fill="#FFF"
        d="M12 5.7H6.4l.2 2.2H12V5.7zm0 4.5H6.8l.2 2.2H12v-2.2zm0 5.9l-2.5-.7-.2-1.8H7l.3 3.6 4.7 1.3v-2.4z"
      />
      <path
        fill="#EBEBEB"
        d="M12 5.7v2.2h3.4l-.2 2.3H12v2.2h2.9l-.3 3-2.6.7v2.4l4.7-1.3.9-11.5H12z"
      />
    </svg>
  );
}

export function ReactIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="2.1" fill="#00E5FF" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#00E5FF" strokeWidth="1.4" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#00E5FF" strokeWidth="1.4" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#00E5FF" strokeWidth="1.4" transform="rotate(120 12 12)" />
    </svg>
  );
}

export function DjangoIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" fill="#0F4C36" />
      <text
        x="12"
        y="16.2"
        textAnchor="middle"
        fill="#E6FFF4"
        fontSize="12"
        fontWeight="800"
        fontFamily="Inter, system-ui, sans-serif"
      >
        dj
      </text>
    </svg>
  );
}

export function NodeIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path
        d="M12 2.2L20.5 7.1V16.9L12 21.8L3.5 16.9V7.1L12 2.2Z"
        stroke="#68C858"
        strokeWidth="1.8"
        fill="#142C13"
      />
      <text
        x="12"
        y="14.9"
        textAnchor="middle"
        fill="#9BF08A"
        fontSize="8.2"
        fontWeight="800"
        fontFamily="Inter, system-ui, sans-serif"
      >
        JS
      </text>
    </svg>
  );
}

export function SqlIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <ellipse cx="12" cy="6" rx="7.5" ry="3" fill="#0C4A6E" stroke="#38BDF8" strokeWidth="1.4" />
      <path d="M4.5 6v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" fill="#07314A" stroke="#38BDF8" strokeWidth="1.4" />
      <path d="M4.5 12v6c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-6" fill="#082A3F" stroke="#38BDF8" strokeWidth="1.4" />
      <text x="12" y="14.4" textAnchor="middle" fill="#E0F7FF" fontSize="5.4" fontWeight="800" fontFamily="Inter, sans-serif">
        SQL
      </text>
    </svg>
  );
}

export function MongoIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#47A248"
        d="M12.2 2s4.8 4.4 4.8 10.2c0 4.5-2.6 7-4.4 8.2V22h-.9v-1.6C9.8 19.2 7.2 16.7 7.2 12.2 7.2 6.4 12.2 2 12.2 2z"
      />
      <path fill="#7FE27E" d="M12.2 2v18.4c1.8-1.2 4.8-3.7 4.8-8.2C17 6.4 12.2 2 12.2 2z" />
    </svg>
  );
}

export function SupabaseIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#3ECF8E"
        d="M13.6 21.1c-.4.5-1.2.2-1.2-.4V13.4H4.9c-.8 0-1.2-.9-.7-1.5L13.1 2.9c.4-.5 1.2-.2 1.2.4v7.3h4.8c.8 0 1.2.9.7 1.5l-6.2 9z"
      />
    </svg>
  );
}

export function GithubIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.88-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.72 0 0 .84-.28 2.75 1.05A9.34 9.34 0 0 1 12 6.84c.85 0 1.71.12 2.51.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.24 10.24 0 0 0 22 12.23C22 6.58 17.52 2 12 2z" />
    </svg>
  );
}

export function FigmaIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d="M8.5 2.5H12V8.8H8.5A3.15 3.15 0 0 1 8.5 2.5Z" fill="#F24E1E" />
      <path d="M12 2.5H15.5A3.15 3.15 0 0 1 15.5 8.8H12V2.5Z" fill="#FF7262" />
      <path d="M8.5 8.8H12V15.1H8.5A3.15 3.15 0 0 1 8.5 8.8Z" fill="#A259FF" />
      <circle cx="15.15" cy="11.95" r="3.15" fill="#1ABCFE" />
      <path d="M8.5 15.1H12V18.3A3.15 3.15 0 1 1 8.5 15.1Z" fill="#0ACF83" />
    </svg>
  );
}

export function UiUxBadgeIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="4" fill="#1D1234" stroke="#B668FF" strokeWidth="1.2" />
      <text
        x="12"
        y="14.3"
        textAnchor="middle"
        fill="#E8D8FF"
        fontSize="6.4"
        fontWeight="800"
        fontFamily="Inter, system-ui, sans-serif"
      >
        UI/UX
      </text>
    </svg>
  );
}

export function ExcelIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="5" y="3" width="16" height="18" rx="2.5" fill="#1D6F42" />
      <path fill="#2FA364" d="M13 3h6a2 2 0 0 1 2 2v4h-8V3z" />
      <rect x="2.5" y="6.5" width="10.5" height="11" rx="2" fill="#107C41" stroke="#0C5D31" strokeWidth="0.6" />
      <text x="7.75" y="14.6" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="800" fontFamily="Inter, sans-serif">
        X
      </text>
    </svg>
  );
}

export function PandasIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="5" y="4" width="2.4" height="5" rx="0.6" fill="#E2E8F0" />
      <rect x="5" y="10.5" width="2.4" height="2" rx="0.5" fill="#FFD43B" />
      <rect x="5" y="14" width="2.4" height="6" rx="0.6" fill="#E2E8F0" />
      <rect x="10.6" y="7" width="2.4" height="13" rx="0.6" fill="#B668FF" />
      <rect x="16.2" y="4" width="2.4" height="6" rx="0.6" fill="#E2E8F0" />
      <rect x="16.2" y="11.5" width="2.4" height="2" rx="0.5" fill="#00E5FF" />
      <rect x="16.2" y="15" width="2.4" height="5" rx="0.6" fill="#E2E8F0" />
    </svg>
  );
}

export function MatplotlibIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d="M4 19V5M4 19H20" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M6.5 16L10.2 10.5L13.8 13.5L18.5 7" stroke="#00E5FF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="10.2" cy="10.5" r="1.4" fill="#B668FF" />
      <circle cx="13.8" cy="13.5" r="1.4" fill="#FFD43B" />
      <circle cx="18.5" cy="7" r="1.4" fill="#00E5FF" />
    </svg>
  );
}

export function AntigravityIcon({ className = 'w-9 h-9' }) {
  return (
    <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="ag-grad" x1="6" y1="30" x2="30" y2="6" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B668FF" />
          <stop offset="50%" stopColor="#6D4CFF" />
          <stop offset="100%" stopColor="#00E5FF" />
        </linearGradient>
      </defs>
      <path
        d="M18 5L30 27H23.2L18 16.5L12.8 27H6L18 5Z"
        fill="url(#ag-grad)"
      />
      <circle cx="18" cy="24.5" r="3" fill="#00E5FF" />
    </svg>
  );
}

export function LovableIcon({ className = 'w-9 h-9' }) {
  return (
    <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="lov-grad" x1="6" y1="6" x2="30" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D8B4FE" />
          <stop offset="48%" stopColor="#9C4DFF" />
          <stop offset="100%" stopColor="#3B0A6B" />
        </linearGradient>
      </defs>
      <circle cx="18" cy="18" r="13" fill="url(#lov-grad)" fillOpacity="0.92" />
      <path
        d="M18 24.4s-6.3-4.1-6.3-8.1a3.6 3.6 0 0 1 6.3-2.3 3.6 3.6 0 0 1 6.3 2.3c0 4-6.3 8.1-6.3 8.1z"
        fill="#FFFFFF"
        fillOpacity="0.92"
      />
    </svg>
  );
}

export function VsCodeIcon({ className = 'w-9 h-9' }) {
  return (
    <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
      <path d="M25.5 4L14 14.8L8.2 10.4L5.5 12L11.4 18L5.5 24L8.2 25.6L14 21.2L25.5 32L30.5 29.5V6.5L25.5 4Z" fill="#007ACC" />
      <path d="M25.5 4L14 14.8L25.5 21.2V4Z" fill="#1F9CF0" />
      <path d="M25.5 32L30.5 29.5V6.5L25.5 4V32Z" fill="#0098FF" />
    </svg>
  );
}

export function TailwindIcon({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path
        fill="#38BDF8"
        d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.5 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.85 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.15 9.5 12 7 12z"
      />
    </svg>
  );
}
