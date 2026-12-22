import { useRef } from 'react';
import BeforeAfterCompare from './BeforeAfterCompare';
import FavouriteButton from './FavouriteButton';
import FeatureShowcase, { type ShowcaseItem } from './FeatureShowcase';
import KineticHero from './KineticHero';
import LayerBlueprint, { type BlueprintLayer } from './LayerBlueprint';

interface ComponentsPageProps {
  theme: 'light' | 'dark';
  onOpenInteractive: () => void;
  isFavourite: (id: string) => boolean;
  onToggleFavourite: (id: string) => void;
}

export default function ComponentsPage({
  theme,
  onOpenInteractive,
  isFavourite,
  onToggleFavourite,
}: ComponentsPageProps) {
  const storyDeckRef = useRef<HTMLDivElement | null>(null);
  const items: ShowcaseItem[] = [
    {
      id: 'architecture',
      label: 'Scope',
      headline: 'Clear structure before code begins',
      summary:
        'Start with structured framing and fixed-price milestones so every page earns its place from day one.',
      caption: 'Stage 01 — Framing & layout structure',
      visualSrc: `/assets/svgs/${theme}/arch-offset-frame.svg`,
      visualAlt: 'Arch offset layout frame',
    },
    {
      id: 'responsive',
      label: 'Responsive',
      headline: 'One system for desktop and mobile',
      summary:
        'Layouts scale cleanly from wide screens to phones with no separate templates or awkward compromises.',
      caption: 'Stage 02 — Paired desktop & mobile proportions',
      visualSrc: `/assets/svgs/${theme}/twin-portal-pedestal.svg`,
      visualAlt: 'Desktop and mobile stage preview',
    },
    {
      id: 'automation',
      label: 'Automate',
      headline: 'Connected workflows behind the scenes',
      summary:
        'Forms, accounts, and handoffs route smoothly through maintainable paths that cut manual admin time.',
      caption: 'Stage 03 — Streamlined workflow routing',
      visualSrc: `/assets/svgs/${theme}/stepped-orthogonal-path.svg`,
      visualAlt: 'Rounded workflow connector path',
    },
    {
      id: 'elevation',
      label: 'Present',
      headline: 'Focused framing without visual noise',
      summary:
        'Restrained elevation, clean hairlines, and generous spacing let your message and photography lead.',
      caption: 'Stage 04 — Calm container elevation',
      visualSrc: `/assets/svgs/${theme}/tilted-elevation-stage.svg`,
      visualAlt: 'Stacked rounded elevation stage',
    },
  ];

  const blueprintLayers: BlueprintLayer[] = [
    {
      id: 'foundation',
      label: 'Foundation',
      role: 'Information structure & core tokens',
      headline: 'A predictable base every page shares',
      summary:
        'Consistent spacing, typography scales, and light/dark tokens keep new sections aligned without rewriting styles from scratch.',
      iconSrc: `/assets/svgs/${theme}/icon-layers-stack.svg`,
      iconAlt: 'Layered foundation icon',
      specs: [
        { term: 'Deliverable', detail: 'Token scale, grid rules, and reusable section frames' },
        { term: 'Benefit', detail: 'New pages ship faster while looking cohesive' },
      ],
    },
    {
      id: 'interface',
      label: 'Interface',
      role: 'Responsive layout from phone to desktop',
      headline: 'Designed for thumbs first, then wide screens',
      summary:
        'Controls, reading widths, and touch targets reflow cleanly so every section stays effortless to scan on small viewports.',
      iconSrc: `/assets/svgs/${theme}/icon-responsive-devices.svg`,
      iconAlt: 'Desktop and mobile devices icon',
      specs: [
        { term: 'Deliverable', detail: 'Mobile-first layouts with keyboard and focus states' },
        { term: 'Benefit', detail: 'Consistent clarity across phones, tablets, and laptops' },
      ],
    },
    {
      id: 'automation',
      label: 'Workflows',
      role: 'Lead capture, routing & updates',
      headline: 'Quiet automation that handles the handoffs',
      summary:
        'Enquiries, notifications, and content updates flow into the tools your team already uses instead of sitting in an inbox.',
      iconSrc: `/assets/svgs/${theme}/icon-gear-automation.svg`,
      iconAlt: 'Workflow automation gear icon',
      specs: [
        { term: 'Deliverable', detail: 'Validated forms, routing hooks, and clear alerts' },
        { term: 'Benefit', detail: 'Less manual follow-up after every launch' },
      ],
    },
    {
      id: 'outcomes',
      label: 'Performance',
      role: 'Fast loads & maintainable code',
      headline: 'Built to stay fast as the site grows',
      summary:
        'Lightweight markup, vector assets, and clean component boundaries protect page speed and keep ongoing edits straightforward.',
      iconSrc: `/assets/svgs/${theme}/icon-growth-trend.svg`,
      iconAlt: 'Growth trend icon',
      specs: [
        { term: 'Deliverable', detail: 'Optimised SVGs, lean bundles, and clean handoff' },
        { term: 'Benefit', detail: 'Lower maintenance overhead over time' },
      ],
    },
  ];

  return (
    <div className="space-y-12 pb-16">
      <KineticHero
        leadText="Your Custom Built"
        rollingWords={[
          'Access',
          'Automation',
          'Brand',
          'Client Portal',
          'Forms',
          'Micro-Tool',
          'Solution',
          'Text-Back',
          'Webhook',
          'Website',
        ]}
        description="Sydney-based partner to owners across Australia. We start with how your business actually runs, then recommend the fix that suits it."
        primaryCtaLabel="Start a project"
        secondaryCtaLabel="See our work"
        onPrimaryClick={onOpenInteractive}
        onSecondaryClick={() =>
          storyDeckRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
        headerAction={
          <FavouriteButton
            variant="labeled"
            name="Kinetic Hero"
            liked={isFavourite('component-kinetic-hero')}
            onToggle={() => onToggleFavourite('component-kinetic-hero')}
          />
        }
      />

      <div ref={storyDeckRef}>
        <FeatureShowcase
          kicker="Story deck"
          title="Present an idea step by step"
          items={items}
          ctaLabel="Explore interactive patterns"
          onCtaClick={onOpenInteractive}
          headerAction={
            <FavouriteButton
              variant="labeled"
              name="Story Deck"
              liked={isFavourite('component-feature-showcase')}
              onToggle={() => onToggleFavourite('component-feature-showcase')}
            />
          }
        />
      </div>

      <BeforeAfterCompare
        theme={theme}
        kicker="Split comparison"
        title="Show the difference in one gesture"
        description="Drag across or use left and right arrow keys to compare a crowded layout against a clean, structured rebuild."
        beforeLabel="Before"
        afterLabel="After"
        beforeCaption="Competing blocks, tight spacing"
        afterCaption="Balanced layout, clear focal path"
        headerAction={
          <FavouriteButton
            variant="labeled"
            name="Split Comparison"
            liked={isFavourite('component-before-after')}
            onToggle={() => onToggleFavourite('component-before-after')}
          />
        }
      />

      <LayerBlueprint
        theme={theme}
        kicker="Layer blueprint"
        title="Break down how the pieces fit together"
        description="Select a layer or switch to exploded view to inspect what sits beneath a finished website section."
        layers={blueprintLayers}
        ctaLabel="Explore interactive patterns"
        onCtaClick={onOpenInteractive}
        headerAction={
          <FavouriteButton
            variant="labeled"
            name="Layer Blueprint"
            liked={isFavourite('component-layer-blueprint')}
            onToggle={() => onToggleFavourite('component-layer-blueprint')}
          />
        }
      />
    </div>
  );
}
