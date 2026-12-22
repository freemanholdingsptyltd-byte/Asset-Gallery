import type { ReactNode } from 'react';
import FavouriteButton from './FavouriteButton';
import MagneticFlowSection from './interactive/MagneticFlowSection';
import ParticlesSection from './interactive/ParticlesSection';
import ScrollParallaxSection from './interactive/ScrollParallaxSection';
import SpotlightCardsSection from './interactive/SpotlightCardsSection';
import TiltPreviewSection from './interactive/TiltPreviewSection';
import CursorAuraBackground from './interactive/backgrounds/CursorAuraBackground';
import InteractiveGridBackground from './interactive/backgrounds/InteractiveGridBackground';
import MagneticDotsBackground from './interactive/backgrounds/MagneticDotsBackground';
import ScrollContoursBackground from './interactive/backgrounds/ScrollContoursBackground';
import ScrollHorizonBackground from './interactive/backgrounds/ScrollHorizonBackground';

interface InteractivePageProps {
  theme: 'light' | 'dark';
  isFavourite: (id: string) => boolean;
  onToggleFavourite: (id: string) => void;
}

function InteractiveFrame({
  id,
  label,
  liked,
  onToggle,
  children,
}: {
  id: string;
  label: string;
  liked: boolean;
  onToggle: (id: string) => void;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-4 px-1">
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          {label}
        </span>
        <FavouriteButton
          variant="labeled"
          name={label}
          liked={liked}
          onToggle={() => onToggle(id)}
        />
      </div>
      {children}
    </div>
  );
}

export default function InteractivePage({
  theme,
  isFavourite,
  onToggleFavourite,
}: InteractivePageProps) {
  return (
    <div className="space-y-14 pb-16">
      <div className="max-w-2xl">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 [text-wrap:balance] dark:text-slate-100 sm:text-3xl">
          Interactive &amp; motion sections
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Subtle Modern SaaS interaction patterns designed to pair directly with the SVG library on both light and dark surfaces.
        </p>
      </div>

      <InteractiveFrame
        id="interactive-particles"
        label="Particles Section"
        liked={isFavourite('interactive-particles')}
        onToggle={onToggleFavourite}
      >
        <ParticlesSection theme={theme} />
      </InteractiveFrame>

      <InteractiveFrame
        id="interactive-spotlight-cards"
        label="Spotlight Cards"
        liked={isFavourite('interactive-spotlight-cards')}
        onToggle={onToggleFavourite}
      >
        <SpotlightCardsSection theme={theme} />
      </InteractiveFrame>

      <InteractiveFrame
        id="interactive-tilt-preview"
        label="Tilt Preview"
        liked={isFavourite('interactive-tilt-preview')}
        onToggle={onToggleFavourite}
      >
        <TiltPreviewSection theme={theme} />
      </InteractiveFrame>

      <InteractiveFrame
        id="interactive-scroll-parallax"
        label="Scroll Parallax"
        liked={isFavourite('interactive-scroll-parallax')}
        onToggle={onToggleFavourite}
      >
        <ScrollParallaxSection theme={theme} />
      </InteractiveFrame>

      <InteractiveFrame
        id="interactive-magnetic-flow"
        label="Magnetic Flow"
        liked={isFavourite('interactive-magnetic-flow')}
        onToggle={onToggleFavourite}
      >
        <MagneticFlowSection theme={theme} />
      </InteractiveFrame>

      <div className="border-t border-slate-200 pt-14 dark:border-slate-800">
        <div className="mb-10 max-w-2xl">
          <h2 className="text-xl font-semibold tracking-tight text-slate-900 [text-wrap:balance] dark:text-slate-100 sm:text-2xl">
            Interactive section backgrounds
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Five subtle full-width backgrounds that respond smoothly to cursor movement or page scroll while keeping foreground text clear.
          </p>
        </div>

        <div className="space-y-12">
          <InteractiveFrame
            id="bg-interactive-cursor-aura"
            label="Cursor Aura Background"
            liked={isFavourite('bg-interactive-cursor-aura')}
            onToggle={onToggleFavourite}
          >
            <CursorAuraBackground theme={theme} />
          </InteractiveFrame>

          <InteractiveFrame
            id="bg-interactive-grid"
            label="Interactive Grid Background"
            liked={isFavourite('bg-interactive-grid')}
            onToggle={onToggleFavourite}
          >
            <InteractiveGridBackground theme={theme} />
          </InteractiveFrame>

          <InteractiveFrame
            id="bg-interactive-scroll-horizon"
            label="Scroll Horizon Background"
            liked={isFavourite('bg-interactive-scroll-horizon')}
            onToggle={onToggleFavourite}
          >
            <ScrollHorizonBackground theme={theme} />
          </InteractiveFrame>

          <InteractiveFrame
            id="bg-interactive-magnetic-dots"
            label="Magnetic Dots Background"
            liked={isFavourite('bg-interactive-magnetic-dots')}
            onToggle={onToggleFavourite}
          >
            <MagneticDotsBackground theme={theme} />
          </InteractiveFrame>

          <InteractiveFrame
            id="bg-interactive-scroll-contours"
            label="Scroll Contours Background"
            liked={isFavourite('bg-interactive-scroll-contours')}
            onToggle={onToggleFavourite}
          >
            <ScrollContoursBackground theme={theme} />
          </InteractiveFrame>
        </div>
      </div>
    </div>
  );
}
