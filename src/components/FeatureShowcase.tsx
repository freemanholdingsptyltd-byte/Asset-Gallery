import { useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';

export interface ShowcaseItem {
  id: string;
  label: string;
  headline: string;
  summary: string;
  caption: string;
  visualSrc: string;
  visualAlt: string;
}

export interface FeatureShowcaseProps {
  kicker?: string;
  title: string;
  items: ShowcaseItem[];
  ctaLabel?: string;
  onCtaClick?: () => void;
  headerAction?: ReactNode;
}

export default function FeatureShowcase({
  kicker,
  title,
  items,
  ctaLabel,
  onCtaClick,
  headerAction,
}: FeatureShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeItem = items[activeIndex] ?? items[0];

  const step = (delta: number) => {
    setActiveIndex((current) => (current + delta + items.length) % items.length);
  };

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0d1526]">
      <div className="px-6 pt-7 pb-6 sm:px-10 sm:pt-10 lg:px-12">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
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
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            {headerAction}
            <div className="hidden items-center gap-2 lg:flex">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous step"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next step"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop horizontal chapter rail */}
        <div
          role="tablist"
          aria-label={title}
          className="mt-8 hidden border-t border-slate-200 lg:grid lg:grid-cols-4 dark:border-slate-800"
        >
          {items.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`deck-tab-${item.id}`}
                aria-selected={isActive}
                aria-controls={`deck-panel-${item.id}`}
                onClick={() => setActiveIndex(index)}
                className="relative flex min-h-12 cursor-pointer flex-col items-start gap-1 py-4 pr-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -top-px h-[2px] transition-colors duration-200 ${
                    isActive ? 'bg-blue-600 dark:bg-blue-400' : 'bg-transparent'
                  }`}
                />
                <span
                  className={`font-mono text-xs tabular-nums transition-colors duration-200 ${
                    isActive
                      ? 'text-blue-600 dark:text-blue-400'
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span
                  className={`text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-slate-950 dark:text-white'
                      : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop unified split stage */}
      <div className="hidden border-t border-slate-200 lg:grid lg:grid-cols-12 dark:border-slate-800">
        <div className="flex flex-col justify-between p-12 lg:col-span-5">
          <div>
            <p className="font-mono text-xs tabular-nums text-slate-400 dark:text-slate-500">
              {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </p>
            <h3 className="mt-4 text-xl font-semibold tracking-tight text-slate-900 [text-wrap:balance] dark:text-slate-100">
              {activeItem.headline}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {activeItem.summary}
            </p>
          </div>

          <div className="mt-10 flex items-center justify-between gap-4 border-t border-slate-200/80 pt-5 dark:border-slate-800">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {activeItem.caption}
            </span>
            {ctaLabel && (
              <button
                type="button"
                onClick={onCtaClick}
                className="group inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap text-xs font-medium text-slate-900 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded dark:text-slate-100 dark:hover:text-blue-400"
              >
                <span>{ctaLabel}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            )}
          </div>
        </div>

        <div className="relative flex min-h-[380px] items-center justify-center border-l border-slate-200 bg-slate-50 p-12 lg:col-span-7 dark:border-slate-800 dark:bg-[#0b1120]">
          {items.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <div
                key={item.id}
                id={`deck-panel-${item.id}`}
                role="tabpanel"
                aria-labelledby={`deck-tab-${item.id}`}
                aria-hidden={!isActive}
                className={`absolute inset-0 flex items-center justify-center p-12 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isActive
                    ? 'translate-y-0 opacity-100'
                    : 'pointer-events-none translate-y-2 opacity-0'
                }`}
              >
                <img
                  src={item.visualSrc}
                  alt={item.visualAlt}
                  className="h-full max-h-[300px] w-full max-w-lg object-contain"
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile inline accordion: visual opens right beside its summary */}
      <div className="border-t border-slate-200 lg:hidden dark:border-slate-800">
        {items.map((item, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={item.id}
              className="border-b border-slate-200 last:border-b-0 dark:border-slate-800"
            >
              <button
                type="button"
                aria-expanded={isActive}
                onClick={() => setActiveIndex(index)}
                className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500 sm:px-10"
              >
                <div className="flex items-baseline gap-3">
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      isActive
                        ? 'text-blue-600 dark:text-blue-400'
                        : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`text-sm font-medium ${
                      isActive
                        ? 'text-slate-950 dark:text-white'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                    isActive ? 'rotate-180 text-blue-600 dark:text-blue-400' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isActive && (
                <div className="px-6 pb-6 sm:px-10">
                  <div className="flex aspect-[4/3] w-full items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-[#0b1120]">
                    <img
                      src={item.visualSrc}
                      alt={item.visualAlt}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-slate-100">
                    {item.headline}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.summary}
                  </p>
                  <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                    {item.caption}
                  </p>
                </div>
              )}
            </div>
          );
        })}

        {ctaLabel && (
          <div className="border-t border-slate-200 px-6 py-4 sm:px-10 dark:border-slate-800">
            <button
              type="button"
              onClick={onCtaClick}
              className="group inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm font-medium text-slate-900 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded dark:text-slate-100 dark:hover:text-blue-400"
            >
              <span>{ctaLabel}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
