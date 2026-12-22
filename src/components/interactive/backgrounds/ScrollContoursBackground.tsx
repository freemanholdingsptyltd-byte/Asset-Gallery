import { useEffect, useRef } from 'react';

interface BackgroundProps {
  theme: 'light' | 'dark';
}

export default function ScrollContoursBackground({ theme }: BackgroundProps) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const ringRefs = useRef<(SVGEllipseElement | null)[]>([]);
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const applyProgress = (progress: number) => {
      const p = Math.max(0, Math.min(1, progress));
      const centered = p - 0.5;

      ringRefs.current.forEach((ring, idx) => {
        if (!ring) return;
        const scale = 0.9 + p * (0.14 + idx * 0.045);
        const rotate = centered * (idx % 2 === 0 ? 12 : -10);
        ring.style.transform = `rotate(${rotate.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      });

      if (glowRef.current) {
        const glowScale = 0.88 + p * 0.28;
        glowRef.current.style.transform = `scale(${glowScale.toFixed(3)})`;
        glowRef.current.style.opacity = (0.55 + (1 - Math.abs(centered) * 2) * 0.45).toFixed(2);
      }
    };

    if (prefersReducedMotion) {
      applyProgress(0.5);
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const traveled = vh - rect.top;
      const total = vh + rect.height;
      applyProgress(traveled / total);
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  const isDark = theme === 'dark';
  const blue = isDark ? '#60a5fa' : '#3b82f6';
  const indigo = isDark ? '#818cf8' : '#4f46e5';

  const rings = [
    { rx: 190, ry: 82, stroke: blue, opacity: isDark ? 0.24 : 0.18, dash: '' },
    { rx: 300, ry: 122, stroke: indigo, opacity: isDark ? 0.22 : 0.16, dash: '8 10' },
    { rx: 410, ry: 162, stroke: blue, opacity: isDark ? 0.18 : 0.13, dash: '' },
    { rx: 520, ry: 202, stroke: indigo, opacity: isDark ? 0.14 : 0.1, dash: '' },
  ];

  return (
    <article aria-labelledby="bg-contours-heading">
      <div className="mb-3 flex items-baseline justify-between gap-4">
        <h3
          id="bg-contours-heading"
          className="text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100"
        >
          Scroll radial contours
        </h3>
        <span className="text-xs text-slate-500 dark:text-slate-400">Scroll</span>
      </div>

      <div
        ref={sectionRef}
        className="relative flex min-h-[260px] w-full items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white px-6 py-12 dark:border-slate-800 dark:bg-[#0d1526] sm:min-h-[300px]"
      >
        <div
          ref={glowRef}
          aria-hidden="true"
          className="pointer-events-none absolute h-[260px] w-[540px] rounded-full bg-[radial-gradient(ellipse,rgba(59,130,246,0.13)_0%,rgba(79,70,229,0.05)_52%,transparent_76%)] will-change-transform dark:bg-[radial-gradient(ellipse,rgba(96,165,250,0.18)_0%,rgba(129,140,248,0.07)_52%,transparent_76%)]"
        />

        <svg
          viewBox="0 0 1200 440"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          {rings.map((ring, idx) => (
            <ellipse
              key={ring.rx}
              ref={(node) => {
                ringRefs.current[idx] = node;
              }}
              cx="600"
              cy="220"
              rx={ring.rx}
              ry={ring.ry}
              stroke={ring.stroke}
              strokeOpacity={ring.opacity}
              strokeWidth="1.5"
              strokeDasharray={ring.dash || undefined}
              style={{ transformOrigin: '600px 220px' }}
              className="will-change-transform"
            />
          ))}
        </svg>

        <div className="pointer-events-none relative z-10 max-w-md text-center">
          <p className="text-xl font-semibold tracking-tight text-slate-900 [text-wrap:balance] dark:text-slate-100">
            Expanding elliptical orbits tied to scroll
          </p>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Gentle concentric rings widen and counter-rotate smoothly as the section moves through view.
          </p>
        </div>
      </div>
    </article>
  );
}
