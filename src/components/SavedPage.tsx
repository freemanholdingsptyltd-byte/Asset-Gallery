import { useState } from 'react';
import { Check, Copy, Download, FileText, Heart, Trash2 } from 'lucide-react';
import {
  formatAssetMapMarkdown,
  formatAssetMapSnippet,
  type AssetMapEntry,
} from '../data/assetMap';
import FavouriteButton from './FavouriteButton';

interface SavedPageProps {
  theme: 'light' | 'dark';
  orderedMap: Map<string, AssetMapEntry>;
  favouriteIds: string[];
  siteMapLocations: Record<string, string>;
  onChangeSiteMapLocation: (id: string, value: string) => void;
  onToggleFavourite: (id: string) => void;
  onClearFavourites: () => void;
  onPreviewSvg: (entry: AssetMapEntry) => void;
  onNavigate: (page: 'gallery' | 'sets' | 'interactive' | 'components') => void;
}

export default function SavedPage({
  theme,
  orderedMap,
  favouriteIds,
  siteMapLocations,
  onChangeSiteMapLocation,
  onToggleFavourite,
  onClearFavourites,
  onPreviewSvg,
  onNavigate,
}: SavedPageProps) {
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedMd, setCopiedMd] = useState(false);

  const orderedItems = Array.from(orderedMap.values());
  const likedItems = orderedItems.filter((item) => item.liked);

  const copyText = async (text: string, onSuccess: () => void) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    onSuccess();
  };

  const handleCopySnippet = () => {
    void copyText(formatAssetMapSnippet(favouriteIds), () => {
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2000);
    });
  };

  const handleCopyMarkdown = () => {
    void copyText(formatAssetMapMarkdown(favouriteIds, siteMapLocations), () => {
      setCopiedMd(true);
      window.setTimeout(() => setCopiedMd(false), 2000);
    });
  };

  const handleDownloadMarkdown = () => {
    const markdown = formatAssetMapMarkdown(favouriteIds, siteMapLocations);
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'techstack-sydney-asset-map.md';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const getTargetPage = (
    type: AssetMapEntry['type']
  ): 'gallery' | 'sets' | 'interactive' | 'components' => {
    if (type === 'gallery') return 'gallery';
    if (type === 'component') return 'components';
    if (type === 'interactive' || type === 'interactive-bg') return 'interactive';
    return 'sets';
  };

  return (
    <div className="space-y-12 pb-16">
      <section className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div className="max-w-xl">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 [text-wrap:balance] dark:text-slate-100 sm:text-3xl">
            Saved &amp; asset map
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Every asset and component in one ordered map, with your favourites pinned to the top.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleDownloadMarkdown}
            className="inline-flex min-h-10 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Export Markdown</span>
          </button>

          <button
            type="button"
            onClick={handleCopyMarkdown}
            className="inline-flex min-h-10 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            {copiedMd ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <span>Copied MD</span>
              </>
            ) : (
              <>
                <FileText className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                <span>Copy MD</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleCopySnippet}
            className="inline-flex min-h-10 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            {copiedCode ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <span>Copied code map</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                <span>Copy code map</span>
              </>
            )}
          </button>

          {likedItems.length > 0 && (
            <button
              type="button"
              onClick={onClearFavourites}
              className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-600 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-rose-500/30 dark:hover:bg-rose-500/10 dark:hover:text-rose-300"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </section>

      {/* Liked items quick grid */}
      <section>
        <div className="mb-5 flex items-baseline justify-between gap-4">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Favourites
          </h2>
          <span className="font-mono text-xs tabular-nums text-slate-400 dark:text-slate-500">
            {likedItems.length} saved
          </span>
        </div>

        {likedItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center dark:border-slate-700 dark:bg-[#0d1526]">
            <Heart className="h-6 w-6 text-slate-300 dark:text-slate-600" aria-hidden="true" />
            <p className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-300">
              No favourites saved yet
            </p>
            <p className="mt-1 max-w-sm text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Tap the heart icon on any SVG, component, or interactive section to pin it to the top of your map.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {likedItems.map((entry) => {
              const svgSrc = theme === 'light' ? entry.lightSrc : entry.darkSrc;
              const isDivider = entry.type === 'dividers';
              const isFullSection = entry.id.startsWith('geo-section-');

              return (
                <div key={entry.id} className="flex flex-col">
                  {svgSrc ? (
                    <button
                      type="button"
                      onClick={() => onPreviewSvg(entry)}
                      aria-label={`View ${entry.name} larger`}
                      className={`group flex aspect-[4/3] w-full cursor-pointer justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white hover:border-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-blue-500/70 ${
                        isDivider
                          ? 'items-end px-0 pt-6 pb-0'
                          : isFullSection
                            ? 'items-center p-0'
                            : 'items-center p-6'
                      }`}
                    >
                      <img
                        src={svgSrc}
                        alt={entry.name}
                        className={
                          isDivider
                            ? 'aspect-[1200/180] w-full object-contain object-bottom'
                            : isFullSection
                              ? 'h-full w-full object-cover'
                              : 'h-full w-full object-contain'
                        }
                      />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onNavigate(getTargetPage(entry.type))}
                      className="flex aspect-[4/3] w-full cursor-pointer flex-col items-start justify-between rounded-2xl border border-slate-200 bg-white p-6 text-left hover:border-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-800 dark:bg-[#0d1526] dark:hover:border-blue-500/70"
                    >
                      <span className="text-xs font-medium text-blue-600 dark:text-blue-400">
                        {entry.categoryLabel}
                      </span>
                      <div>
                        <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
                          {entry.name}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                          {entry.description}
                        </p>
                      </div>
                    </button>
                  )}

                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-800 dark:text-slate-200">
                        {entry.name}
                      </p>
                      <p className="text-xs text-slate-400 dark:text-slate-500">
                        {entry.categoryLabel}
                      </p>
                    </div>
                    <FavouriteButton
                      name={entry.name}
                      liked={entry.liked}
                      onToggle={() => onToggleFavourite(entry.id)}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Complete ordered asset map */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0d1526]">
        <div className="flex items-baseline justify-between gap-4 px-6 py-5 sm:px-8">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Complete asset map
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Mirrors <code className="font-mono text-[11px]">src/data/assetMap.ts</code> — add optional site map locations before exporting Markdown.
            </p>
          </div>
          <span className="shrink-0 font-mono text-xs tabular-nums text-slate-400 dark:text-slate-500">
            {orderedItems.length} total
          </span>
        </div>

        <div className="divide-y divide-slate-200/80 border-t border-slate-200 dark:divide-slate-800 dark:border-slate-800">
          {orderedItems.map((entry, index) => (
            <div
              key={entry.id}
              className={`flex flex-col gap-3 px-6 py-3.5 sm:flex-row sm:items-center sm:gap-4 sm:px-8 ${
                entry.liked ? 'bg-rose-50/40 dark:bg-rose-500/5' : ''
              }`}
            >
              <div className="flex min-w-0 flex-1 items-start gap-3 sm:items-center sm:gap-4">
                <span className="mt-0.5 w-6 shrink-0 font-mono text-xs tabular-nums text-slate-400 dark:text-slate-500 sm:mt-0">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <span className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                      {entry.name}
                    </span>
                    <span className="text-xs text-slate-400 dark:text-slate-500">
                      {entry.categoryLabel}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {entry.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 pl-9 sm:pl-0">
                <input
                  type="text"
                  value={siteMapLocations[entry.id] ?? ''}
                  onChange={(event) =>
                    onChangeSiteMapLocation(entry.id, event.target.value)
                  }
                  placeholder="Site map location"
                  aria-label={`Site map location for ${entry.name}`}
                  className="h-8 w-full min-w-0 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 sm:w-44 dark:border-slate-700 dark:bg-[#0b1120] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-400 dark:focus:bg-[#0b1120]"
                />

                <FavouriteButton
                  name={entry.name}
                  liked={entry.liked}
                  onToggle={() => onToggleFavourite(entry.id)}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
