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

export const COMPONENT_ITEMS: CatalogItem[] = [
  {
    id: 'component-feature-showcase',
    name: 'Story Deck',
    type: 'component',
    categoryLabel: 'Components',
    file: 'src/components/FeatureShowcase.tsx',
  },
  {
    id: 'component-before-after',
    name: 'Split Comparison',
    type: 'component',
    categoryLabel: 'Components',
    file: 'src/components/BeforeAfterCompare.tsx',
  },
  {
    id: 'component-layer-blueprint',
    name: 'Layer Blueprint',
    type: 'component',
    categoryLabel: 'Components',
    file: 'src/components/LayerBlueprint.tsx',
  },
];

export const INTERACTIVE_ITEMS: CatalogItem[] = [
  {
    id: 'interactive-particles',
    name: 'Particles Section',
    type: 'interactive',
    categoryLabel: 'Interactive sections',
    file: 'src/components/interactive/ParticlesSection.tsx',
  },
  {
    id: 'interactive-spotlight-cards',
    name: 'Spotlight Cards',
    type: 'interactive',
    categoryLabel: 'Interactive sections',
    file: 'src/components/interactive/SpotlightCardsSection.tsx',
  },
  {
    id: 'interactive-tilt-preview',
    name: 'Tilt Preview',
    type: 'interactive',
    categoryLabel: 'Interactive sections',
    file: 'src/components/interactive/TiltPreviewSection.tsx',
  },
  {
    id: 'interactive-scroll-parallax',
    name: 'Scroll Parallax',
    type: 'interactive',
    categoryLabel: 'Interactive sections',
    file: 'src/components/interactive/ScrollParallaxSection.tsx',
  },
  {
    id: 'interactive-magnetic-flow',
    name: 'Magnetic Flow',
    type: 'interactive',
    categoryLabel: 'Interactive sections',
    file: 'src/components/interactive/MagneticFlowSection.tsx',
  },
  {
    id: 'bg-interactive-cursor-aura',
    name: 'Cursor Aura Background',
    type: 'interactive-bg',
    categoryLabel: 'Interactive backgrounds',
    file: 'src/components/interactive/backgrounds/CursorAuraBackground.tsx',
  },
  {
    id: 'bg-interactive-grid',
    name: 'Interactive Grid Background',
    type: 'interactive-bg',
    categoryLabel: 'Interactive backgrounds',
    file: 'src/components/interactive/backgrounds/InteractiveGridBackground.tsx',
  },
  {
    id: 'bg-interactive-scroll-horizon',
    name: 'Scroll Horizon Background',
    type: 'interactive-bg',
    categoryLabel: 'Interactive backgrounds',
    file: 'src/components/interactive/backgrounds/ScrollHorizonBackground.tsx',
  },
  {
    id: 'bg-interactive-magnetic-dots',
    name: 'Magnetic Dots Background',
    type: 'interactive-bg',
    categoryLabel: 'Interactive backgrounds',
    file: 'src/components/interactive/backgrounds/MagneticDotsBackground.tsx',
  },
  {
    id: 'bg-interactive-scroll-contours',
    name: 'Scroll Contours Background',
    type: 'interactive-bg',
    categoryLabel: 'Interactive backgrounds',
    file: 'src/components/interactive/backgrounds/ScrollContoursBackground.tsx',
  },
];

export const ALL_CATALOG_ITEMS: CatalogItem[] = [
  ...SVG_ASSETS.map<CatalogItem>((asset) => ({
    id: asset.slug,
    name: asset.name,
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
        `  ['${item.id}', { name: '${item.name.replace(/'/g, "\\'")}', type: '${item.type}', liked: ${item.liked}, file: '${item.file}' }],`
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
