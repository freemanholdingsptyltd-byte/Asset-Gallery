import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  buildOrderedAssetMap,
  INITIAL_FAVOURITE_IDS,
  type AssetMapEntry,
} from '../data/assetMap';

const STORAGE_KEY = 'techstack-sydney-favourites';
const LOCATIONS_STORAGE_KEY = 'techstack-sydney-sitemap-locations';

function readInitialFavourites(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      return [...INITIAL_FAVOURITE_IDS];
    }
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((value): value is string => typeof value === 'string');
    }
  } catch {
    // Ignore storage read errors in restricted iframe contexts.
  }
  return [...INITIAL_FAVOURITE_IDS];
}

function readInitialLocations(): Record<string, string> {
  try {
    const raw = window.localStorage.getItem(LOCATIONS_STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      const clean: Record<string, string> = {};
      for (const [key, value] of Object.entries(parsed)) {
        if (typeof value === 'string') {
          clean[key] = value;
        }
      }
      return clean;
    }
  } catch {
    // Ignore storage read errors in restricted iframe contexts.
  }
  return {};
}

export function useFavourites() {
  const [favouriteIds, setFavouriteIds] = useState<string[]>(readInitialFavourites);
  const [siteMapLocations, setSiteMapLocations] =
    useState<Record<string, string>>(readInitialLocations);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favouriteIds));
    } catch {
      // Ignore storage write errors in restricted iframe contexts.
    }
  }, [favouriteIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        LOCATIONS_STORAGE_KEY,
        JSON.stringify(siteMapLocations)
      );
    } catch {
      // Ignore storage write errors in restricted iframe contexts.
    }
  }, [siteMapLocations]);

  const favouriteSet = useMemo(() => new Set(favouriteIds), [favouriteIds]);

  const isFavourite = useCallback(
    (id: string) => favouriteSet.has(id),
    [favouriteSet]
  );

  const toggleFavourite = useCallback((id: string) => {
    setFavouriteIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }, []);

  const clearFavourites = useCallback(() => {
    setFavouriteIds([]);
  }, []);

  const setSiteMapLocation = useCallback((id: string, value: string) => {
    setSiteMapLocations((current) => ({
      ...current,
      [id]: value,
    }));
  }, []);

  const orderedMap: Map<string, AssetMapEntry> = useMemo(
    () => buildOrderedAssetMap(favouriteIds),
    [favouriteIds]
  );

  return {
    favouriteIds,
    favouriteSet,
    isFavourite,
    toggleFavourite,
    clearFavourites,
    siteMapLocations,
    setSiteMapLocation,
    orderedMap,
  };
}
