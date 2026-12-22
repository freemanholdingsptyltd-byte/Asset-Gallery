import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

interface MagneticFlowSectionProps {
  theme: 'light' | 'dark';
}

export default function MagneticFlowSection({ theme }: MagneticFlowSectionProps) {
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const slashRef = useRef<HTMLDivElement | null>(null);
  const resetTimerRef = useRef<number | null>(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const runSlashSweep = () => {
    const slash = slashRef.current;
    if (!slash) return;
    slash.style.transition = 'none';
    slash.style.transform = 'translate3d(-140%, 0, 0) skewX(-20deg)';
    void slash.offsetWidth;
    slash.style.transition = 'transform 750ms cubic-bezier(0.16, 1, 0.3, 1)';
    slash.style.transform = 'translate3d(260%, 0, 0) skewX(-20deg)';
  };

  const handleBandEnter = () => {
    runSlashSweep();
  };

  const handleBandLeave = () => {
    const slash = slashRef.current;
    if (!slash) return;
    slash.style.transition = 'none';
    slash.style.transform = 'translate3d(-140%, 0, 0) skewX(-20deg)';
  };

  const handleButtonMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    const btn = buttonRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    btn.style.transform = `translate3d(${(dx * 0.18).toFixed(1)}px, ${(dy * 0.22).toFixed(1)}px, 0)`;
  };

  const handleButtonLeave = () => {
    const btn = buttonRef.current;
    if (!btn) return;
    btn.style.transform = 'translate3d(0, 0, 0)';
  };

  const handleButtonClick = () => {
    runSlashSweep();
    setTriggered(true);
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      setTriggered(false);
    }, 1600);
  };

  return (
    <section aria-labelledby="magnetic-heading">
      <div className="mb-4">
        <h2
          id="magnetic-heading"
          className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100"
        >
          Diagonal slash &amp; magnetic action
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Hover the band for a diagonal light sweep, then move across or click the button to test magnetic pull.
        </p>
      </div>

      <div
        onPointerEnter={handleBandEnter}
        onPointerLeave={handleBandLeave}
        className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white px-7 py-14 dark:border-slate-800 dark:bg-[#0d1526] sm:px-12 sm:py-16"
      >
        <img
          src={`/assets/svgs/${theme}/geo-section-orbital-backdrop.svg`}
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-80"
        />

        <div
          ref={slashRef}
          aria-hidden="true"
          style={{
            transform: 'translate3d(-140%, 0, 0) skewX(-20deg)',
          }}
          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-indigo-500/[0.12] to-transparent dark:via-blue-400/[0.16]"
        />

        <div className="relative z-10 flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div className="max-w-lg">
            <h3 className="text-2xl font-semibold tracking-tight text-slate-900 [text-wrap:balance] dark:text-slate-100">
              Restrained interactions that feel effortless
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Every transition runs strictly on transform and opacity so motion stays silky at 60fps across desktop and mobile.
            </p>
          </div>

          <button
            ref={buttonRef}
            type="button"
            onPointerMove={handleButtonMove}
            onPointerLeave={handleButtonLeave}
            onClick={handleButtonClick}
            className="group relative inline-flex min-h-12 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl bg-slate-900 px-6 py-3 text-sm font-medium text-white transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:bg-blue-600 dark:hover:bg-blue-500 dark:focus-visible:ring-offset-[#0d1526]"
          >
            {triggered ? (
              <>
                <Check className="h-4 w-4 text-emerald-300 dark:text-white" aria-hidden="true" />
                <span>Sweep replayed</span>
              </>
            ) : (
              <>
                <span>Replay sweep</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
