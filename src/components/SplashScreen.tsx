import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';

interface SplashScreenProps {
  onComplete: () => void;
}

interface TwinkleNode {
  id: number;
  x: number; // percentage within logo stage
  y: number; // percentage within logo stage
  size: number;
  isStar: boolean;
  duration: number;
  delay: number;
  peakOpacity: number;
}

interface TrailParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  decay: number;
  twinklePhase: number;
}

const TWINKLE_NODES: TwinkleNode[] = [
  // Stars & particles around the perimeter and gracefully nestled in open spaces between logo elements
  { id: 1, x: 14, y: 14, size: 16, isStar: true, duration: 2.9, delay: 0.2, peakOpacity: 0.95 },
  { id: 2, x: 84, y: 13, size: 18, isStar: true, duration: 3.4, delay: 0.9, peakOpacity: 0.95 },
  { id: 3, x: 50, y: 8, size: 12, isStar: true, duration: 2.6, delay: 1.5, peakOpacity: 0.85 },
  { id: 4, x: 38, y: 27, size: 11, isStar: true, duration: 3.1, delay: 0.4, peakOpacity: 0.85 }, // open space inside L/R upper bridge
  { id: 5, x: 64, y: 26, size: 13, isStar: true, duration: 2.8, delay: 1.8, peakOpacity: 0.9 }, // inside upper bowl of R
  { id: 6, x: 42, y: 49, size: 10, isStar: false, duration: 2.4, delay: 0.7, peakOpacity: 0.8 }, // near nail tip negative space
  { id: 7, x: 11, y: 45, size: 13, isStar: true, duration: 3.7, delay: 1.1, peakOpacity: 0.9 },
  { id: 8, x: 89, y: 42, size: 14, isStar: true, duration: 3.2, delay: 2.1, peakOpacity: 0.9 },
  { id: 9, x: 52, y: 59, size: 12, isStar: true, duration: 2.7, delay: 0.5, peakOpacity: 0.85 }, // gap between LR monogram and Lucy Rocha
  { id: 10, x: 25, y: 61, size: 8, isStar: false, duration: 2.3, delay: 1.4, peakOpacity: 0.78 },
  { id: 11, x: 75, y: 58, size: 8, isStar: false, duration: 2.8, delay: 0.1, peakOpacity: 0.8 },
  { id: 12, x: 6, y: 71, size: 15, isStar: true, duration: 3.5, delay: 1.6, peakOpacity: 0.92 },
  { id: 13, x: 94, y: 69, size: 15, isStar: true, duration: 3.0, delay: 0.3, peakOpacity: 0.92 },
  { id: 14, x: 43, y: 81, size: 10, isStar: true, duration: 2.5, delay: 2.0, peakOpacity: 0.82 }, // between Lucy Rocha & Especializada
  { id: 15, x: 69, y: 80, size: 7, isStar: false, duration: 2.6, delay: 1.0, peakOpacity: 0.75 },
  { id: 16, x: 18, y: 92, size: 12, isStar: true, duration: 3.3, delay: 0.8, peakOpacity: 0.88 },
  { id: 17, x: 82, y: 92, size: 13, isStar: true, duration: 2.9, delay: 1.9, peakOpacity: 0.88 },
  { id: 18, x: 31, y: 12, size: 7, isStar: false, duration: 2.2, delay: 1.3, peakOpacity: 0.75 },
  { id: 19, x: 73, y: 18, size: 6, isStar: false, duration: 2.5, delay: 0.6, peakOpacity: 0.72 },
  { id: 20, x: 57, y: 40, size: 7, isStar: false, duration: 2.7, delay: 1.7, peakOpacity: 0.75 },
  { id: 21, x: 16, y: 29, size: 6, isStar: false, duration: 3.0, delay: 2.3, peakOpacity: 0.7 },
  { id: 22, x: 86, y: 83, size: 7, isStar: false, duration: 2.4, delay: 0.4, peakOpacity: 0.75 },
];

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [logoError, setLogoError] = useState(false);

  const prefersReducedMotion = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  // Auto-advance gracefully after showcasing the continuous animation, while still allowing instant tap/click
  useEffect(() => {
    const timer = window.setTimeout(() => {
      onComplete();
    }, 5600);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  // Continuous diagonal comet (bottom-left -> top-right across entire logo) with luminous trail & particles
  useEffect(() => {
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const trailParticles: TrailParticle[] = [];
    const history: { x: number; y: number }[] = [];

    const resize = () => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const cycleDurationMs = 3100; // 2.4s smooth diagonal travel + 0.7s soft fade/pause before next pass
    const travelRatio = 0.78;
    const startTime = performance.now();
    let prevProgress = -1;

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const render = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      const elapsed = (now - startTime) % cycleDurationMs;
      const rawCycle = elapsed / cycleDurationMs;

      if (rawCycle <= travelRatio) {
        const travelT = easeInOutCubic(rawCycle / travelRatio);

        // Reset trail cleanly when a new pass begins
        if (travelT < prevProgress) {
          history.length = 0;
        }
        prevProgress = travelT;

        // Diagonal trajectory: bottom-left -> top-right across full extent of the logo
        const startX = -width * 0.04;
        const endX = width * 1.04;
        const startY = height * 0.96;
        const endY = height * 0.04;

        // Slight graceful upward arc so motion feels organic & cinematic
        const arcOffset = Math.sin(travelT * Math.PI) * (height * 0.045);
        const cx = startX + (endX - startX) * travelT;
        const cy = startY + (endY - startY) * travelT - arcOffset;

        // Fade in at start and out at end of pass for seamless continuity
        const edgeFade =
          Math.min(1, travelT / 0.1) * Math.min(1, (1 - travelT) / 0.12);

        history.push({ x: cx, y: cy });
        if (history.length > 20) history.shift();

        // Spawn small luminous sparkling particles along the comet wake
        if (Math.random() < 0.75 && edgeFade > 0.15) {
          trailParticles.push({
            x: cx + (Math.random() - 0.5) * 8,
            y: cy + (Math.random() - 0.5) * 8,
            vx: -(Math.random() * 0.45 + 0.15),
            vy: Math.random() * 0.35 + 0.05,
            radius: Math.random() * 1.7 + 0.7,
            alpha: (Math.random() * 0.55 + 0.35) * edgeFade,
            decay: Math.random() * 0.02 + 0.015,
            twinklePhase: Math.random() * Math.PI * 2,
          });
        }

        // Draw short luminous tail along recent history points
        if (history.length > 2) {
          for (let i = 1; i < history.length; i++) {
            const p0 = history[i - 1];
            const p1 = history[i];
            const segT = i / history.length;
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.strokeStyle = `rgba(247, 223, 156, ${segT * 0.55 * edgeFade})`;
            ctx.lineWidth = Math.max(0.8, segT * 4.2);
            ctx.lineCap = 'round';
            ctx.stroke();
          }

          // Brighter inner filament near comet head
          const tailStart = history[Math.max(0, history.length - 8)];
          const tailGrad = ctx.createLinearGradient(tailStart.x, tailStart.y, cx, cy);
          tailGrad.addColorStop(0, 'rgba(255, 244, 204, 0)');
          tailGrad.addColorStop(1, `rgba(255, 249, 226, ${0.85 * edgeFade})`);
          ctx.beginPath();
          ctx.moveTo(tailStart.x, tailStart.y);
          ctx.lineTo(cx, cy);
          ctx.strokeStyle = tailGrad;
          ctx.lineWidth = 2;
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        // Draw comet luminous head glow
        const headGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 20);
        headGlow.addColorStop(0, `rgba(255, 252, 238, ${0.98 * edgeFade})`);
        headGlow.addColorStop(0.25, `rgba(245, 223, 160, ${0.72 * edgeFade})`);
        headGlow.addColorStop(0.6, `rgba(212, 175, 55, ${0.28 * edgeFade})`);
        headGlow.addColorStop(1, 'rgba(212, 175, 55, 0)');
        ctx.fillStyle = headGlow;
        ctx.beginPath();
        ctx.arc(cx, cy, 20, 0, Math.PI * 2);
        ctx.fill();

        // Crisp 4-point star flare on comet head
        const flareR = 9 * edgeFade;
        ctx.fillStyle = `rgba(255, 250, 230, ${0.95 * edgeFade})`;
        ctx.beginPath();
        ctx.moveTo(cx, cy - flareR);
        ctx.lineTo(cx + 1.6, cy - 1.6);
        ctx.lineTo(cx + flareR, cy);
        ctx.lineTo(cx + 1.6, cy + 1.6);
        ctx.lineTo(cx, cy + flareR);
        ctx.lineTo(cx - 1.6, cy + 1.6);
        ctx.lineTo(cx - flareR, cy);
        ctx.lineTo(cx - 1.6, cy - 1.6);
        ctx.closePath();
        ctx.fill();
      } else {
        history.length = 0;
        prevProgress = -1;
      }

      // Update & draw sparkling trail particles
      for (let i = trailParticles.length - 1; i >= 0; i--) {
        const pt = trailParticles[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.alpha -= pt.decay;
        pt.twinklePhase += 0.25;

        if (pt.alpha <= 0.02) {
          trailParticles.splice(i, 1);
          continue;
        }

        const twinkle = 0.65 + 0.35 * Math.sin(pt.twinklePhase);
        const a = pt.alpha * twinkle;
        const pGlow = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, pt.radius * 3.2);
        pGlow.addColorStop(0, `rgba(255, 248, 222, ${a})`);
        pGlow.addColorStop(0.5, `rgba(224, 184, 72, ${a * 0.55})`);
        pGlow.addColorStop(1, 'rgba(212, 175, 55, 0)');

        ctx.fillStyle = pGlow;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.radius * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [prefersReducedMotion]);

  return (
    <motion.div
      role="button"
      tabIndex={0}
      aria-label="Tela inicial Lucy Rocha — toque ou clique para entrar"
      onClick={onComplete}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
          onComplete();
        }
      }}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center overflow-hidden bg-[#050403] p-4 sm:p-8 select-none focus:outline-none"
    >
      {/* Sophisticated layered radial depth lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(168, 125, 36, 0.16) 0%, rgba(44, 31, 12, 0.22) 28%, rgba(8, 6, 4, 0.94) 64%, #040302 100%)',
        }}
      />

      {/* Subtle breathing golden halo directly behind centered logo */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { opacity: [0.35, 0.62, 0.35], scale: [0.96, 1.04, 0.96] }
        }
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute h-[62vw] w-[62vw] max-h-[540px] max-w-[540px] rounded-full bg-[#D4AF37]/14 blur-[75px]"
      />

      {/* Centered, Enlarged Logo Stage */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex aspect-[2110/1785] w-[min(86vw,84vh)] max-w-[580px] items-center justify-center"
      >
        {/* Original Gold Edition Vertical Logo preserved integrally */}
        {!logoError ? (
          <img
            src="/assets/logo-lucy-rocha-vertical-gold.png"
            alt="Lucy Rocha — Especializada em Unhas"
            referrerPolicy="no-referrer"
            draggable={false}
            onError={() => setLogoError(true)}
            className="relative z-10 h-full w-full object-contain drop-shadow-[0_0_28px_rgba(212,175,55,0.28)]"
          />
        ) : (
          <span className="relative z-10 font-display text-4xl sm:text-5xl font-semibold gold-shimmer-text">
            Lucy Rocha
          </span>
        )}

        {/* Twinkling delicate stars & luminous particles around and between logo elements */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20"
        >
          {TWINKLE_NODES.map((node) => (
            <motion.span
              key={node.id}
              style={{
                left: `${node.x}%`,
                top: `${node.y}%`,
                width: `${node.size}px`,
                height: `${node.size}px`,
              }}
              animate={
                prefersReducedMotion
                  ? { opacity: node.peakOpacity * 0.7 }
                  : {
                      opacity: [0.05, node.peakOpacity, 0.08],
                      scale: [0.68, 1.15, 0.72],
                    }
              }
              transition={{
                duration: node.duration,
                delay: node.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
            >
              {node.isStar ? (
                <svg viewBox="0 0 24 24" fill="none" className="h-full w-full drop-shadow-[0_0_6px_rgba(248,226,154,0.9)]">
                  <path
                    d="M12 1L14.2 9.8L23 12L14.2 14.2L12 23L9.8 14.2L1 12L9.8 9.8L12 1Z"
                    fill="#FFF6D6"
                  />
                </svg>
              ) : (
                <span className="block h-full w-full rounded-full bg-[#F8E29C] shadow-[0_0_8px_rgba(245,223,160,0.95)]" />
              )}
            </motion.span>
          ))}
        </div>

        {/* Continuous Diagonal Comet Canvas crossing entire logo (bottom-left to top-right) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 sm:-inset-8 z-30"
        >
          <canvas ref={canvasRef} className="block h-full w-full" />
        </div>
      </motion.div>
    </motion.div>
  );
};
