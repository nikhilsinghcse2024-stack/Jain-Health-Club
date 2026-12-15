import React, { useId } from 'react';

interface JhcLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  className?: string;
}

export function JhcLogo({
  size = 'md',
  showWordmark = true,
  className = '',
}: JhcLogoProps) {
  const gradientId = useId();
  const iconDim = size === 'sm' ? 32 : size === 'lg' ? 52 : 38;
  const wordmarkClass =
    size === 'lg'
      ? 'text-2xl tracking-[0.12em]'
      : size === 'sm'
      ? 'text-base tracking-[0.08em]'
      : 'text-lg tracking-[0.1em]';

  return (
    <span className={`inline-flex items-center gap-3 shrink-0 ${className}`}>
      <svg
        width={iconDim}
        height={iconDim}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient
            id={gradientId}
            x1="8"
            y1="6"
            x2="56"
            y2="58"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#F0D3B5" />
            <stop offset="52%" stopColor="#D4A373" />
            <stop offset="100%" stopColor="#9C6B43" />
          </linearGradient>
        </defs>
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="14"
          fill="#111827"
          stroke={`url(#${gradientId})`}
          strokeWidth="2"
        />
        {/* J — top bar, vertical stem on right, hooking left at base */}
        <path
          d="M15.5 20H23M21 20V37C21 41.2 18.8 44 15.6 44C13.4 44 11.8 42.5 11.2 40.2"
          stroke={`url(#${gradientId})`}
          strokeWidth="3.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* H */}
        <path
          d="M27.5 20V44M27.5 32H37.5M37.5 20V44"
          stroke={`url(#${gradientId})`}
          strokeWidth="3.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* C */}
        <path
          d="M53 24.2C51.6 21.6 49.4 20 46.8 20C43.5 20 41.5 23.6 41.5 32C41.5 40.4 43.5 44 46.8 44C49.4 44 51.6 42.4 53 39.8"
          stroke="#F7F3EE"
          strokeOpacity="0.92"
          strokeWidth="2.9"
          strokeLinecap="round"
        />
      </svg>

      {showWordmark && (
        <span
          className={`font-display font-semibold uppercase text-[#F7F3EE] whitespace-nowrap leading-none ${wordmarkClass}`}
        >
          JAIN HEALTH CLUB
        </span>
      )}
    </span>
  );
}
