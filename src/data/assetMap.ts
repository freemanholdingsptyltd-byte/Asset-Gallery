import { ASSET_CATEGORIES, SVG_ASSETS } from './assets';

export type CatalogItemType =
  | 'gallery'
  | 'icons'
  | 'dividers'
  | 'doodles'
  | 'backgrounds'
  | 'geometric'
  | 'component'
  | 'interactive'
  | 'interactive-bg';

export interface CatalogItem {
  id: string;
  name: string;
  description: string;
  type: CatalogItemType;
  categoryLabel: string;
  file: string;
  lightSrc?: string;
  darkSrc?: string;
  viewBox?: string;
}

export interface AssetMapEntry extends CatalogItem {
  liked: boolean;
}

/**
 * Add favourite asset/component IDs here so they stay pinned at the very top
 * of ASSET_MAP inside the codebase. You can copy the updated snippet directly
 * from the "Saved" tab in the app.
 */
export const INITIAL_FAVOURITE_IDS: readonly string[] = [];

const SVG_DESCRIPTIONS: Record<string, string> = {
  // Gallery
  'arch-offset-frame': 'Rounded arched frame with offset depth for feature highlights',
  'tilted-elevation-stage': 'Stacked rounded elevation cards for product or concept staging',
  'radial-spotlight-backdrop': 'Soft radial spotlight backdrop to focus attention on foreground copy',
  'twin-portal-pedestal': 'Paired desktop and mobile preview stage on a shared base',
  'stepped-orthogonal-path': 'Rounded stepped connector path for workflows and process steps',
  'accent-dot-ring': 'Bold hollow orange ring accent for open editorial spacing',
  'accent-dot-halo': 'Concentric green ring and center dot accent',
  'accent-dot-trio': 'Cluster of three graduated blue and indigo solid dots',
  'accent-plus-bold': 'Chunky yellow plus sign accent with soft corners',
  'accent-squiggly-wave': 'Rounded horizontal lavender squiggly wave line accent',
  'accent-cross-x': 'Bold tilted blue cross mark accent',
  'accent-triangle-tilt': 'Slightly tilted solid pink triangle accent',
  'accent-chevron-trail': 'Row of four rounded right-pointing lavender chevrons',
  // Icons
  'icon-code-brackets': 'Single-colour rounded code brackets icon for engineering topics',
  'icon-layers-stack': 'Single-colour layered stack icon for architecture and systems',
  'icon-responsive-devices': 'Single-colour desktop and mobile devices icon',
  'icon-gear-automation': 'Single-colour automation nodes and gear icon',
  'icon-growth-trend': 'Single-colour upward growth analytics trend icon',
  // Dividers
  'divider-soft-wave': 'Full-width single soft wave section divider',
  'divider-double-layered-wave': 'Full-width layered dual wave section divider',
  'divider-gentle-arch': 'Full-width gentle sweeping arch section divider',
  'divider-sweeping-curve': 'Full-width asymmetric sweeping curve section divider',
  'divider-triple-horizon': 'Full-width triple horizon layered section divider',
  // Doodles and accents
  'doodle-brush-underline': 'Soft tapered sweep underline accent for headline emphasis',
  'doodle-curved-arrow-right': 'Rounded curved pointer arrow guiding focus across a section',
  'doodle-loose-circle': 'Subtle open highlight ring for drawing attention to an element',
  'doodle-soft-blob-pair': 'Pair of calm organic soft blobs for quiet corner balance',
  'doodle-capsule-trio': 'Three stacked soft rounded capsule shapes',
  // Background shapes
  'bg-soft-pebble': 'Translucent soft pebble backdrop wash for cards or callouts',
  'bg-layered-organica': 'Twin layered organic background shapes with soft depth',
  'bg-soft-arch-backdrop': 'Calm rounded arch backdrop shape for section framing',
  'bg-balanced-pebble-pair': 'Balanced pair of soft translucent pebble backdrop shapes',
  'bg-corner-bloom': 'Soft corner radial bloom wash for subtle edge colour',
  // Geometric & dots
  'geo-faded-dot-grid': 'Faded dot matrix grid for clean architectural texture',
  'geo-rounded-square-grid': 'Soft rounded tile backdrop grid for subtle structure',
  'geo-section-horizon-dots': 'Full-section horizon dot matrix band',
  'geo-section-dual-corner-grids': 'Full-section dual corner dot grids with subtle radial glow',
  'geo-section-orbital-backdrop': 'Full-section orbital arc and grid line backdrop',
};

