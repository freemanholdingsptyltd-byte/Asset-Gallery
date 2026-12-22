import { useEffect, useRef } from 'react';

interface ScrollParallaxSectionProps {
  theme: 'light' | 'dark';
}

const STEPS = [
  {
    index: '01',
    title: 'Scope',
    body: 'Map user goals and clear technical milestones before a single line is written.',
  },
  {
    index: '02',
    title: 'Build',
    body: 'Deliver clean, responsive interfaces and dependable backend logic in tight iterations.',
  },
  {
    index: '03',
    title: 'Launch',
    body: 'Verify speed, accessibility, and edge cases across desktop and mobile ready for day one.',
  },
];

export default function ScrollParallaxSection({ theme }: ScrollParallaxSectionProps) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const slashRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const bgShapeRef = useRef<HTMLImageElement | null>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const applyProgress = (progress: number) => {
      const clamped = Math.max(0, Math.min(1, progress));

      if (slashRef.current) {
        const shift = -110 + clamped * 220;
        slashRef.current.style.transform = `translate3d(${shift.toFixed(1)}%, 0, 0) skewX(-18deg)`;
      }

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${Math.max(0.06, Math.min(1, clamped * 1.15)).toFixed(3)})`;
      }

      if (bgShapeRef.current) {
        const yOffset = (0.5 - clamped) * 64;
        bgShapeRef.current.style.transform = `translate3d(0, ${yOffset.toFixed(1)}px, 0)`;
      }

      stepRefs.current.forEach((node, idx) => {
        if (!node) return;
        const start = 0.08 + idx * 0.14;
        const local = Math.max(0, Math.min(1, (clamped - start) / 0.34));
        const eased = 1 - Math.pow(1 - local, 3);
        const y = (1 - eased) * 24;
        node.style.opacity = (0.28 + eased * 0.72).toFixed(3);
        node.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      });
    };

    if (prefersReducedMotion) {
      applyProgress(0.8);
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const viewportH = window.innerHeight || 900;
      const totalTravel = viewportH + rect.height;
      const traveled = viewportH - rect.top;
      applyProgress(traveled / totalTravel);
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

  return (
    <section aria-labelledby="scroll-heading">
      <div className="mb-4">
        <h2
          id="scroll-heading"
          className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100"
        >
          Scroll-linked slash &amp; reveal
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Scroll past this band to glide the diagonal sheen, parallax backdrop, and stepped progress track.
        </p>
      </div>

      <div
        ref={sectionRef}
        className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white px-7 py-12 dark:border-slate-800 dark:bg-[#0d1526] sm:px-10 sm:py-16"
      >
        <img
          ref={bgShapeRef}
          src={`/assets/svgs/${theme}/bg-soft-pebble.svg`}
          alt=""
          className="pointer-events-none absolute -right-12 -top-10 h-[320px] w-[440px] object-contain opacity-90 will-change-transform"
        />

        <div
          ref={slashRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-blue-500/[0.08] to-transparent will-change-transform dark:via-blue-400/[0.11]"
        />

        <div className="relative z-10">
          <div className="mb-8 h-1 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              ref={progressRef}
              className="h-full origin-left rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 will-change-transform dark:from-blue-400 dark:to-indigo-400"
            />
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {STEPS.map((step, index) => (
              <div
                key={step.index}
                ref={(node) => {
                  stepRefs.current[index] = node;
                }}
                className="will-change-transform"
              >
                <span className="font-mono text-xs font-medium tabular-nums text-blue-600 dark:text-blue-400">
                  {step.index}.
                </span>
                <h3 className="mt-2 text-base font-semibold text-slate-900 dark:text-slate-100">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
