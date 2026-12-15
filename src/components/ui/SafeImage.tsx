import React, { useState } from 'react';
import { Dumbbell } from 'lucide-react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  fallbackLabel,
  className = '',
  loading = 'lazy',
  ...rest
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#111827] via-[#0A0F1E] to-[#1A1412] border border-[#1F2A44] text-center p-6 ${className}`}
      >
        <div className="w-11 h-11 rounded-xl bg-[#D4A373]/10 border border-[#D4A373]/30 flex items-center justify-center text-[#D4A373]">
          <Dumbbell className="w-5 h-5" />
        </div>
        <span className="text-xs font-medium text-[#9CA3B5] max-w-[20ch]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      {...rest}
    />
  );
}
