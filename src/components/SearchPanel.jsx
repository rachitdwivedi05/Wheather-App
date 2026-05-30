import { AnimatePresence, motion } from 'framer-motion';
import { Clock3, LocateFixed, Loader2, Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { POPULAR_CITIES } from '../data/cities';
import { useDebouncedValue } from '../hooks/useDebouncedValue';

export function SearchPanel({
  city,
  geoLoading = false,
  loading,
  onCityChange,
  onUseCurrentLocation,
  onSubmit,
  recentSearches,
  onQuickSearch,
}) {
  const [focused, setFocused] = useState(false);
  const debouncedCity = useDebouncedValue(city);
  const searchContainerRef = useRef(null);

  const suggestions = useMemo(() => {
    const query = debouncedCity.trim().toLowerCase();
    if (!query) return POPULAR_CITIES.slice(0, 5);

    return POPULAR_CITIES
      .filter((item) => item.toLowerCase().includes(query) && item.toLowerCase() !== query)
      .slice(0, 5);
  }, [debouncedCity]);

  const showDropdown = focused && (suggestions.length > 0 || recentSearches.length > 0);

  useEffect(() => {
    if (!showDropdown) return undefined;

    function handlePointerDown(event) {
      const target = event.target;
      if (target instanceof Node && !searchContainerRef.current?.contains(target)) {
        setFocused(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setFocused(false);
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [showDropdown]);

  function handleSuggestionSelect(nextCity) {
    setFocused(false);
    onQuickSearch(nextCity);
  }

  function handleFormSubmit(event) {
    setFocused(false);
    onSubmit(event);
  }

  return (
    <motion.form
      onSubmit={handleFormSubmit}
      className="relative z-50 min-w-0 overflow-visible rounded-[2rem] border border-white/55 bg-white/60 p-3 shadow-2xl shadow-slate-900/10 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/45"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.08 }}
    >
      <label htmlFor="city" className="sr-only">Search city</label>
      <div className="relative z-50 flex min-w-0 flex-col gap-3 overflow-visible md:flex-row">
        <div ref={searchContainerRef} className="relative z-[60] min-w-0 flex-1 overflow-visible">
          <div className="group flex min-h-14 min-w-0 items-center gap-3 rounded-3xl border border-slate-200/80 bg-white/80 px-4 transition-all focus-within:border-cyan-400 focus-within:shadow-[0_0_0_6px_rgba(34,211,238,0.16)] dark:border-white/10 dark:bg-white/8">
            <motion.div animate={loading ? { rotate: 360 } : { rotate: 0 }} transition={{ repeat: loading ? Infinity : 0, duration: 1.1, ease: 'linear' }}>
              <Search className="text-slate-400 group-focus-within:text-cyan-500" size={20} aria-hidden="true" />
            </motion.div>
            <input
              id="city"
              type="search"
              value={city}
              onChange={(event) => onCityChange(event.target.value)}
              onFocus={() => setFocused(true)}
              onKeyDown={(event) => {
                if (event.key === 'Escape') setFocused(false);
              }}
              placeholder="Search city, country, or region"
              className="min-w-0 flex-1 bg-transparent text-base font-semibold text-slate-950 outline-none placeholder:text-slate-400 dark:text-white"
              autoComplete="off"
              aria-expanded={showDropdown}
              aria-controls="city-suggestions"
            />
            <AnimatePresence>
              {city && (
                <motion.button
                  type="button"
                  aria-label="Clear search"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/10 dark:hover:text-white"
                  onClick={() => onCityChange('')}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                >
                  <X size={16} aria-hidden="true" />
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          <AnimatePresence>
            {showDropdown && (
              <motion.div
                id="city-suggestions"
                role="listbox"
                className="absolute inset-x-0 top-full z-[999] mt-2 max-h-[min(22rem,calc(100vh-12rem))] overflow-y-auto overscroll-contain rounded-3xl border border-white/60 bg-white/90 p-3 shadow-2xl shadow-slate-900/20 backdrop-blur-2xl scrollbar-thin dark:border-white/10 dark:bg-slate-950/92"
                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                {suggestions.length > 0 && (
                  <div>
                    <p className="px-3 pb-2 text-xs font-black uppercase tracking-[0.22em] text-slate-400">Suggestions</p>
                    <div className="grid gap-1">
                      {suggestions.map((suggestion) => (
                        <button
                          type="button"
                          role="option"
                          key={suggestion}
                          className="rounded-2xl px-3 py-2 text-left text-sm font-bold text-slate-700 transition-colors hover:bg-cyan-50 focus-visible:bg-cyan-50 focus-visible:outline-none dark:text-slate-200 dark:hover:bg-white/10 dark:focus-visible:bg-white/10"
                          onClick={() => handleSuggestionSelect(suggestion)}
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {recentSearches.length > 0 && (
                  <div className="mt-3 border-t border-slate-200/70 pt-3 dark:border-white/10">
                    <p className="px-3 pb-2 text-xs font-black uppercase tracking-[0.22em] text-slate-400">Recent</p>
                    <div className="flex flex-wrap gap-2">
                      {recentSearches.map((recent) => (
                        <button
                          type="button"
                          role="option"
                          key={recent}
                          className="inline-flex max-w-full items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-200 dark:bg-white/10 dark:text-slate-200 dark:hover:bg-white/15"
                          onClick={() => handleSuggestionSelect(recent)}
                        >
                          <Clock3 size={13} aria-hidden="true" />
                          <span className="truncate">{recent}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <motion.button
          type="submit"
          disabled={loading}
          className="inline-flex min-h-14 items-center justify-center gap-2 rounded-3xl bg-slate-950 px-6 font-bold text-white shadow-xl shadow-cyan-500/15 transition-colors hover:bg-cyan-600 disabled:cursor-wait disabled:opacity-70 dark:bg-cyan-400 dark:text-slate-950 dark:hover:bg-cyan-300"
          whileHover={{ y: loading ? 0 : -2 }}
          whileTap={{ scale: loading ? 1 : 0.97 }}
        >
          {loading ? <Loader2 className="animate-spin" size={18} aria-hidden="true" /> : <Search size={18} aria-hidden="true" />}
          {loading ? 'Loading' : 'Explore'}
        </motion.button>

        <motion.button
          type="button"
          disabled={loading || geoLoading}
          onClick={onUseCurrentLocation}
          aria-label="Use current location"
          className="inline-flex min-h-14 items-center justify-center gap-2 rounded-3xl border border-slate-200/80 bg-white/75 px-5 font-bold text-slate-800 shadow-lg shadow-slate-900/5 transition-colors hover:bg-white disabled:cursor-wait disabled:opacity-70 dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
          whileHover={{ y: loading || geoLoading ? 0 : -2 }}
          whileTap={{ scale: loading || geoLoading ? 1 : 0.97 }}
        >
          {geoLoading ? <Loader2 className="animate-spin" size={18} aria-hidden="true" /> : <LocateFixed size={18} aria-hidden="true" />}
          <span className="hidden sm:inline">Current</span>
        </motion.button>
      </div>
    </motion.form>
  );
}
