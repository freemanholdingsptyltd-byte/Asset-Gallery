import { useEffect, useRef } from 'react';

interface BackgroundProps {
  theme: 'light' | 'dark';
}

interface DotNode {
  ox: number;
  oy: number;
  x: number;
  y: number;
  indigo: boolean;
}

export default function MagneticDotsBackground({ theme }: BackgroundProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef(theme);
  const staticRedrawRef = useRef<(() => void) | null>(null);
  themeRef.current = theme;

  useEffect(() => {
    staticRedrawRef.current?.();
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const spacing = 30;

    let width = 0;
    let height = 0;
    let dots: DotNode[] = [];
    let rafId = 0;
    const pointer = { x: -9999, y: -9999, active: false };

    const init = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = [];
      const offsetX = (width % spacing) / 2;
      const offsetY = (height % spacing) / 2;
      let row = 0;
      for (let y = offsetY + spacing / 2; y < height; y += spacing) {
        let col = 0;
        for (let x = offsetX + spacing / 2; x < width; x += spacing) {
          dots.push({ ox: x, oy: y, x, y, indigo: (row + col) % 3 === 0 });
          col++;
        }
        row++;
      }
    };

    const draw = () => {
      const isDark = themeRef.current === 'dark';
      const baseRgb = isDark ? '148, 163, 184' : '100, 116, 139';
      const blueRgb = isDark ? '96, 165, 250' : '59, 130, 246';
      const indigoRgb = isDark ? '129, 140, 248' : '79, 70, 229';
      const radius = 140;

      ctx.clearRect(0, 0, width, height);

      let moving = false;

      for (const dot of dots) {
        const dx = pointer.x - dot.ox;
        const dy = pointer.y - dot.oy;
        const dist = Math.hypot(dx, dy);
        const influence = pointer.active && dist < radius ? 1 - dist / radius : 0;

        let targetX = dot.ox;
        let targetY = dot.oy;

        if (!prefersReducedMotion && influence > 0 && dist > 0.01) {
          const push = influence * influence * 14;
          targetX = dot.ox - (dx / dist) * push;
          targetY = dot.oy - (dy / dist) * push;
        }

        if (prefersReducedMotion) {
          dot.x = dot.ox;
          dot.y = dot.oy;
        } else {
          dot.x += (targetX - dot.x) * 0.14;
          dot.y += (targetY - dot.y) * 0.14;
          if (Math.abs(targetX - dot.x) > 0.08 || Math.abs(targetY - dot.y) > 0.08) {
            moving = true;
          }
        }

        const r = 1.6 + influence * 2.2;
        const color = influence > 0.08 ? (dot.indigo ? indigoRgb : blueRgb) : baseRgb;
        const alpha = (isDark ? 0.18 : 0.16) + influence * (isDark ? 0.56 : 0.48);

        ctx.fillStyle = `rgba(${color}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (moving || pointer.active) {
        rafId = window.requestAnimationFrame(draw);
      } else {
        rafId = 0;
      }
    };

    const ensureLoop = () => {
      if (!rafId && !prefersReducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const handleMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
      if (prefersReducedMotion) draw();
      else ensureLoop();
    };

    const handleLeave = () => {
      pointer.active = false;
      if (prefersReducedMotion) draw();
      else ensureLoop();
    };

    init();
    draw();
    staticRedrawRef.current = () => {
      if (!rafId) draw();
    };

    const observer = new ResizeObserver(() => {
      init();
      draw();
    });
    observer.observe(container);

    container.addEventListener('pointermove', handleMove);
    container.addEventListener('pointerleave', handleLeave);

    return () => {
      staticRedrawRef.current = null;
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      container.removeEventListener('pointermove', handleMove);
      container.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  return (
    <article aria-labelledby="bg-magnetic-dots-heading">
      <div className="mb-3 flex items-baseline justify-between gap-4">
        <h3
          id="bg-magnetic-dots-heading"
          className="text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100"
        >
          Interactive magnetic dot field
        </h3>
        <span className="text-xs text-slate-500 dark:text-slate-400">Cursor</span>
      </div>

      <div
        ref={containerRef}
        className="relative flex min-h-[260px] w-full items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white px-6 py-12 dark:border-slate-800 dark:bg-[#0d1526] sm:min-h-[300px]"
      >
        <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" aria-hidden="true" />
        <div className="pointer-events-none relative z-10 max-w-md text-center">
          <p className="text-xl font-semibold tracking-tight text-slate-900 [text-wrap:balance] dark:text-slate-100">
            Gentle dot repulsion under the pointer
          </p>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Dots part cleanly, scale subtly, and shift into brand blue and indigo inside the cursor radius.
          </p>
        </div>
      </div>
    </article>
  );
}
