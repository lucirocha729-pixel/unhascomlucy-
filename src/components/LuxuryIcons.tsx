import React from 'react';

interface IconProps {
  className?: string;
}

export const LotusLogo: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => (
  <svg
    viewBox="0 0 64 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="lotusGoldGrad" x1="8" y1="6" x2="56" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFF0BD" />
        <stop offset="48%" stopColor="#D4AF37" />
        <stop offset="100%" stopColor="#9B721F" />
      </linearGradient>
    </defs>
    {/* Center petal */}
    <path
      d="M32 6C26.5 14 25.5 24 32 34C38.5 24 37.5 14 32 6Z"
      stroke="url(#lotusGoldGrad)"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Inner left & right petals */}
    <path
      d="M28.5 34.5C20 28.5 16.5 19.5 19 11.5C24.5 14.5 28.5 22.5 29.5 32.5"
      stroke="url(#lotusGoldGrad)"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M35.5 34.5C44 28.5 47.5 19.5 45 11.5C39.5 14.5 35.5 22.5 34.5 32.5"
      stroke="url(#lotusGoldGrad)"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Outer left & right petals */}
    <path
      d="M27.5 36.5C16.5 35.5 9.5 28.5 8 20C15 20.5 21.5 26 26.5 34.5"
      stroke="url(#lotusGoldGrad)"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M36.5 36.5C47.5 35.5 54.5 28.5 56 20C49 20.5 42.5 26 37.5 34.5"
      stroke="url(#lotusGoldGrad)"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Base arc */}
    <path
      d="M17 40.5C24.5 38.2 39.5 38.2 47 40.5"
      stroke="url(#lotusGoldGrad)"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

