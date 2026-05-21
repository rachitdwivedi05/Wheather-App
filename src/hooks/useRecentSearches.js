import { useCallback, useState } from 'react';

const STORAGE_KEY = 'weather-recent-searches';

function readRecentSearches() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
  } catch {
    return [];
  }
}

export function useRecentSearches() {
  const [recentSearches, setRecentSearches] = useState(readRecentSearches);

  const addRecentSearch = useCallback((city) => {
    const normalizedCity = city.trim();
    if (!normalizedCity) return;

    setRecentSearches((current) => {
      const next = [
        normalizedCity,
        ...current.filter((item) => item.toLowerCase() !== normalizedCity.toLowerCase()),
      ].slice(0, 5);

      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  return { recentSearches, addRecentSearch };
}
