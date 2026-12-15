import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  highlighted?: boolean;
  interactive?: boolean;
}

export function Card({
  children,
  className = '',
  highlighted = false,
  interactive = true,
}: CardProps) {
  return (
    <div
      className={`rounded-xl bg-[#111827]/85 backdrop-blur-md border transition-colors duration-200 ${
        highlighted
          ? 'border-[#D4A373]/70 shadow-[0_12px_40px_-16px_rgba(212,163,115,0.3)]'
          : 'border-[#1F2A44]'
      } ${
        interactive
          ? 'hover:border-[#D4A373]/50 hover:shadow-[0_12px_36px_-18px_rgba(212,163,115,0.28)]'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
