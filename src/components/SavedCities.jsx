import React from 'react';
import { useWeather } from '../context/WeatherContext.jsx';

export default function SavedCities() {
  const { savedCities, selectCity, removeCity, location } = useWeather();
  if (savedCities.length === 0) return null;

  return (
    <div className="saved-cities animate-in">
      {savedCities.map((city, i) => (
        <button
          key={i}
          className={`city-chip glass-card ${city.name === location?.name ? 'active' : ''}`}
          onClick={() => selectCity(city)}
        >
          <span>{city.name}</span>
          <span
            className="chip-remove"
            onClick={(e) => { e.stopPropagation(); removeCity(city.name); }}
          >×</span>
        </button>
      ))}
    </div>
  );
}