export const ServiceGlyph: React.FC<{
  type: 'manicure' | 'pedicure' | 'reflexologia' | 'spa';
  className?: string;
}> = ({ type, className = 'w-10 h-10' }) => {
  if (type === 'manicure') {
    return (
      <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
        <defs>
          <linearGradient id="manicureGold" x1="12" y1="6" x2="36" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF0BD" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#9B721F" />
          </linearGradient>
        </defs>
        <rect x="19" y="6" width="10" height="14" rx="2" stroke="url(#manicureGold)" strokeWidth="1.8" />
        <path d="M16 20H32L35 28V39C35 40.6569 33.6569 42 32 42H16C14.3431 42 13 40.6569 13 39V28L16 20Z" stroke="url(#manicureGold)" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M18 28H30V37H18V28Z" stroke="url(#manicureGold)" strokeWidth="1.3" opacity="0.65" />
        <path d="M24 10V16" stroke="url(#manicureGold)" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === 'pedicure') {
    return (
      <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
        <defs>
          <linearGradient id="pedicureGold" x1="8" y1="8" x2="40" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF0BD" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#9B721F" />
          </linearGradient>
        </defs>
        <path
          d="M19 20C14.5 20.5 12 24.5 13 29.5C13.8 33.2 14.5 38 18.5 39C21.5 39.8 23.2 37.2 22.8 33.8C22.4 30.8 23.5 27.5 23.2 24.5C22.9 21.6 21.4 19.7 19 20Z"
          stroke="url(#pedicureGold)"
          strokeWidth="1.8"
        />
        <circle cx="14" cy="14.5" r="1.6" stroke="url(#pedicureGold)" strokeWidth="1.4" />
        <circle cx="18" cy="12.5" r="1.7" stroke="url(#pedicureGold)" strokeWidth="1.4" />
        <circle cx="22.2" cy="13.5" r="1.5" stroke="url(#pedicureGold)" strokeWidth="1.4" />
        <path
          d="M29 20C33.5 20.5 36 24.5 35 29.5C34.2 33.2 33.5 38 29.5 39C26.5 39.8 24.8 37.2 25.2 33.8C25.6 30.8 24.5 27.5 24.8 24.5C25.1 21.6 26.6 19.7 29 20Z"
          stroke="url(#pedicureGold)"
          strokeWidth="1.8"
        />
        <circle cx="34" cy="14.5" r="1.6" stroke="url(#pedicureGold)" strokeWidth="1.4" />
        <circle cx="30" cy="12.5" r="1.7" stroke="url(#pedicureGold)" strokeWidth="1.4" />
        <circle cx="25.8" cy="13.5" r="1.5" stroke="url(#pedicureGold)" strokeWidth="1.4" />
      </svg>
    );
  }
  if (type === 'reflexologia') {
    return <LotusLogo className={className} />;
  }
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="spaGold" x1="8" y1="8" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF0BD" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#9B721F" />
        </linearGradient>
      </defs>
      {/* Stacked spa stones + lotus blossom */}
      <ellipse cx="20" cy="36" rx="11" ry="4.5" stroke="url(#spaGold)" strokeWidth="1.8" />
      <ellipse cx="21" cy="27.5" rx="8.5" ry="3.8" stroke="url(#spaGold)" strokeWidth="1.8" />
      <ellipse cx="22" cy="20.5" rx="5.8" ry="2.8" stroke="url(#spaGold)" strokeWidth="1.7" />
      {/* Blossom accent */}
      <path d="M35 16C33 19 33 23 35 26C37 23 37 19 35 16Z" stroke="url(#spaGold)" strokeWidth="1.5" />
      <path d="M35 26C31.5 24.5 29.5 21.5 30.5 18.5C32.5 19.5 34.2 22 35 26Z" stroke="url(#spaGold)" strokeWidth="1.5" />
      <path d="M35 26C38.5 24.5 40.5 21.5 39.5 18.5C37.5 19.5 35.8 22 35 26Z" stroke="url(#spaGold)" strokeWidth="1.5" />
    </svg>
  );
};

export const PillarGlyph: React.FC<{
  type: 'shield' | 'heart' | 'diamond' | 'lotus' | 'clock';
  className?: string;
}> = ({ type, className = 'w-6 h-6' }) => {
  if (type === 'lotus') {
    return <LotusLogo className={className} />;
  }
  if (type === 'shield') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path d="M12 3L4 6.5V11.5C4 16.5 7.4 20.6 12 22C16.6 20.6 20 16.5 20 11.5V6.5L12 3Z" stroke="#E8CA74" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M8.8 12.2L11 14.4L15.4 9.8" stroke="#E8CA74" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (type === 'heart') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path d="M12 20.5C12 20.5 4 15.2 4 9.2C4 6.4 6.2 4.3 8.8 4.3C10.4 4.3 11.4 5.1 12 6.2C12.6 5.1 13.6 4.3 15.2 4.3C17.8 4.3 20 6.4 20 9.2C20 15.2 12 20.5 12 20.5Z" stroke="#E8CA74" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    );
  }
  if (type === 'diamond') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path d="M6.5 4.5H17.5L21 9.5L12 20L3 9.5L6.5 4.5Z" stroke="#E8CA74" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M3 9.5H21M9 4.5L12 20L15 4.5" stroke="#E8CA74" strokeWidth="1.3" opacity="0.75" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" stroke="#E8CA74" strokeWidth="1.6" />
      <path d="M12 7.5V12.5L15.2 14.3" stroke="#E8CA74" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

export const WhatsAppGlyph: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.31 20.62C8.76 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 20.15C10.57 20.15 9.11 19.75 7.84 19L7.54 18.82L4.42 19.64L5.25 16.6L5.05 16.29C4.22 14.97 3.79 13.46 3.79 11.91C3.79 7.37 7.49 3.67 12.04 3.67C14.24 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.05 20.15ZM16.57 13.99C16.32 13.87 15.11 13.27 14.88 13.19C14.65 13.1 14.49 13.06 14.32 13.31C14.16 13.56 13.68 14.11 13.54 14.28C13.4 14.44 13.25 14.46 13.01 14.34C12.76 14.21 11.96 13.95 11.01 13.11C10.27 12.45 9.78 11.64 9.63 11.39C9.49 11.14 9.61 11.01 9.74 10.88C9.85 10.77 9.99 10.59 10.11 10.45C10.23 10.3 10.27 10.2 10.36 10.03C10.44 9.86 10.4 9.72 10.34 9.6C10.28 9.47 9.78 8.26 9.57 7.77C9.37 7.29 9.17 7.36 9.02 7.35C8.88 7.34 8.71 7.34 8.55 7.34C8.38 7.34 8.11 7.4 7.89 7.65C7.66 7.9 7.02 8.5 7.02 9.72C7.02 10.94 7.91 12.11 8.03 12.28C8.16 12.44 9.78 14.95 12.27 16.02C12.86 16.28 13.32 16.43 13.68 16.55C14.28 16.74 14.82 16.71 15.25 16.65C15.73 16.58 16.72 16.05 16.93 15.47C17.13 14.89 17.13 14.4 17.07 14.29C17.01 14.19 16.84 14.11 16.57 13.99Z" />
  </svg>
);
