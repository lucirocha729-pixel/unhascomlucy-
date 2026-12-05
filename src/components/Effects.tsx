import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { LotusLogo } from './LuxuryIcons';

interface Particle {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  alpha: number;
  alphaDir: number;
}

export const GoldParticlesCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const particleCount = width < 768 ? 18 : 34;
    const particles: Particle[] = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.9 + 0.6,
      vx: (Math.random() - 0.5) * 0.16,
      vy: -(Math.random() * 0.22 + 0.05),
      alpha: Math.random() * 0.45 + 0.15,
      alphaDir: Math.random() > 0.5 ? 0.004 : -0.004,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha += p.alphaDir;

        if (p.alpha >= 0.68 || p.alpha <= 0.1) {
          p.alphaDir *= -1;
        }
        if (p.y < -10) p.y = height + 10;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 3.5);
        grad.addColorStop(0, `rgba(248, 224, 152, ${p.alpha})`);
        grad.addColorStop(0.5, `rgba(212, 175, 55, ${p.alpha * 0.45})`);
        grad.addColorStop(1, 'rgba(212, 175, 55, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 3.5, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-full w-full opacity-75"
    />
  );
};

interface TypewriterTitleProps {
  plainPrefix?: string;
  goldHighlight: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  speedMs?: number;
}

export const TypewriterTitle: React.FC<TypewriterTitleProps> = ({
  plainPrefix = '',
  goldHighlight,
  as = 'h1',
  className = '',
  speedMs = 34,
}) => {
  const fullText = plainPrefix ? `${plainPrefix} ${goldHighlight}` : goldHighlight;
  const [charCount, setCharCount] = useState<number>(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCharCount(fullText.length);
      return;
    }

    setCharCount(0);
    let current = 0;
    const timer = window.setInterval(() => {
      current += 1;
      setCharCount(current);
      if (current >= fullText.length) {
        window.clearInterval(timer);
      }
    }, speedMs);

    return () => window.clearInterval(timer);
  }, [fullText, speedMs]);

  const prefixLimit = plainPrefix.length;
  const visiblePrefix = plainPrefix ? fullText.slice(0, Math.min(charCount, prefixLimit)) : '';
  const visibleHighlight =
    charCount > prefixLimit
      ? fullText.slice(plainPrefix ? prefixLimit + 1 : 0, charCount)
      : '';

  const Tag = as;

  return (
    <Tag
      className={`font-display tracking-tight [text-wrap:balance] ${className}`}
      aria-label={fullText}
    >
      <span aria-hidden="true">
        {visiblePrefix && <span className="text-[#F7F2E8]">{visiblePrefix} </span>}
        {visibleHighlight && <span className="gold-shimmer-text">{visibleHighlight}</span>}
        <span className="gold-cursor" />
      </span>
      <span className="sr-only">{fullText}</span>
    </Tag>
  );
};

export const RevealOnScroll: React.FC<{
  children: React.ReactNode;
  delay?: number;
  className?: string;
}> = ({ children, delay = 0, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

export const LuminousGoldLine: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`gold-line-sweep ${className}`} aria-hidden="true" />
);

export const GoldenWaveBackdrop: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 1440 260"
    fill="none"
    preserveAspectRatio="none"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    <defs>
      <linearGradient id="goldWaveGrad1" x1="0" y1="130" x2="1440" y2="130" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#D4AF37" stopOpacity="0" />
        <stop offset="28%" stopColor="#F5DFA0" stopOpacity="0.65" />
        <stop offset="54%" stopColor="#FFF0BD" stopOpacity="0.95" />
        <stop offset="80%" stopColor="#D4AF37" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="goldWaveGrad2" x1="0" y1="180" x2="1440" y2="90" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#9B721F" stopOpacity="0" />
        <stop offset="45%" stopColor="#E8CA74" stopOpacity="0.48" />
        <stop offset="100%" stopColor="#9B721F" stopOpacity="0" />
      </linearGradient>
    </defs>
    <path
      d="M-40 190C240 245 520 70 860 120C1140 162 1320 110 1480 48"
      stroke="url(#goldWaveGrad1)"
      strokeWidth="1.7"
    />
    <path
      d="M-60 225C290 155 560 220 920 168C1180 130 1350 175 1500 120"
      stroke="url(#goldWaveGrad2)"
      strokeWidth="1.2"
    />
  </svg>
);

export const ResilientImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
}> = ({ src, alt, className = '', containerClassName = '' }) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1B150E] via-[#0E0B07] to-[#1A130B] p-6 text-center ${containerClassName}`}
      >
        <LotusLogo className="w-10 h-10 opacity-75 mb-2" />
        <span className="text-xs text-[#CBB58D] max-w-[18ch]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
