import React, { useState } from 'react';

interface BrandLogoProps {
  variant?: 'gold' | 'burgundy';
  size?: 'sm' | 'md' | 'lg';
  useImageSlot?: boolean;
  className?: string;
}

/**
 * Bilingual lockup displaying Arabic calligraphy "نُورَة" paired with lowercase Didone serif "noora's".
 * Uses transparent PNG slots (/brand/logo-gold-transparent.png & /brand/logo-burgundy-transparent.png)
 * alongside crisp editorial fallback typography.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'gold',
  size = 'md',
  useImageSlot = true,
  className = '',
}) => {
  const [imageFailed, setImageFailed] = useState(false);
  const logoSrc =
    variant === 'gold'
      ? '/brand/logo-gold-transparent.png'
      : '/brand/logo-burgundy-transparent.png';

  const sizeClasses = {
    sm: 'h-9',
    md: 'h-11 sm:h-12',
    lg: 'h-14 sm:h-16',
  }[size];

  const textSizeClasses = {
    sm: { arabic: 'text-lg', latin: 'text-base' },
    md: { arabic: 'text-xl sm:text-2xl', latin: 'text-lg sm:text-xl' },
    lg: { arabic: 'text-2xl sm:text-3xl', latin: 'text-xl sm:text-2xl' },
  }[size];

  const colorClass = variant === 'gold' ? 'text-gold-bright' : 'text-burgundy';
  const subColorClass = variant === 'gold' ? 'text-ivory' : 'text-cocoa';

  if (useImageSlot && !imageFailed) {
    return (
      <span className={`inline-flex items-center gap-2.5 ${className}`}>
        <img
          src={logoSrc}
          alt="noora's — نُورَة"
          onError={() => setImageFailed(true)}
          className={`${sizeClasses} w-auto object-contain select-none`}
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex flex-col items-center leading-none select-none ${className}`}>
      <span
        dir="rtl"
        lang="ar"
        className={`font-[var(--font-arabic)] font-bold tracking-normal ${textSizeClasses.arabic} ${colorClass}`}
      >
        نُورَة
      </span>
      <span
        className={`font-[var(--font-display)] -mt-1 font-medium tracking-[0.06em] lowercase ${textSizeClasses.latin} ${subColorClass}`}
      >
        noora&apos;s
      </span>
    </span>
  );
};
