import { useEffect, useRef } from 'react';

interface BackgroundProps {
  theme: 'light' | 'dark';
}

export default function ScrollHorizonBackground({ theme }: BackgroundProps) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const backWaveRef = useRef<SVGSVGElement | null>(null);
  const midWaveRef = useRef<SVGSVGElement | null>(null);
  const frontWaveRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const applyProgress = (progress: number) => {
      const p = Math.max(0, Math.min(1, progress));
      const centered = p - 0.5;

      if (backWaveRef.current) {
        backWaveRef.current.style.transform = `translate3d(${(centered * -48).toFixed(1)}px, ${(centered * -16).toFixed(1)}px, 0)`;
      }
      if (midWaveRef.current) {
        midWaveRef.current.style.transform = `translate3d(${(centered * 56).toFixed(1)}px, ${(centered * 10).toFixed(1)}px, 0)`;
      }
      if (frontWaveRef.current) {
        frontWaveRef.current.style.transform = `translate3d(${(centered * -30).toFixed(1)}px, ${(centered * 22).toFixed(1)}px, 0)`;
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

  return (
    <article aria-labelledby="bg-horizon-heading">
      <div className="mb-3 flex items-baseline justify-between gap-4">
        <h3
          id="bg-horizon-heading"
          className="text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100"
        >
          Scroll-shifted horizon waves
        </h3>
        <span className="text-xs text-slate-500 dark:text-slate-400">Scroll</span>
      </div>

      <div
        ref={sectionRef}
        className="relative flex min-h-[260px] w-full items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white px-6 py-12 dark:border-slate-800 dark:bg-[#0d1526] sm:min-h-[300px]"
      >
        <svg
          ref={backWaveRef}
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-4 -left-[8%] h-[58%] w-[116%] will-change-transform"
        >
          <path
            d="M0,96 C320,164 620,24 960,92 C1180,136 1320,84 1440,66 V220 H0 Z"
            fill={blue}
            fillOpacity={isDark ? 0.12 : 0.08}
          />
        </svg>

        <svg
          ref={midWaveRef}
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-6 -left-[8%] h-[52%] w-[116%] will-change-transform"
        >
          <path
            d="M0,118 C280,58 580,180 940,104 C1180,54 1330,116 1440,94 V220 H0 Z"
            fill={indigo}
            fillOpacity={isDark ? 0.16 : 0.1}
          />
        </svg>

        <svg
          ref={frontWaveRef}
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-8 -left-[8%] h-[42%] w-[116%] will-change-transform"
        >
          <path
            d="M0,134 C340,174 680,78 1060,128 C1240,152 1350,122 1440,112 V220 H0 Z"
            fill={blue}
            fillOpacity={isDark ? 0.18 : 0.12}
          />
        </svg>

        <div className="pointer-events-none relative z-10 max-w-md text-center">
          <p className="text-xl font-semibold tracking-tight text-slate-900 [text-wrap:balance] dark:text-slate-100">
            Layered parallax depth along the horizon
          </p>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Three translucent wave planes drift horizontally in opposing directions as you scroll.
          </p>
        </div>
      </div>
    </article>
  );
}