export const COMPONENT_ITEMS: CatalogItem[] = [
  {
    id: 'component-kinetic-hero',
    name: 'Kinetic Hero',
    description: 'Animated hero with rolling H1 words, animated CTAs, ambient cursor grid, and scroll shrink reveal',
    type: 'component',
    categoryLabel: 'Components',
    file: 'src/components/KineticHero.tsx',
  },
  {
    id: 'component-feature-showcase',
    name: 'Story Deck',
    description: 'Step-by-step feature showcase with desktop chapter rail and mobile inline accordion',
    type: 'component',
    categoryLabel: 'Components',
    file: 'src/components/FeatureShowcase.tsx',
  },
  {
    id: 'component-before-after',
    name: 'Split Comparison',
    description: 'Before and after draggable split slider with touch and keyboard arrow support',
    type: 'component',
    categoryLabel: 'Components',
    file: 'src/components/BeforeAfterCompare.tsx',
  },
  {
    id: 'component-layer-blueprint',
    name: 'Layer Blueprint',
    description: 'Interactive layered breakdown with stack and explode view toggle and spec readout',
    type: 'component',
    categoryLabel: 'Components',
    file: 'src/components/LayerBlueprint.tsx',
  },
];

export const INTERACTIVE_ITEMS: CatalogItem[] = [
  {
    id: 'interactive-particles',
    name: 'Particles Section',
    description: 'Subtle interactive particle field section responding smoothly to pointer motion',
    type: 'interactive',
    categoryLabel: 'Interactive sections',
    file: 'src/components/interactive/ParticlesSection.tsx',
  },
  {
    id: 'interactive-spotlight-cards',
    name: 'Spotlight Cards',
    description: 'Clean feature card grid with subtle cursor-tracking border and surface spotlight',
    type: 'interactive',
    categoryLabel: 'Interactive sections',
    file: 'src/components/interactive/SpotlightCardsSection.tsx',
  },
  {
    id: 'interactive-tilt-preview',
    name: 'Tilt Preview',
    description: 'Subtle pointer-responsive perspective tilt framing for featured visuals',
    type: 'interactive',
    categoryLabel: 'Interactive sections',
    file: 'src/components/interactive/TiltPreviewSection.tsx',
  },
  {
    id: 'interactive-scroll-parallax',
    name: 'Scroll Parallax',
    description: 'Scroll-linked layered depth transition pairing foreground copy with SVGs',
    type: 'interactive',
    categoryLabel: 'Interactive sections',
    file: 'src/components/interactive/ScrollParallaxSection.tsx',
  },
  {
    id: 'interactive-magnetic-flow',
    name: 'Magnetic Flow',
    description: 'Smooth magnetic flow layout with subtle cursor attraction and directional motion',
    type: 'interactive',
    categoryLabel: 'Interactive sections',
    file: 'src/components/interactive/MagneticFlowSection.tsx',
  },
  {
    id: 'bg-interactive-cursor-aura',
    name: 'Cursor Aura Background',
    description: 'Soft ambient radial glow background that follows cursor movement across the section',
    type: 'interactive-bg',
    categoryLabel: 'Interactive backgrounds',
    file: 'src/components/interactive/backgrounds/CursorAuraBackground.tsx',
  },
  {
    id: 'bg-interactive-grid',
    name: 'Interactive Grid Background',
    description: 'Architectural line grid background illuminated subtly beneath the cursor',
    type: 'interactive-bg',
    categoryLabel: 'Interactive backgrounds',
    file: 'src/components/interactive/backgrounds/InteractiveGridBackground.tsx',
  },
  {
    id: 'bg-interactive-scroll-horizon',
    name: 'Scroll Horizon Background',
    description: 'Smooth scroll-driven horizon arc background with gentle vertical parallax',
    type: 'interactive-bg',
    categoryLabel: 'Interactive backgrounds',
    file: 'src/components/interactive/backgrounds/ScrollHorizonBackground.tsx',
  },
  {
    id: 'bg-interactive-magnetic-dots',
    name: 'Magnetic Dots Background',
    description: 'Minimal dot field background that deflects subtly away from the cursor',
    type: 'interactive-bg',
    categoryLabel: 'Interactive backgrounds',
    file: 'src/components/interactive/backgrounds/MagneticDotsBackground.tsx',
  },
  {
    id: 'bg-interactive-scroll-contours',
    name: 'Scroll Contours Background',
    description: 'Scroll-responsive geometric contour line background with layered stroke motion',
    type: 'interactive-bg',
    categoryLabel: 'Interactive backgrounds',
    file: 'src/components/interactive/backgrounds/ScrollContoursBackground.tsx',
  },
];

