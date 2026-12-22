export interface SvgAsset {
  slug: string;
  name: string;
  viewBox: string;
}

export const SVG_ASSETS: SvgAsset[] = [
  { slug: 'arch-offset-frame', name: 'Arch Offset Frame', viewBox: '0 0 400 320' },
  { slug: 'tilted-elevation-stage', name: 'Elevation Card Stage', viewBox: '0 0 440 300' },
  { slug: 'radial-spotlight-backdrop', name: 'Radial Spotlight Glow', viewBox: '0 0 440 300' },
  { slug: 'twin-portal-pedestal', name: 'Desktop & Mobile Stage', viewBox: '0 0 440 300' },
  { slug: 'stepped-orthogonal-path', name: 'Rounded Workflow Path', viewBox: '0 0 480 200' },
  { slug: 'accent-dot-ring', name: 'Hollow Ring Dot', viewBox: '0 0 200 150' },
  { slug: 'accent-dot-halo', name: 'Concentric Target Dot', viewBox: '0 0 200 150' },
  { slug: 'accent-dot-trio', name: 'Graduated Dot Trio', viewBox: '0 0 200 150' },
  { slug: 'accent-plus-bold', name: 'Bold Plus Sign', viewBox: '0 0 200 150' },
  { slug: 'accent-squiggly-wave', name: 'Squiggly Wave Line', viewBox: '0 0 240 120' },
  { slug: 'accent-cross-x', name: 'Tilted Cross Mark', viewBox: '0 0 200 150' },
  { slug: 'accent-triangle-tilt', name: 'Tilted Triangle Accent', viewBox: '0 0 200 150' },
  { slug: 'accent-chevron-trail', name: 'Rounded Chevron Row', viewBox: '0 0 240 120' },
];

export type AssetCategory =
  | 'icons'
  | 'dividers'
  | 'doodles'
  | 'backgrounds'
  | 'geometric';

export interface AssetCategoryMeta {
  id: AssetCategory;
  label: string;
  assets: SvgAsset[];
}

export const ASSET_CATEGORIES: AssetCategoryMeta[] = [
  {
    id: 'icons',
    label: 'Icons',
    assets: [
      { slug: 'icon-code-brackets', name: 'Code Brackets', viewBox: '0 0 64 64' },
      { slug: 'icon-layers-stack', name: 'Layered Stack', viewBox: '0 0 64 64' },
      { slug: 'icon-responsive-devices', name: 'Desktop & Mobile', viewBox: '0 0 64 64' },
      { slug: 'icon-gear-automation', name: 'Automation Nodes', viewBox: '0 0 64 64' },
      { slug: 'icon-growth-trend', name: 'Growth Analytics', viewBox: '0 0 64 64' },
    ],
  },
  {
    id: 'dividers',
    label: 'Section dividers',
    assets: [
      { slug: 'divider-soft-wave', name: 'Soft Single Wave', viewBox: '0 0 1200 180' },
      { slug: 'divider-double-layered-wave', name: 'Layered Dual Wave', viewBox: '0 0 1200 180' },
      { slug: 'divider-gentle-arch', name: 'Gentle Arch', viewBox: '0 0 1200 180' },
      { slug: 'divider-sweeping-curve', name: 'Sweeping Curve', viewBox: '0 0 1200 180' },
      { slug: 'divider-triple-horizon', name: 'Triple Horizon', viewBox: '0 0 1200 180' },
    ],
  },
  {
    id: 'doodles',
    label: 'Doodles and accents',
    assets: [
      { slug: 'doodle-brush-underline', name: 'Soft Sweep Underline', viewBox: '0 0 320 200' },
      { slug: 'doodle-curved-arrow-right', name: 'Curved Pointer Arrow', viewBox: '0 0 320 200' },
      { slug: 'doodle-loose-circle', name: 'Subtle Highlight Ring', viewBox: '0 0 320 200' },
      { slug: 'doodle-soft-blob-pair', name: 'Soft Blob Pair', viewBox: '0 0 320 200' },
      { slug: 'doodle-capsule-trio', name: 'Stacked Soft Capsules', viewBox: '0 0 320 200' },
    ],
  },
  {
    id: 'backgrounds',
    label: 'Background shapes',
    assets: [
      { slug: 'bg-soft-pebble', name: 'Soft Pebble Wash', viewBox: '0 0 480 340' },
      { slug: 'bg-layered-organica', name: 'Twin Layered Organica', viewBox: '0 0 480 340' },
      { slug: 'bg-soft-arch-backdrop', name: 'Soft Arch Backdrop', viewBox: '0 0 480 340' },
      { slug: 'bg-balanced-pebble-pair', name: 'Balanced Pebble Pair', viewBox: '0 0 480 340' },
      { slug: 'bg-corner-bloom', name: 'Corner Radial Bloom', viewBox: '0 0 480 340' },
    ],
  },
  {
    id: 'geometric',
    label: 'Geometric & dots',
    assets: [
      { slug: 'geo-faded-dot-grid', name: 'Faded Dot Grid', viewBox: '0 0 480 340' },
      { slug: 'geo-rounded-square-grid', name: 'Soft Tile Backdrop', viewBox: '0 0 480 340' },
      { slug: 'geo-section-horizon-dots', name: 'Full-Section Horizon Dots', viewBox: '0 0 1200 560' },
      { slug: 'geo-section-dual-corner-grids', name: 'Corner Dot Grids & Glow', viewBox: '0 0 1200 560' },
      { slug: 'geo-section-orbital-backdrop', name: 'Full-Section Orbital Backdrop', viewBox: '0 0 1200 560' },
    ],
  },
];
