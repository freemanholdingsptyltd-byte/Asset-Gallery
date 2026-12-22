import { useRef } from 'react';

interface SpotlightCardsSectionProps {
  theme: 'light' | 'dark';
}

const FEATURES = [
  {
    icon: 'icon-code-brackets',
    title: 'Websites',
    body: 'Fast, responsive builds crafted for clarity, clean typography, and smooth interaction on every screen.',
  },
  {
    icon: 'icon-layers-stack',
    title: 'Web applications',
    body: 'Thoughtful full-stack interfaces with calm navigation, clear hierarchy, and dependable speed.',
  },
  {
    icon: 'icon-gear-automation',
    title: 'Workflow automations',
    body: 'Connected tools and quiet background flows that cut manual steps without adding complexity.',
  },
];

export default function SpotlightCardsSection({ theme }: SpotlightCardsSectionProps) {
  const gridRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const isDark = theme === 'dark';
    const glowColor = isDark ? 'rgba(96, 165, 250, 0.14)' : 'rgba(59, 130, 246, 0.10)';
    const borderGlow = isDark ? 'rgba(129, 140, 248, 0.55)' : 'rgba(79, 70, 229, 0.35)';

    for (const card of cardRefs.current) {
      if (!card) continue;
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const surfaceLayer = card.querySelector<HTMLDivElement>('[data-spotlight-surface]');
      const borderLayer = card.querySelector<HTMLDivElement>('[data-spotlight-border]');

      if (surfaceLayer) {
        surfaceLayer.style.background = `radial-gradient(320px circle at ${x}px ${y}px, ${glowColor}, transparent 65%)`;
        surfaceLayer.style.opacity = '1';
      }
      if (borderLayer) {
        borderLayer.style.background = `radial-gradient(240px circle at ${x}px ${y}px, ${borderGlow}, transparent 60%)`;
        borderLayer.style.opacity = '1';
      }
    }
  };

  const handlePointerLeave = () => {
    for (const card of cardRefs.current) {
      if (!card) continue;
      const surfaceLayer = card.querySelector<HTMLDivElement>('[data-spotlight-surface]');
      const borderLayer = card.querySelector<HTMLDivElement>('[data-spotlight-border]');
      if (surfaceLayer) surfaceLayer.style.opacity = '0';
      if (borderLayer) borderLayer.style.opacity = '0';
    }
  };

  return (
    <section aria-labelledby="spotlight-heading">
      <div className="mb-4">
        <h2
          id="spotlight-heading"
          className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100"
        >
          Cursor-tracking spotlight cards
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Hover across the row to illuminate each card surface and hairline border together.
        </p>
      </div>

      <div
        ref={gridRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="grid grid-cols-1 gap-5 md:grid-cols-3"
      >
        {FEATURES.map((feature, index) => (
          <div
            key={feature.title}
            ref={(node) => {
              cardRefs.current[index] = node;
            }}
            className="relative overflow-hidden rounded-2xl bg-slate-200 p-[1px] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 dark:bg-slate-800"
          >
            <div
              data-spotlight-border
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
            />
            <div className="relative flex h-full flex-col rounded-[15px] bg-white p-7 dark:bg-[#0d1526]">
              <div
                data-spotlight-surface
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
              />
              <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-2 dark:border-slate-700/80 dark:bg-slate-900">
                <img
                  src={`/assets/svgs/${theme}/${feature.icon}.svg`}
                  alt=""
                  className="h-full w-full object-contain"
                />
              </div>
              <h3 className="relative z-10 mt-6 text-base font-semibold text-slate-900 dark:text-slate-100">
                {feature.title}
              </h3>
              <p className="relative z-10 mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {feature.body}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
