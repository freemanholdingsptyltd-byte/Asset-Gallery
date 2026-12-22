import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';

export interface KineticHeroProps {
  leadText?: string;
  rollingWords?: string[];
  description?: string;
  primaryCtaLabel?: string;
  secondaryCtaLabel?: string;
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
  headerAction?: ReactNode;
}

const DEFAULT_WORDS = [
  'Access',
  'Automation',
  'Brand',
  'Client portal',
  'Forms',
  'micro-tool',
  'Solution',
  'Text-back',
  'Webhook',
  'Website',
];

export default function KineticHero({
  leadText = 'Your custom built',
  rollingWords = DEFAULT_WORDS,
  description = 'Websites, automations and custom apps for small businesses',
  primaryCtaLabel = 'Start a project',
  secondaryCtaLabel = 'See our work',
  onPrimaryClick,
  onSecondaryClick,
  headerAction,
}: KineticHeroProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const heroSurfaceRef = useRef<HTMLDivElement | null>(null);
  const [wordState, setWordState] = useState<{ active: number; prev: number | null }>({
    active: 0,
    prev: null,
  });
  const [paused, setPaused] = useState(false);

  // Respect prefers-reduced-motion
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Downward rolling word interval
  useEffect(() => {
    if (reducedMotion || paused || rollingWords.length <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      setWordState((current) => ({
        prev: current.active,
        active: (current.active + 1) % rollingWords.length,
      }));
    }, 2400);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion, rollingWords.length]);

  // Scroll-linked scale-down that reveals the next section's background colour
  useEffect(() => {
    const wrapper = wrapperRef.current;
    const surface = heroSurfaceRef.current;
    if (!wrapper || !surface) return;

    if (reducedMotion) {
      surface.style.transform = '';
      surface.style.borderRadius = '';
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = wrapper.getBoundingClientRect();
      const scrollDistance = Math.max(rect.height * 0.85, 360);
      const raw = (96 - rect.top) / scrollDistance;
      const progress = Math.max(0, Math.min(1, raw));

      const eased = 1 - Math.pow(1 - progress, 2);
      const scale = 1 - eased * 0.085;
      const translateY = eased * 18;
      const radius = 16 + eased * 18;

      surface.style.transform = `scale(${scale.toFixed(4)}) translate3d(0, ${translateY.toFixed(2)}px, 0)`;
      surface.style.borderRadius = `${radius.toFixed(1)}px`;
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={wrapperRef}
      className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-100 via-blue-50 to-slate-200 p-0 dark:from-indigo-950/80 dark:via-[#101a36] dark:to-[#070b15]"
    >
      {/* Revealed next-section colour band framing the hero as it scales down */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-center pb-3 text-[11px] font-medium tracking-wide text-indigo-700/60 dark:text-indigo-300/50"
      >
        Next section surface revealed on scroll
      </div>

      {/* Hero surface that physically shrinks on scroll */}
      <section
        ref={heroSurfaceRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative origin-center overflow-hidden rounded-2xl border border-slate-200 bg-white will-change-transform dark:border-slate-800 dark:bg-[#0d1526]"
      >
        {/* Save button quietly anchored top-right so typography stays centered */}
        {headerAction && (
          <div className="absolute right-5 top-5 z-20 sm:right-8 sm:top-7">
            {headerAction}
          </div>
        )}

        {/* Centered content */}
        <div className="relative z-10 flex flex-col items-center px-6 py-24 text-center sm:px-10 sm:py-28 lg:px-14 lg:py-32">
          <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-slate-950 [text-wrap:balance] sm:text-5xl lg:text-6xl lg:leading-[1.08] dark:text-white">
            <span className="block">{leadText}</span>
            <span
              className="relative mt-1 inline-grid overflow-hidden px-2 pb-1 align-bottom sm:mt-2"
              aria-live="polite"
            >
              {/* Invisible width reserve so layout never shifts between words */}
              {rollingWords.map((word) => (
                <span
                  key={`sizer-${word}`}
                  aria-hidden="true"
                  className="invisible col-start-1 row-start-1 whitespace-nowrap"
                >
                  {word}
                </span>
              ))}

              {/* Animated downward-scrolling words with optical motion blur */}
              {rollingWords.map((word, index) => {
                const isActive = index === wordState.active;
                const isExiting = index === wordState.prev && !isActive;

                let stateClasses = '-translate-y-[115%] opacity-0 blur-[7px]';
                let transitionClasses = 'transition-none';

                if (isActive) {
                  stateClasses = 'translate-y-0 opacity-100 blur-0';
                  transitionClasses = reducedMotion
                    ? 'transition-none'
                    : 'transition-[transform,opacity,filter] duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)]';
                } else if (isExiting) {
                  stateClasses = 'translate-y-[115%] opacity-0 blur-[7px]';
                  transitionClasses = reducedMotion
                    ? 'transition-none'
                    : 'transition-[transform,opacity,filter] duration-[560ms] ease-[cubic-bezier(0.4,0,0.2,1)]';
                }

                return (
                  <span
                    key={word}
                    aria-hidden={!isActive}
                    className={`col-start-1 row-start-1 whitespace-nowrap bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent will-change-[transform,opacity,filter] dark:from-blue-400 dark:to-indigo-400 ${stateClasses} ${transitionClasses}`}
                  >
                    {word}
                  </span>
                );
              })}
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            {description}
          </p>

          {/* Clean primary button + quiet colour-shifting text link */}
          <div className="mt-9 flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-7">
            <button
              type="button"
              onClick={onPrimaryClick}
              className="group inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-slate-950 px-6 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-blue-600 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:bg-white dark:text-slate-950 dark:hover:bg-blue-400 dark:focus-visible:ring-offset-[#0d1526]"
            >
              <span>{primaryCtaLabel}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={onSecondaryClick}
              className="cursor-pointer py-2 text-sm font-medium text-slate-600 transition-colors duration-200 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded dark:text-slate-400 dark:hover:text-blue-400"
            >
              {secondaryCtaLabel}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
