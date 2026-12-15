import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'whatsapp';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  target?: string;
  rel?: string;
  fullWidth?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-rose-gold-gradient text-[#0A0F1E] font-semibold shadow-[0_6px_24px_-6px_rgba(212,163,115,0.45)] hover:brightness-110 active:scale-[0.99]',
  secondary:
    'bg-[#111827]/85 text-[#F7F3EE] border border-[#D4A373]/45 hover:border-[#F0D3B5] hover:bg-[#111827] hover:shadow-[0_0_24px_-8px_rgba(212,163,115,0.35)]',
  ghost:
    'bg-transparent text-[#F7F3EE] border border-[#1F2A44] hover:border-[#D4A373]/50 hover:text-[#F0D3B5]',
  whatsapp:
    'bg-[#5EEAD4]/15 text-[#5EEAD4] border border-[#5EEAD4]/40 hover:bg-[#5EEAD4]/25',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] px-4 py-2 text-xs tracking-wide',
  md: 'min-h-[44px] px-6 py-2.5 text-sm tracking-wide',
  lg: 'min-h-[48px] px-7 py-3 text-sm tracking-wider',
};

export function Button({
  variant = 'primary',
  size = 'md',
  href,
  target,
  rel,
  fullWidth = false,
  className = '',
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-lg font-medium whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';
  const widthClass = fullWidth ? 'w-full' : '';
  const combined = `${base} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${widthClass} ${className}`;

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={combined}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={combined} {...rest}>
      {children}
    </button>
  );
}
