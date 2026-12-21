import { useEffect, useRef, useState } from 'react';
import { Moon, Sun, X } from 'lucide-react';
import {
  ASSET_CATEGORIES,
  SVG_ASSETS,
  type AssetCategory,
  type SvgAsset,
} from './data/assets';

type ThemeMode = 'light' | 'dark';
type PageId = 'gallery' | 'sets';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [page, setPage] = useState<PageId>('gallery');
  const [activeCategory, setActiveCategory] = useState<AssetCategory>('icons');
  const [selectedAsset, setSelectedAsset] = useState<SvgAsset | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    if (!selectedAsset) {
      return;
    }

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedAsset(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [selectedAsset]);

  const toggleTheme = () => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'));
  };

  const getAssetSrc = (slug: string) => `/assets/svgs/${theme}/${slug}.svg`;

  const currentCategory =
    ASSET_CATEGORIES.find((category) => category.id === activeCategory) ??
    ASSET_CATEGORIES[0];

  const isSelectedDivider = selectedAsset?.slug.startsWith('divider-') ?? false;

  const setsGridClass: Record<AssetCategory, string> = {
    icons: 'grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5',
    dividers: 'grid grid-cols-1 gap-y-8 max-w-4xl',
    doodles: 'grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3',
    backgrounds: 'grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2',
    geometric: 'grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2',
  };

  const setsFrameClass: Record<AssetCategory, string> = {
    icons: 'aspect-square p-8 sm:p-10',
    dividers: 'aspect-[4/1] items-end pt-6 px-0 pb-0 overflow-hidden',
    doodles: 'aspect-[16/10] p-6',
    backgrounds: 'aspect-[16/10] overflow-hidden p-6 sm:p-8',
    geometric: 'aspect-[16/10] overflow-hidden p-5 sm:p-6',
  };

  const renderAssetCard = (asset: SvgAsset, frameClass: string, isDivider = false) => {
    const isFullSection = asset.slug.startsWith('geo-section-');
    return (
      <button
        key={asset.slug}
        type="button"
        onClick={(event) => {
          lastTriggerRef.current = event.currentTarget;
          setSelectedAsset(asset);
        }}
        aria-label={`View ${asset.name} larger`}
        className={`group flex cursor-pointer flex-col rounded-2xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-4 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-[#0b1120] ${
          isFullSection ? 'sm:col-span-2' : ''
        }`}
      >
        <div
          className={`flex w-full justify-center rounded-2xl border border-slate-200 bg-white group-hover:border-blue-400 dark:border-slate-800 dark:bg-slate-900/70 dark:group-hover:border-blue-500/70 ${
            isFullSection ? 'aspect-[1200/560] items-center overflow-hidden p-0' : frameClass
          } ${isDivider || isFullSection ? '' : 'items-center'}`}
        >
          <img
            src={getAssetSrc(asset.slug)}
            alt={asset.name}
            className={
              isDivider
                ? 'aspect-[1200/180] w-full object-contain object-bottom'
                : isFullSection
                  ? 'h-full w-full object-cover'
                  : 'h-full w-full object-contain'
            }
          />
        </div>
        <span className="mt-3 text-sm font-medium text-slate-700 group-hover:text-slate-950 dark:text-slate-300 dark:group-hover:text-white">
          {asset.name}
        </span>
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#0b1120] dark:text-slate-100">
      <header className="border-b border-slate-200 dark:border-slate-800">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-5 sm:gap-8">
          <a
            href="#gallery"
            onClick={(event) => {
              event.preventDefault();
              setPage('gallery');
            }}
            className="shrink-0 whitespace-nowrap text-lg font-semibold tracking-tight text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded dark:text-slate-100"
          >
            TechStack Sydney
          </a>

          <nav aria-label="Pages" className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setPage('gallery')}
              aria-current={page === 'gallery' ? 'page' : undefined}
              className={`shrink-0 cursor-pointer whitespace-nowrap border-b-2 py-1 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                page === 'gallery'
                  ? 'border-blue-600 text-slate-900 dark:border-blue-400 dark:text-white'
                  : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Gallery
            </button>
            <button
              type="button"
              onClick={() => setPage('sets')}
              aria-current={page === 'sets' ? 'page' : undefined}
              className={`shrink-0 cursor-pointer whitespace-nowrap border-b-2 py-1 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                page === 'sets'
                  ? 'border-blue-600 text-slate-900 dark:border-blue-400 dark:text-white'
                  : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              Asset sets
            </button>
          </nav>

          <button
            type="button"
            onClick={toggleTheme}
            aria-pressed={theme === 'dark'}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            className="inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:border-slate-300 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-800"
          >
            {theme === 'light' ? (
              <>
                <Moon className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                <span>Dark</span>
              </>
            ) : (
              <>
                <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
                <span>Light</span>
              </>
            )}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        {page === 'gallery' ? (
          <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {SVG_ASSETS.map((asset) => renderAssetCard(asset, 'aspect-[4/3] p-6'))}
          </div>
        ) : (
          <div>
            <div
              role="tablist"
              aria-label="Asset type"
              className="mb-8 flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900/70 sm:inline-flex"
            >
              {ASSET_CATEGORIES.map((category) => {
                const isActive = category.id === activeCategory;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category.id)}
                    className={`min-h-10 shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      isActive
                        ? 'bg-slate-900 text-white dark:bg-blue-600 dark:text-white'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>

            <div className={setsGridClass[activeCategory]}>
              {currentCategory.assets.map((asset) =>
                renderAssetCard(
                  asset,
                  setsFrameClass[activeCategory],
                  activeCategory === 'dividers'
                )
              )}
            </div>
          </div>
        )}
      </main>

      {selectedAsset && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="asset-overlay-title"
          onClick={() => setSelectedAsset(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 sm:p-8 dark:bg-black/75"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-4xl flex-col rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-[#0f172a] sm:p-8"
          >
            <div className="mb-6 flex items-center justify-between gap-4">
              <h2
                id="asset-overlay-title"
                className="text-base font-semibold text-slate-900 dark:text-slate-100 sm:text-lg"
              >
                {selectedAsset.name}
              </h2>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setSelectedAsset(null)}
                aria-label="Close preview"
                className="inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm font-medium text-slate-900 hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>

            <div
              className={`flex min-h-[240px] flex-1 justify-center rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-[#0b1120] ${
                isSelectedDivider
                  ? 'items-end overflow-hidden px-0 pt-16 pb-0'
                  : selectedAsset.slug.startsWith('geo-section-')
                    ? 'aspect-[1200/560] items-center overflow-hidden p-0'
                    : 'items-center p-6 sm:min-h-[420px] sm:p-10'
              }`}
            >
              <img
                src={getAssetSrc(selectedAsset.slug)}
                alt={selectedAsset.name}
                className={
                  isSelectedDivider
                    ? 'aspect-[1200/180] w-full object-contain object-bottom'
                    : selectedAsset.slug.startsWith('geo-section-')
                      ? 'h-full w-full object-cover'
                      : 'h-[52vh] max-h-[520px] w-full object-contain'
                }
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
