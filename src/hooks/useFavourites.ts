import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  buildOrderedAssetMap,
  INITIAL_FAVOURITE_IDS,
  type AssetMapEntry,
} from '../data/assetMap';

const STORAGE_KEY = 'techstack-sydney-favourites';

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

export function useFavourites() {
  const [favouriteIds, setFavouriteIds] = useState<string[]>(readInitialFavourites);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favouriteIds));
    } catch {
      // Ignore storage write errors in restricted iframe contexts.
    }
  }, [favouriteIds]);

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
    orderedMap,
  };
}
