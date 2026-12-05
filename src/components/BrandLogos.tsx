import React from 'react';

interface LogoProps {
  className?: string;
}

export const CLogo: React.FC<LogoProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <path
      d="M16 2L28.124 9V23L16 30L3.876 23V9L16 2Z"
      fill="#00599C"
    />
    <path
      d="M16 2L28.124 9V23L16 30V2Z"
      fill="#004482"
      fillOpacity="0.45"
    />
    <path
      d="M20.8 19.6C19.7 21.1 17.9 22 15.9 22C12.4 22 9.6 19.3 9.6 16C9.6 12.7 12.4 10 15.9 10C17.9 10 19.7 10.9 20.8 12.4L18.1 14C17.6 13.3 16.8 12.9 15.9 12.9C14.1 12.9 12.7 14.3 12.7 16C12.7 17.7 14.1 19.1 15.9 19.1C16.8 19.1 17.6 18.7 18.1 18L20.8 19.6Z"
      fill="#FFFFFF"
    />
  </svg>
);

export const VSCodeLogo: React.FC<LogoProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <path
      d="M23.5 3.5L28.5 5.9V26.1L23.5 28.5L11.2 17.5L6.1 21.4L3.5 20.1V11.9L6.1 10.6L11.2 14.5L23.5 3.5ZM23.5 9.2L15.1 16L23.5 22.8V9.2Z"
      fill="#007ACC"
    />
  </svg>
);

export const CodeBlocksLogo: React.FC<LogoProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <rect x="3" y="3" width="12" height="12" rx="2" fill="#E11D48" />
    <rect x="17" y="3" width="12" height="12" rx="2" fill="#16A34A" />
    <rect x="3" y="17" width="12" height="12" rx="2" fill="#D97706" />
    <rect x="17" y="17" width="12" height="12" rx="2" fill="#2563EB" />
  </svg>
);

export const GitHubLogo: React.FC<LogoProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

export const ChatGPTLogo: React.FC<LogoProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5Z" />
  </svg>
);

export const ClaudeLogo: React.FC<LogoProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <path
      d="M16 3L18.1 11.4L25.2 6.8L20.6 13.9L29 16L20.6 18.1L25.2 25.2L18.1 20.6L16 29L13.9 20.6L6.8 25.2L11.4 18.1L3 16L11.4 13.9L6.8 6.8L13.9 11.4L16 3Z"
      fill="#D97757"
    />
  </svg>
);

export const GeminiLogo: React.FC<LogoProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <path
      d="M16 2C16 9.732 22.268 16 30 16C22.268 16 16 22.268 16 30C16 22.268 9.732 16 2 16C9.732 16 16 9.732 16 2Z"
      fill="#1D4ED8"
    />
  </svg>
);

export const DeepSeekLogo: React.FC<LogoProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <circle cx="16" cy="16" r="13" fill="#2563EB" />
    <path
      d="M9 17.5C9 13.5 12.2 10.5 16.5 10.5C20.2 10.5 23 12.8 23.5 16C22 15.2 20.2 15.5 19 16.5C17.5 17.7 15.2 18.5 12.5 18.2C11.1 18 10 17.8 9 17.5Z"
      fill="#FFFFFF"
    />
    <circle cx="18.5" cy="13.5" r="1.2" fill="#2563EB" />
    <path
      d="M10 20.5C12.5 22.2 16.8 22.5 21 20"
      stroke="#FFFFFF"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

export const KimiLogo: React.FC<LogoProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <rect width="32" height="32" rx="8" fill="#18181B" />
    <path
      d="M10 8V24M10 16L19.5 8M13.5 13.5L21 24"
      stroke="#FFFFFF"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="22.5" cy="9.5" r="2" fill="#3B82F6" />
  </svg>
);

export const AIStudioLogo: React.FC<LogoProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <rect x="3" y="4" width="26" height="24" rx="6" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2" />
    <path
      d="M16 9C16 12.866 19.134 16 23 16C19.134 16 16 19.134 16 23C16 19.134 12.866 16 9 16C12.866 16 16 12.866 16 9Z"
      fill="#1D4ED8"
    />
  </svg>
);

export const AntigravityLogo: React.FC<LogoProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <rect width="32" height="32" rx="8" fill="#141413" />
    <path
      d="M16 6L24.5 23.5H19.8L16 15.2L12.2 23.5H7.5L16 6Z"
      fill="#FAF9F6"
    />
    <circle cx="16" cy="23.5" r="2.2" fill="#1D4ED8" />
  </svg>
);

export const AdobeExpressLogo: React.FC<LogoProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <rect width="32" height="32" rx="7" fill="#1E1B4B" />
    <path
      d="M11.5 10L7 22H9.8L10.7 19.3H14.5L15.4 22H18.2L13.7 10H11.5ZM11.4 17.1L12.6 13.3L13.8 17.1H11.4Z"
      fill="#FFFFFF"
    />
    <path
      d="M19 14.5L21.5 18.2L18.8 22H21.4L22.8 19.8L24.2 22H26.8L24.1 18.2L26.6 14.5H24L22.8 16.5L21.6 14.5H19Z"
      fill="#F43F5E"
    />
  </svg>
);

export const VNEditorLogo: React.FC<LogoProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <rect width="32" height="32" rx="7" fill="#111827" />
    <path
      d="M7 10L12.5 22L18 10"
      stroke="#FFFFFF"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M18.5 22V10L25 22V10"
      stroke="#38BDF8"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CanvaLogo: React.FC<LogoProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <circle cx="16" cy="16" r="14" fill="#00C4CC" />
    <path
      d="M20.2 19.5C19.3 20.8 17.8 21.6 16.1 21.6C13.2 21.6 11.2 19.4 11.2 16.2C11.2 12.9 13.4 10.4 16.4 10.4C18.1 10.4 19.4 11.1 20.1 12.2C20.4 12.7 20.1 13.3 19.5 13.5C19 13.7 18.5 13.4 18.2 12.9C17.8 12.3 17.2 12 16.4 12C14.5 12 13.1 13.7 13.1 16.2C13.1 18.5 14.4 20 16.2 20C17.2 20 18.1 19.5 18.7 18.7C19 18.2 19.7 18.1 20.1 18.4C20.5 18.7 20.5 19.1 20.2 19.5Z"
      fill="#FFFFFF"
    />
  </svg>
);

export const ShastriyaSangitLogo: React.FC<LogoProps> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <rect width="32" height="32" rx="8" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.5" />
    <path
      d="M19 8V19.5C19 21.433 17.433 23 15.5 23C13.567 23 12 21.433 12 19.5C12 17.567 13.567 16 15.5 16C16.25 16 16.95 16.24 17.5 16.65V11L23 9.5V12.5L19 13.5"
      stroke="#B45309"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