export const ALL_CATALOG_ITEMS: CatalogItem[] = [
  ...SVG_ASSETS.map<CatalogItem>((asset) => ({
    id: asset.slug,
    name: asset.name,
    description: SVG_DESCRIPTIONS[asset.slug] ?? `${asset.name} standalone SVG asset`,
    type: 'gallery',
    categoryLabel: 'Gallery',
    file: `public/assets/svgs/light/${asset.slug}.svg`,
    lightSrc: `/assets/svgs/light/${asset.slug}.svg`,
    darkSrc: `/assets/svgs/dark/${asset.slug}.svg`,
    viewBox: asset.viewBox,
  })),
  ...ASSET_CATEGORIES.flatMap<CatalogItem>((category) =>
    category.assets.map((asset) => ({
      id: asset.slug,
      name: asset.name,
      description: SVG_DESCRIPTIONS[asset.slug] ?? `${asset.name} standalone SVG asset`,
      type: category.id,
      categoryLabel: category.label,
      file: `public/assets/svgs/light/${asset.slug}.svg`,
      lightSrc: `/assets/svgs/light/${asset.slug}.svg`,
      darkSrc: `/assets/svgs/dark/${asset.slug}.svg`,
      viewBox: asset.viewBox,
    }))
  ),
  ...COMPONENT_ITEMS,
  ...INTERACTIVE_ITEMS,
];

/**
 * Returns an ordered Map<id, AssetMapEntry> containing every asset, component,
 * and interactive section — with all liked items strictly sorted to the top
 * in the order they were favourited.
 */
export function buildOrderedAssetMap(
  favouriteIds: Iterable<string>
): Map<string, AssetMapEntry> {
  const likedOrder = Array.from(favouriteIds);
  const likedSet = new Set(likedOrder);
  const byId = new Map<string, CatalogItem>(
    ALL_CATALOG_ITEMS.map((item) => [item.id, item])
  );

  const ordered = new Map<string, AssetMapEntry>();

  // 1. Liked items pinned at the top of the map
  for (const id of likedOrder) {
    const item = byId.get(id);
    if (item) {
      ordered.set(item.id, { ...item, liked: true });
    }
  }

  // 2. Remaining items in their natural catalog order
  for (const item of ALL_CATALOG_ITEMS) {
    if (!likedSet.has(item.id)) {
      ordered.set(item.id, { ...item, liked: false });
    }
  }

  return ordered;
}

/**
 * Static in-code asset map with liked assets from INITIAL_FAVOURITE_IDS at the top.
 */
export const ASSET_MAP: Map<string, AssetMapEntry> = buildOrderedAssetMap(
  INITIAL_FAVOURITE_IDS
);

/**
 * Generates a ready-to-paste TypeScript map snippet with liked assets at the top.
 */
export function formatAssetMapSnippet(favouriteIds: Iterable<string>): string {
  const ordered = Array.from(buildOrderedAssetMap(favouriteIds).values());
  const likedIds = ordered.filter((item) => item.liked).map((item) => item.id);

  const idLines = likedIds.length
    ? likedIds.map((id) => `  '${id}',`).join('\n')
    : '';

  const entryLines = ordered
    .map(
      (item) =>
        `  ['${item.id}', { name: '${item.name.replace(/'/g, "\\'")}', type: '${item.type}', liked: ${item.liked}, description: '${item.description.replace(/'/g, "\\'")}', file: '${item.file}' }],`
    )
    .join('\n');

  return [
    `export const INITIAL_FAVOURITE_IDS: readonly string[] = [${idLines ? `\n${idLines}\n` : ''}];`,
    '',
    'export const ASSET_MAP = new Map([',
    entryLines,
    ']);',
  ].join('\n');
}

function formatMarkdownEntry(
  entry: AssetMapEntry,
  siteMapLocations: Record<string, string>
): string {
  const location = (siteMapLocations[entry.id] ?? '').trim();
  return [
    `Type: ${entry.categoryLabel}`,
    `Name: ${entry.name}`,
    `Description: ${entry.description}`,
    location ? `Site map location: ${location}` : 'Site map location:',
  ].join('\n');
}

/**
 * Generates a clean Markdown document for all assets and components,
 * placing liked items at the top.
 */
export function formatAssetMapMarkdown(
  favouriteIds: Iterable<string>,
  siteMapLocations: Record<string, string> = {}
): string {
  const ordered = Array.from(buildOrderedAssetMap(favouriteIds).values());
  const liked = ordered.filter((item) => item.liked);
  const rest = ordered.filter((item) => !item.liked);

  const sections: string[] = ['# TechStack Sydney Asset Map'];

  if (liked.length > 0) {
    sections.push(
      '## Favourites',
      liked.map((entry) => formatMarkdownEntry(entry, siteMapLocations)).join('\n\n---\n\n')
    );
  }

  sections.push(
    liked.length > 0 ? '## Other Assets & Components' : '## All Assets & Components',
    rest.map((entry) => formatMarkdownEntry(entry, siteMapLocations)).join('\n\n---\n\n')
  );

  return `${sections.join('\n\n')}\n`;
}
