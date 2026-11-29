import React from "react";

interface TechIconProps {
  iconKey: string;
  className?: string;
}

export function TechIcon({ iconKey, className = "w-7 h-7" }: TechIconProps) {
  switch (iconKey) {
    case "react":
    case "reactnative":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <circle cx="16" cy="16" r="2.7" fill="#0EA5E9" />
          <ellipse cx="16" cy="16" rx="12" ry="4.6" stroke="#0EA5E9" strokeWidth="1.6" />
          <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.6"
            transform="rotate(60 16 16)"
            stroke="#0EA5E9"
            strokeWidth="1.6"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.6"
            transform="rotate(120 16 16)"
            stroke="#0EA5E9"
            strokeWidth="1.6"
          />
        </svg>
      );
    case "vue":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <path d="M2 5h6l8 13.8L24 5h6L16 28 2 5Z" fill="#41B883" />
          <path d="M8 5h4.5L16 11.2 19.5 5H24L16 18.8 8 5Z" fill="#35495E" />
        </svg>
      );
    case "nuxt":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <path
            d="M17.4 25H28.2c.9 0 1.4-1 1-1.7L22 10.7c-.4-.8-1.5-.8-2 0L12.6 23.3c-.4.7.1 1.7 1 1.7h3.8Z"
            fill="#00DC82"
          />
          <path
            d="M3.8 25h11.3c.9 0 1.4-1 1-1.7L10.3 13.2c-.4-.8-1.5-.8-2 0L2.8 23.3c-.4.7.1 1.7 1 1.7Z"
            fill="#00C16A"
          />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <circle
            cx="16"
            cy="16"
            r="12.5"
            fill="#0F172A"
            className="dark:stroke-slate-600"
            strokeWidth="1.2"
          />
          <path d="M11.5 21.5V10.5l10.8 13.7" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M20.5 10.5v7.2" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <path
            d="M16 7c-4 0-6.5 2-7.5 6 1.5-2 3.25-2.75 5.25-2.25 1.14.28 1.96 1.11 2.86 2.02C18.08 14.26 19.77 16 23.5 16c4 0 6.5-2 7.5-6-1.5 2-3.25 2.75-5.25 2.25-1.14-.28-1.96-1.11-2.86-2.02C21.42 8.74 19.73 7 16 7ZM8.5 16C4.5 16 2 18 1 22c1.5-2 3.25-2.75 5.25-2.25 1.14.28 1.96 1.11 2.86 2.02C10.58 23.26 12.27 25 16 25c4 0 6.5-2 7.5-6-1.5 2-3.25 2.75-5.25 2.25-1.14-.28-1.96-1.11-2.86-2.02C13.92 17.74 12.23 16 8.5 16Z"
            fill="#38BDF8"
          />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <path
            d="M16 3L27.2 9.5v13L16 29 4.8 22.5v-13L16 3Z"
            fill="#5FA04E"
          />
          <text
            x="16"
            y="19.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            JS
          </text>
        </svg>
      );
    case "koa":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <rect x="3" y="3" width="26" height="26" rx="7" fill="#33333D" />
          <text
            x="16"
            y="19.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            Koa
          </text>
        </svg>
      );
    case "express":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <rect x="3" y="3" width="26" height="26" rx="7" fill="#1E293B" />
          <text
            x="16"
            y="20"
            textAnchor="middle"
            fill="#F8FAFC"
            fontSize="11"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            ex
          </text>
        </svg>
      );
    case "django":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <rect x="3" y="3" width="26" height="26" rx="7" fill="#092E20" />
          <text
            x="16"
            y="20"
            textAnchor="middle"
            fill="#44B78B"
            fontSize="11.5"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            dj
          </text>
        </svg>
      );
    case "redis":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <ellipse cx="16" cy="21" rx="11" ry="4.2" fill="#B91C1C" />
          <ellipse cx="16" cy="16" rx="11" ry="4.2" fill="#DC2626" />
          <ellipse cx="16" cy="11" rx="11" ry="4.2" fill="#EF4444" />
          <circle cx="13" cy="10.5" r="1.5" fill="#FFFFFF" />
          <polygon points="19,9.5 22,11 19,12.5" fill="#FFFFFF" />
        </svg>
      );
    case "postgresql":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <path
            d="M16 4c-5.8 0-9.5 3.7-9.5 9.2 0 4.6 2.8 8.3 5.5 10.6.8.7 1.4 2.2 1.5 3.7.1.9.9 1.5 1.8 1.5h1.4c.9 0 1.7-.6 1.8-1.5.1-1.5.7-3 1.5-3.7 2.7-2.3 5.5-6 5.5-10.6C25.5 7.7 21.8 4 16 4Z"
            fill="#336791"
          />
          <circle cx="13" cy="12" r="1.4" fill="#FFFFFF" />
          <circle cx="19" cy="12" r="1.4" fill="#FFFFFF" />
          <path d="M16 15v8" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "mongodb":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <path
            d="M16 3.5c2.2 3.8 6.5 8.5 6.5 14.5 0 4.5-2.7 7.8-6.5 9.8-3.8-2-6.5-5.3-6.5-9.8 0-6 4.3-10.7 6.5-14.5Z"
            fill="#10B981"
          />
          <path d="M16 7v21.5" stroke="#065F46" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "firebase":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <path d="M7 23.5L10.5 6l5 9.5L7 23.5Z" fill="#FFA000" />
          <path d="M7 23.5l11.5-12 6.5 12L16 28.5 7 23.5Z" fill="#FFCA28" />
          <path d="M7 23.5l8.5-8 3 4-11.5 4Z" fill="#F57C00" />
        </svg>
      );
    case "prisma":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <path
            d="M16.8 4.2L26 23.5c.3.7-.1 1.5-.8 1.7l-9 2.7c-.6.2-1.2 0-1.6-.4l-7.2-7.3c-.4-.4-.5-1-.2-1.5l8.1-14.5c.4-.7 1.3-.7 1.5 0Z"
            className="fill-[#0F172A] dark:fill-slate-100"
          />
          <path d="M16.5 8.5v16.3l6.8-2-6.8-14.3Z" fill="#38BDF8" fillOpacity="0.45" />
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <rect x="3" y="3" width="26" height="26" rx="5" fill="#3178C6" />
          <text
            x="20"
            y="24"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11.5"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            TS
          </text>
        </svg>
      );
    case "docker":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <rect x="8" y="12" width="3.5" height="3.2" rx=".5" fill="#2496ED" />
          <rect x="12.5" y="12" width="3.5" height="3.2" rx=".5" fill="#2496ED" />
          <rect x="17" y="12" width="3.5" height="3.2" rx=".5" fill="#2496ED" />
          <rect x="12.5" y="8" width="3.5" height="3.2" rx=".5" fill="#2496ED" />
          <rect x="17" y="8" width="3.5" height="3.2" rx=".5" fill="#2496ED" />
          <path
            d="M4.5 16.5h20.5c1.8 0 3.2-.8 4-2-.3 5.8-4.5 10.5-12.5 10.5-7.2 0-12-4-12-8.5Z"
            fill="#0EA5E9"
          />
        </svg>
      );
    case "aws":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <rect x="3" y="3" width="26" height="26" rx="6" fill="#232F3E" />
          <text
            x="16"
            y="18"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            aws
          </text>
          <path d="M8 22c4.5 2.5 11.5 2.5 16 0" stroke="#FF9900" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "git":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <rect
            x="16"
            y="3"
            width="18.4"
            height="18.4"
            rx="2.8"
            transform="rotate(45 16 3)"
            fill="#F05032"
          />
          <circle cx="16" cy="11.5" r="1.9" fill="#FFFFFF" />
          <circle cx="16" cy="20.5" r="1.9" fill="#FFFFFF" />
          <circle cx="20.5" cy="16" r="1.9" fill="#FFFFFF" />
          <path d="M16 11.5v9M16 12l4.5 4" stroke="#FFFFFF" strokeWidth="1.6" />
        </svg>
      );
    case "sentry":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <rect x="3" y="3" width="26" height="26" rx="7" fill="#362D59" />
          <path
            d="M16 8l8 14h-4.2l-3.8-6.8-3.8 6.8H8L16 8Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "caddy":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <rect x="3" y="3" width="26" height="26" rx="7" fill="#16A34A" />
          <path
            d="M16 8.5a7.5 7.5 0 1 0 6.5 11.25"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <rect x="13.5" y="13.5" width="5" height="5" rx="1.2" fill="#FFFFFF" />
        </svg>
      );
    case "cloudflare":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <path
            d="M23.5 22H9.2a4.2 4.2 0 0 1-.5-8.37A6 6 0 0 1 20.3 12a4.6 4.6 0 0 1 3.2 10Z"
            fill="#F97316"
          />
          <path
            d="M24.2 17.5h2.2a2.6 2.6 0 0 1 0 5.2h-4.5"
            fill="#FB923C"
          />
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <path
            d="M16 4c-4.5 0-4.2 2-4.2 2v2.2h4.4v.8H9.8S6.5 8.6 6.5 13.5s2.8 4.7 2.8 4.7h1.7v-2.4s-.1-2.8 2.8-2.8h4.5s2.6 0 2.6-2.5V6.6S21.2 4 16 4Z"
            fill="#3776AB"
          />
          <path
            d="M16 28c4.5 0 4.2-2 4.2-2v-2.2h-4.4V23h6.4s3.3.4 3.3-4.5-2.8-4.7-2.8-4.7H21v2.4s.1 2.8-2.8 2.8h-4.5s-2.6 0-2.6 2.5v3.9S10.8 28 16 28Z"
            fill="#FFD43B"
          />
        </svg>
      );
    case "openai":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <rect x="3" y="3" width="26" height="26" rx="7" fill="#0F172A" className="dark:stroke-slate-700" strokeWidth="1" />
          <path
            d="M16 7.5a4.5 4.5 0 0 1 4.1 2.6 4.5 4.5 0 0 1 3.4 6.5 4.5 4.5 0 0 1-3 7 4.5 4.5 0 0 1-7.4 1.3 4.5 4.5 0 0 1-5-4.3 4.5 4.5 0 0 1 1.6-6.9A4.5 4.5 0 0 1 16 7.5Z"
            stroke="#38BDF8"
            strokeWidth="1.8"
          />
          <circle cx="16" cy="16" r="2.3" fill="#38BDF8" />
        </svg>
      );
    case "aiagent":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <rect x="3" y="3" width="26" height="26" rx="7" fill="#4F46E5" />
          <path
            d="M16 7.5l1.9 5.6 5.6 1.9-5.6 1.9L16 22.5l-1.9-5.6-5.6-1.9 5.6-1.9L16 7.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "nlp":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <rect x="3" y="3" width="26" height="26" rx="7" fill="#0284C7" />
          <circle cx="10.5" cy="16" r="2.2" fill="#FFFFFF" />
          <circle cx="16" cy="10.5" r="2.2" fill="#FFFFFF" />
          <circle cx="16" cy="21.5" r="2.2" fill="#FFFFFF" />
          <circle cx="21.5" cy="16" r="2.2" fill="#FFFFFF" />
          <path
            d="M12.2 14.5l2.3-2.3M17.5 12.2l2.3 2.3M12.2 17.5l2.3 2.3M17.5 19.8l2.3-2.3"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "githubactions":
    default:
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <circle cx="16" cy="16" r="12.5" fill="#2563EB" fillOpacity="0.12" stroke="#2563EB" strokeWidth="1.8" />
          <path
            d="M12.5 11.5L21.5 16l-9 4.5v-9Z"
            fill="#2563EB"
          />
        </svg>
      );
  }
}
