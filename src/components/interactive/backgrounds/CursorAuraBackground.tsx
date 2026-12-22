import { useEffect, useRef } from 'react';

interface BackgroundProps {
  theme: 'light' | 'dark';
}

export default function CursorAuraBackground({ theme }: BackgroundProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const orbPrimaryRef = useRef<HTMLDivElement | null>(null);
  const orbSecondaryRef = useRef<HTMLDivElement | null>(null);
  const gridHighlightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const target = { x: 50, y: 50 };
    const current = { x: 50, y: 50 };
    const trail = { x: 50, y: 50 };
    let rafId = 0;
    let active = false;

    const tick = () => {
      current.x += (target.x - current.x) * 0.08;
      current.y += (target.y - current.y) * 0.08;
      trail.x += (target.x - trail.x) * 0.04;
      trail.y += (target.y - trail.y) * 0.04;

      if (orbPrimaryRef.current) {
        orbPrimaryRef.current.style.transform = `translate3d(${current.x.toFixed(2)}%, ${current.y.toFixed(2)}%, 0) translate(-50%, -50%)`;
      }
      if (orbSecondaryRef.current) {
        orbSecondaryRef.current.style.transform = `translate3d(${(100 - trail.x * 0.65 - 15).toFixed(2)}%, ${(trail.y * 0.9).toFixed(2)}%, 0) translate(-50%, -50%)`;
      }
      if (gridHighlightRef.current) {
        const mask = `radial-gradient(280px circle at ${current.x.toFixed(1)}% ${current.y.toFixed(1)}%, black 0%, transparent 72%)`;
        gridHighlightRef.current.style.maskImage = mask;
        gridHighlightRef.current.style.webkitMaskImage = mask;
      }

      const settled =
        !active &&
        Math.abs(target.x - current.x) < 0.08 &&
        Math.abs(target.y - current.y) < 0.08 &&
        Math.abs(target.x - trail.x) < 0.08 &&
        Math.abs(target.y - trail.y) < 0.08;

      if (!settled) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const start = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const handleMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      target.x = ((event.clientX - rect.left) / rect.width) * 100;
      target.y = ((event.clientY - rect.top) / rect.height) * 100;
      active = true;
      start();
    };

    const handleLeave = () => {
      target.x = 50;
      target.y = 50;
      active = false;
      start();
    };

    container.addEventListener('pointermove', handleMove);
    container.addEventListener('pointerleave', handleLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      container.removeEventListener('pointermove', handleMove);
      container.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  const dotColor = theme === 'dark' ? 'rgba(129, 140, 248, 0.36)' : 'rgba(79, 70, 229, 0.28)';

  return (
    <article aria-labelledby="bg-aura-heading">
      <div className="mb-3 flex items-baseline justify-between gap-4">
        <h3
          id="bg-aura-heading"
          className="text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100"
        >
          Cursor aura mesh
        </h3>
        <span className="text-xs text-slate-500 dark:text-slate-400">Cursor</span>
      </div>

      <div
        ref={containerRef}
        className="relative flex min-h-[260px] w-full items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white px-6 py-12 dark:border-slate-800 dark:bg-[#0d1526] sm:min-h-[300px]"
      >
        <div
          ref={orbPrimaryRef}
          aria-hidden="true"
          style={{ transform: 'translate3d(50%, 50%, 0) translate(-50%, -50%)' }}
          className="pointer-events-none absolute left-0 top-0 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.18)_0%,rgba(79,70,229,0.06)_48%,transparent_72%)] will-change-transform dark:bg-[radial-gradient(circle,rgba(96,165,250,0.22)_0%,rgba(129,140,248,0.08)_48%,transparent_72%)]"
        />

        <div
          ref={orbSecondaryRef}
          aria-hidden="true"
          style={{ transform: 'translate3d(52.5%, 45%, 0) translate(-50%, -50%)' }}
          className="pointer-events-none absolute left-0 top-0 h-[300px] w-[300px] rounded-full bg-[radial-gradient(circle,rgba(79,70,229,0.13)_0%,transparent_70%)] will-change-transform dark:bg-[radial-gradient(circle,rgba(129,140,248,0.16)_0%,transparent_70%)]"
        />

        <div
          ref={gridHighlightRef}
          aria-hidden="true"
          style={{
            backgroundImage: `radial-gradient(${dotColor} 1.25px, transparent 1.25px)`,
            backgroundSize: '24px 24px',
            maskImage: 'radial-gradient(280px circle at 50% 50%, black 0%, transparent 72%)',
            WebkitMaskImage: 'radial-gradient(280px circle at 50% 50%, black 0%, transparent 72%)',
          }}
          className="pointer-events-none absolute inset-0"
        />

        <div className="pointer-events-none relative z-10 max-w-md text-center">
          <p className="text-xl font-semibold tracking-tight text-slate-900 [text-wrap:balance] dark:text-slate-100">
            Soft trailing glow with selective dot focus
          </p>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Follows the pointer with calm spring damping and drifts gently back to center on exit.
          </p>
        </div>
      </div>
    </article>
  );
}
