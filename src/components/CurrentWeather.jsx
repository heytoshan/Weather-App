import React from 'react';
import { useWeather } from '../context/WeatherContext.jsx';
import { getWeatherInfo, getWeatherEmoji } from '../utils/weatherCodes.js';

export default function CurrentWeather() {
  const { weather, location } = useWeather();
  if (!weather) return null;
  const c = weather.current;
  const info = getWeatherInfo(c.weather_code);
  const emoji = getWeatherEmoji(c.weather_code);
  const high = Math.round(weather.daily.temperature_2m_max[0]);
  const low = Math.round(weather.daily.temperature_2m_min[0]);
  const isDay = c.is_day;

  return (
    <div className="current-weather-hero animate-in">
      <div className="hero-glow" />
      <div className="hero-glow-2" />
      <div className="hero-content">
        <div className="hero-top-section">
          <div className="hero-location-section">
            <h1 className="hero-city-name">{location?.name}</h1>
            {location?.country && <p className="hero-country-name">{location.country}</p>}
          </div>
          
          <div className="hero-weather-section">
            <div className="hero-emoji-wrap">
              <div className="hero-emoji">{emoji}</div>
              <div className="hero-emoji-shadow">{emoji}</div>
            </div>
            <div className="hero-temp-wrap">
              <div className="hero-temp">{Math.round(c.temperature_2m)}°</div>
              <div className="hero-condition">{info.label}</div>
              <div className="hero-hilo">
                <span className="hero-hi">↑ {high}°</span>
                <span className="hero-lo">↓ {low}°</span>
              </div>
              <div className="hero-pills">
                <span className="hero-pill">🌡️ Feels {Math.round(c.apparent_temperature)}°</span>
                <span className="hero-pill">💧 {c.relative_humidity_2m}%</span>
                <span className="hero-pill">💨 {c.wind_speed_10m} km/h</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
