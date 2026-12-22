import { useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Layers } from 'lucide-react';

export interface BlueprintLayer {
  id: string;
  label: string;
  role: string;
  headline: string;
  summary: string;
  iconSrc: string;
  iconAlt: string;
  specs: Array<{
    term: string;
    detail: string;
  }>;
}

export interface LayerBlueprintProps {
  theme: 'light' | 'dark';
  kicker?: string;
  title: string;
  description: string;
  layers: BlueprintLayer[];
  ctaLabel?: string;
  onCtaClick?: () => void;
  headerAction?: ReactNode;
}

export default function LayerBlueprint({
  theme,
  kicker,
  title,
  description,
  layers,
  ctaLabel,
  onCtaClick,
  headerAction,
}: LayerBlueprintProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [exploded, setExploded] = useState(false);

  const activeLayer = layers[activeIndex] ?? layers[0];

  const step = (delta: number) => {
    setActiveIndex((current) => (current + delta + layers.length) % layers.length);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault();
      step(1);
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault();
      step(-1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setActiveIndex(layers.length - 1);
    }
  };

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0d1526]">
      <div className="px-6 pt-7 pb-6 sm:px-10 sm:pt-10 lg:px-12">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            {kicker && (
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                {kicker}
              </p>
            )}
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 [text-wrap:balance] dark:text-slate-100 sm:text-3xl">
              {title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
            {headerAction}
            <button
              type="button"
              aria-pressed={exploded}
              onClick={() => setExploded((value) => !value)}
              className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-700 dark:bg-[#0b1120] dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <Layers className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              <span>{exploded ? 'Stack layers' : 'Explode view'}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200 lg:grid lg:grid-cols-12 dark:border-slate-800">
        {/* Interactive stacked layer canvas */}
        <div className="relative flex items-center justify-center overflow-hidden bg-slate-50 px-5 py-8 sm:px-10 sm:py-12 lg:col-span-6 lg:border-r lg:border-slate-200 lg:px-12 lg:py-14 dark:bg-[#0b1120] dark:lg:border-slate-800">
          <img
            src={`/assets/svgs/${theme}/geo-section-orbital-backdrop.svg`}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55 dark:opacity-40"
          />

          <div
            role="tablist"
            aria-label={title}
            aria-orientation="vertical"
            onKeyDown={handleKeyDown}
            className={`relative z-10 flex w-full max-w-md flex-col transition-[gap] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
              exploded ? 'gap-4 sm:gap-5' : 'gap-2'
            }`}
          >
            {exploded && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-6 left-[35px] top-6 w-px bg-slate-300/90 sm:left-[39px] dark:bg-slate-700"
              />
            )}

            {layers.map((layer, index) => {
              const isActive = index === activeIndex;
              const offsetClass = isActive
                ? 'lg:translate-x-2 border-blue-500/80 bg-white shadow-sm dark:border-blue-400/80 dark:bg-[#111c33]'
                : 'border-slate-200/90 bg-white/85 hover:border-slate-300 hover:bg-white dark:border-slate-800 dark:bg-[#0f172a]/85 dark:hover:border-slate-700 dark:hover:bg-[#111c33]';

              return (
                <button
                  key={layer.id}
                  type="button"
                  role="tab"
                  id={`blueprint-tab-${layer.id}`}
                  aria-selected={isActive}
                  aria-controls={`blueprint-panel-${layer.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveIndex(index)}
                  className={`relative flex min-h-14 w-full cursor-pointer items-center gap-4 rounded-xl border px-4 py-3 text-left transition-[transform,border-color,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 motion-reduce:transform-none motion-reduce:transition-none sm:px-5 sm:py-3.5 ${offsetClass}`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors duration-200 ${
                      isActive
                        ? 'border-blue-200 bg-blue-50 dark:border-blue-500/30 dark:bg-blue-500/10'
                        : 'border-slate-200 bg-slate-50 dark:border-slate-700/80 dark:bg-slate-900'
                    }`}
                  >
                    <img
                      src={layer.iconSrc}
                      alt=""
                      aria-hidden="true"
                      className="h-5 w-5 object-contain"
                    />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <span
                        className={`truncate text-sm font-semibold transition-colors ${
                          isActive
                            ? 'text-slate-950 dark:text-white'
                            : 'text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {layer.label}
                      </span>
                      <span
                        className={`shrink-0 font-mono text-xs tabular-nums transition-colors ${
                          isActive
                            ? 'text-blue-600 dark:text-blue-400'
                            : 'text-slate-400 dark:text-slate-500'
                        }`}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                        exploded || isActive
                          ? 'mt-0.5 grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <p className="overflow-hidden truncate text-xs text-slate-500 dark:text-slate-400">
                        {layer.role}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Detail readout panel */}
        <div
          id={`blueprint-panel-${activeLayer.id}`}
          role="tabpanel"
          aria-labelledby={`blueprint-tab-${activeLayer.id}`}
          className="flex flex-col justify-between border-t border-slate-200 p-6 sm:p-10 lg:col-span-6 lg:border-t-0 lg:p-12 dark:border-slate-800"
        >
          <div>
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src={activeLayer.iconSrc}
                  alt={activeLayer.iconAlt}
                  className="h-6 w-6 shrink-0 object-contain"
                />
                <span className="font-mono text-xs tabular-nums text-slate-400 dark:text-slate-500">
                  Layer {String(activeIndex + 1).padStart(2, '0')} / {String(layers.length).padStart(2, '0')}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous layer"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next layer"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                >
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <h3 className="mt-6 text-xl font-semibold tracking-tight text-slate-900 [text-wrap:balance] dark:text-slate-100 sm:text-2xl">
              {activeLayer.headline}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {activeLayer.summary}
            </p>

            <dl className="mt-8 divide-y divide-slate-200/80 border-t border-b border-slate-200/80 dark:divide-slate-800 dark:border-slate-800">
              {activeLayer.specs.map((spec) => (
                <div
                  key={spec.term}
                  className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4"
                >
                  <dt className="text-xs font-medium text-slate-500 dark:text-slate-400 sm:col-span-4">
                    {spec.term}
                  </dt>
                  <dd className="text-sm text-slate-900 dark:text-slate-100 sm:col-span-8">
                    {spec.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {ctaLabel && (
            <div className="mt-8 flex items-center justify-between gap-4">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Use arrow keys or tap any layer
              </span>
              <button
                type="button"
                onClick={onCtaClick}
                className="group inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded text-xs font-medium text-slate-900 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:text-slate-100 dark:hover:text-blue-400"
              >
                <span>{ctaLabel}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
