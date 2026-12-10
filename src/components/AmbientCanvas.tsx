/**
 * Lightweight ambient petals and golden particles.
 * Renders into a single canvas at device-pixel-ratio 1 (cheap on mobile),
 * pauses when the tab is hidden, and respects reduced-motion.
 */
import { useEffect, useRef } from 'react';

interface Petal {
  x: number; y: number;
  size: number; angle: number; spin: number;
  vy: number; vx: number; sway: number; phase: number;
  color: string; alpha: number;
}

interface Spark {
  x: number; y: number;
  r: number; vy: number; tw: number; phase: number;
}

const PETAL_COLORS = ['rgba(198,161,91,0.55)', 'rgba(232,216,185,0.45)', 'rgba(128,31,53,0.5)'];

export default function AmbientCanvas({ petalCount = 14 }: { petalCount?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0;
    const dpr = 1;
    const resize = () => {
      w = canvas.width = window.innerWidth * dpr;
      h = canvas.height = window.innerHeight * dpr;
      canvas.style.width = '100%';
      canvas.style.height = '100%';
    };
    resize();
    window.addEventListener('resize', resize);

    const petals: Petal[] = Array.from({ length: petalCount }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: 6 + Math.random() * 8,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.02,
      vy: 0.25 + Math.random() * 0.45,
      vx: (Math.random() - 0.5) * 0.15,
      sway: 0.4 + Math.random() * 0.8,
      phase: Math.random() * Math.PI * 2,
      color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
      alpha: 0.5 + Math.random() * 0.4,
    }));

    const sparks: Spark[] = Array.from({ length: 26 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 0.6 + Math.random() * 1.6,
      vy: -(0.08 + Math.random() * 0.25),
      tw: 0.02 + Math.random() * 0.04,
      phase: Math.random() * Math.PI * 2,
    }));

    let rafId = 0;
    let running = true;

    const drawPetal = (p: Petal) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      // petal shape: two bezier arcs
      ctx.moveTo(0, -p.size / 2);
      ctx.bezierCurveTo(p.size / 2, -p.size / 3, p.size / 2, p.size / 3, 0, p.size / 2);
      ctx.bezierCurveTo(-p.size / 2, p.size / 3, -p.size / 2, -p.size / 3, 0, -p.size / 2);
      ctx.fill();
      ctx.restore();
    };

    const tick = () => {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      const W = window.innerWidth, H = window.innerHeight;

      for (const p of petals) {
        p.phase += 0.012;
        p.y += p.vy;
        p.x += p.vx + Math.sin(p.phase) * p.sway * 0.4;
        p.angle += p.spin;
        if (p.y > H + 20) { p.y = -20; p.x = Math.random() * W; }
        if (p.x < -20) p.x = W + 20;
        if (p.x > W + 20) p.x = -20;
        drawPetal(p);
      }

      for (const s of sparks) {
        s.phase += s.tw;
        s.y += s.vy;
        if (s.y < -10) { s.y = H + 10; s.x = Math.random() * W; }
        const alpha = 0.25 + 0.45 * (0.5 + 0.5 * Math.sin(s.phase));
        ctx.globalAlpha = alpha;
        ctx.fillStyle = '#E8D8B9';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(tick);
    };
    tick();

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(rafId);
      } else {
        running = true;
        tick();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [petalCount]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-20"
    />
  );
}
