import React from 'react';
import { useWeather } from './context/WeatherContext.jsx';
import { getWeatherInfo } from './utils/weatherCodes.js';
import SearchBar from './components/SearchBar.jsx';
import SavedCities from './components/SavedCities.jsx';
import CurrentWeather from './components/CurrentWeather.jsx';
import WeatherDetails from './components/WeatherDetails.jsx';
import HourlyForecast from './components/HourlyForecast.jsx';
import DailyForecast from './components/DailyForecast.jsx';
import SunriseSunset from './components/SunriseSunset.jsx';
import WindCompass from './components/WindCompass.jsx';
import AQICard from './components/AQICard.jsx';
import WeatherAlerts from './components/WeatherAlerts.jsx';
import SmartSuggestions from './components/SmartSuggestions.jsx';
import LoadingSkeleton from './components/LoadingSkeleton.jsx';

function AppContent() {
  const { weather, loading, error, theme, toggleTheme } = useWeather();

  const bgClass = weather ? getWeatherInfo(weather.current.weather_code).bg : 'cloudy';
  const isDay = weather?.current?.is_day;

  return (
    <div className={`app ${bgClass} ${isDay === 0 ? 'night' : 'day'}`}>
      {/* Animated background particles */}
      <div className="bg-particles">
        {bgClass === 'rainy' && Array.from({ length: 40 }).map((_, i) => (
          <div key={i} className="raindrop" style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${0.5 + Math.random() * 0.5}s`,
          }} />
        ))}
        {(bgClass === 'sunny' && isDay !== 0) && <div className="sun-glow" />}
        {bgClass === 'cloudy' && Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="floating-cloud" style={{
            top: `${10 + Math.random() * 30}%`,
            animationDelay: `${i * 3}s`,
            opacity: 0.15 + Math.random() * 0.1,
          }} />
        ))}
        {bgClass === 'snowy' && Array.from({ length: 30 }).map((_, i) => (
          <div key={i} className="snowflake" style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${3 + Math.random() * 4}s`,
          }} />
        ))}
      </div>

      <div className="app-content">
        <header className="app-header">
          <h1 className="app-logo">⛅ SkyCast</h1>
          <button className="theme-toggle" onClick={toggleTheme} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </header>

        <SearchBar />
        <SavedCities />

        {loading ? (
          <LoadingSkeleton />
        ) : error ? (
          <div className="error-card glass-card animate-in">
            <span className="error-emoji">😔</span>
            <h3>Oops!</h3>
            <p>{error}</p>
          </div>
        ) : weather ? (
          <>
            <WeatherAlerts />
            <CurrentWeather />
            <WeatherDetails />
            <HourlyForecast />
            <div className="two-col">
              <SunriseSunset />
              <WindCompass />
            </div>
            <div className="two-col">
              <AQICard />
              <SmartSuggestions />
            </div>
            <DailyForecast />
          </>
        ) : null}


      </div>
    </div>
  );
}

export default function App() {
  return <AppContent />;
}
