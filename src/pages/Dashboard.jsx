import { AnimatePresence } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { useRecentSearches } from '../hooks/useRecentSearches';
import { useWeatherDashboard } from '../hooks/useWeatherDashboard';
import { getConditionKey } from '../utils/weather';
import { AnimatedWeatherBackground } from '../components/AnimatedWeatherBackground';
import { EmptyState, ErrorState } from '../components/StateMessage';
import { HeroSection } from '../components/HeroSection';
import { LoadingSkeleton } from '../components/LoadingSkeleton';
import { WeatherDashboardSection } from '../sections/WeatherDashboardSection';

export function Dashboard() {
  const {
    airQuality,
    city,
    dailyForecast,
    error,
    geoLoading,
    hourlyForecast,
    loading,
    oneCall,
    retryLastSearch,
    searchByLocation,
    searchWeather,
    setCity,
    slowNetwork,
    weather,
  } = useWeatherDashboard();
  const { recentSearches, addRecentSearch } = useRecentSearches();
  const condition = getConditionKey(weather);
  const hasLoadedDefault = useRef(false);

  useEffect(() => {
    if (hasLoadedDefault.current) return;
    hasLoadedDefault.current = true;
    searchWeather('Roorkee');
  }, [searchWeather]);

  async function handleSubmit(event) {
    event.preventDefault();
    const result = await searchWeather();
    if (result) addRecentSearch(result.name);
  }

  async function handleQuickSearch(nextCity) {
    setCity(nextCity);
    const result = await searchWeather(nextCity);
    if (result) addRecentSearch(result.name);
  }

  async function handleUseCurrentLocation() {
    const result = await searchByLocation();
    if (result) addRecentSearch(result.name);
  }

  return (
    <main className="relative min-h-screen overflow-x-hidden px-3 py-4 text-slate-950 transition-colors duration-500 dark:text-white sm:px-6 lg:px-8">
      <AnimatedWeatherBackground condition={condition} />
      <div className="mx-auto grid w-full max-w-[1500px] min-w-0 gap-5">
        <HeroSection
          city={city}
          geoLoading={geoLoading}
          loading={loading}
          onCityChange={setCity}
          onUseCurrentLocation={handleUseCurrentLocation}
          onSubmit={handleSubmit}
          recentSearches={recentSearches}
          onQuickSearch={handleQuickSearch}
        />

        <AnimatePresence mode="wait">
          {loading && <LoadingSkeleton key="loading" slowNetwork={slowNetwork} />}
          {!loading && error && <ErrorState key="error" error={error} onRetry={retryLastSearch} />}
          {!loading && !error && !weather && <EmptyState key="empty" />}
          {!loading && !error && weather && (
            <WeatherDashboardSection
              key={`${weather.id}-${weather.dt}`}
              airQuality={airQuality}
              dailyForecast={dailyForecast}
              hourlyForecast={hourlyForecast}
              oneCall={oneCall}
              weather={weather}
            />
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
