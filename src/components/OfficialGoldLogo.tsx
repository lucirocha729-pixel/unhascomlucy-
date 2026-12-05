import React, { useState } from 'react';

interface OfficialGoldLogoProps {
  variant?: 'horizontal' | 'vertical';
  className?: string;
}

export const OfficialGoldLogo: React.FC<OfficialGoldLogoProps> = ({
  variant = 'horizontal',
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  const src =
    variant === 'vertical'
      ? '/assets/logo-lucy-rocha-vertical-gold.png'
      : '/assets/logo-lucy-rocha-horizontal-gold.png';

  if (hasError) {
    return (
      <span className={`font-display text-lg font-semibold tracking-[0.06em] gold-shimmer-text ${className}`}>
        LR · Lucy Rocha
      </span>
    );
  }

  return (
    <span className={`relative inline-flex items-center justify-center select-none ${className}`}>
      {/* Subtle soft golden ambient halo behind the mark */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-1 rounded-full bg-[#D4AF37]/12 blur-md transition-opacity duration-300 group-hover:bg-[#F5DFA0]/20"
      />
      <img
        src={src}
        alt="Lucy Rocha — Especializada em Unhas"
        referrerPolicy="no-referrer"
        draggable={false}
        onError={() => setHasError(true)}
        className="relative z-10 h-full w-auto object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03] drop-shadow-[0_0_12px_rgba(212,175,55,0.22)]"
      />
    </span>
  );
};
