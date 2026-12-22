import { useRef, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface BeforeAfterCompareProps {
  theme: 'light' | 'dark';
  kicker?: string;
  title: string;
  description: string;
  beforeLabel: string;
  afterLabel: string;
  beforeCaption: string;
  afterCaption: string;
  initialPosition?: number;
  headerAction?: ReactNode;
}

export default function BeforeAfterCompare({
  theme,
  kicker,
  title,
  description,
  beforeLabel,
  afterLabel,
  beforeCaption,
  afterCaption,
  initialPosition = 50,
  headerAction,
}: BeforeAfterCompareProps) {
  const [position, setPosition] = useState(initialPosition);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(8, Math.min(92, raw)));
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    updateFromClientX(event.clientX);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(event.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setPosition((current) => Math.max(8, current - 5));
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      setPosition((current) => Math.min(92, current + 5));
    }
  };

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0d1526]">
      <div className="px-6 pt-7 pb-6 sm:px-10 sm:pt-10 lg:px-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <div className="flex items-center justify-between gap-4 sm:justify-start">
              {kicker && (
                <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                  {kicker}
                </p>
              )}
              {headerAction && <div className="sm:hidden">{headerAction}</div>}
            </div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 [text-wrap:balance] dark:text-slate-100 sm:text-3xl">
              {title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {description}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <span className="font-mono text-xs tabular-nums text-slate-400 dark:text-slate-500">
              {Math.round(position)}% split
            </span>
            {headerAction && <div className="hidden sm:block">{headerAction}</div>}
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200 dark:border-slate-800">
        <div
          ref={frameRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          role="slider"
          tabIndex={0}
          aria-label="Compare before and after layout"
          aria-valuemin={8}
          aria-valuemax={92}
          aria-valuenow={Math.round(position)}
          className="relative min-h-[340px] w-full cursor-ew-resize touch-none select-none overflow-hidden bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 sm:min-h-0 sm:aspect-[16/9] lg:aspect-[16/7] dark:bg-[#080d1a]"
        >
          {/* After layer (base, clean modern layout) */}
          <div className="absolute inset-0 flex items-center justify-center bg-slate-50 px-6 py-12 dark:bg-[#0b1120] sm:p-14">
            <img
              src={`/assets/svgs/${theme}/geo-faded-dot-grid.svg`}
              alt=""
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-70"
            />
            <div className="relative z-10 flex w-full max-w-2xl flex-col items-center justify-center gap-4 sm:flex-row sm:gap-10">
              <img
                src={`/assets/svgs/${theme}/twin-portal-pedestal.svg`}
                alt=""
                className="h-28 w-44 shrink-0 object-contain sm:h-44 sm:w-60"
              />
              <div className="max-w-xs text-center sm:text-left">
                <p className="text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-lg">
                  Clear hierarchy, room to breathe
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:mt-2 sm:text-sm">
                  Purposeful visual rhythm makes every section easy to scan on desktop and phone.
                </p>
              </div>
            </div>
            <span className="pointer-events-none absolute right-4 top-4 text-xs font-medium text-blue-600 dark:text-blue-400 sm:right-6 sm:top-5">
              {afterLabel}
            </span>
          </div>

          {/* Before layer (clipped overlay) */}
          <div
            style={{ clipPath: `inset(0 ${(100 - position).toFixed(2)}% 0 0)` }}
            className="absolute inset-0 flex items-center justify-center bg-slate-200/80 px-6 py-12 dark:bg-slate-900 sm:p-14"
          >
            <div className="relative grid w-full max-w-2xl grid-cols-3 gap-2 opacity-75 sm:gap-3">
              <div className="col-span-2 h-10 rounded-md bg-slate-300 dark:bg-slate-700/80 sm:h-12" />
              <div className="h-10 rounded-md bg-slate-300/80 dark:bg-slate-700/60 sm:h-12" />
              <div className="h-20 rounded-md bg-slate-300/90 dark:bg-slate-700/70 sm:h-28" />
              <div className="h-20 rounded-md bg-slate-300/70 dark:bg-slate-700/50 sm:h-28" />
              <div className="h-20 rounded-md bg-slate-300/90 dark:bg-slate-700/70 sm:h-28" />
              <div className="col-span-3 h-7 rounded-md bg-slate-300/80 dark:bg-slate-700/60 sm:h-9" />
            </div>
            <span className="pointer-events-none absolute left-4 top-4 text-xs font-medium text-slate-600 dark:text-slate-400 sm:left-6 sm:top-5">
              {beforeLabel}
            </span>
          </div>

          {/* Clean hairline handle */}
          <div
            aria-hidden="true"
            style={{ left: `${position.toFixed(2)}%` }}
            className="pointer-events-none absolute inset-y-0 -translate-x-1/2"
          >
            <div className="h-full w-px bg-slate-900/30 dark:bg-white/40" />
            <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 shadow-sm dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100">
              <ChevronLeft className="h-3.5 w-3.5 -mr-0.5" />
              <ChevronRight className="h-3.5 w-3.5 -ml-0.5" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 divide-x divide-slate-200 border-t border-slate-200 text-xs text-slate-500 dark:divide-slate-800 dark:border-slate-800 dark:text-slate-400">
          <p className="px-6 py-4 sm:px-10">{beforeCaption}</p>
          <p className="px-6 py-4 text-right sm:px-10">{afterCaption}</p>
        </div>
      </div>
    </section>
  );
}
