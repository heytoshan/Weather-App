import React, { useRef } from 'react';
import { useWeather } from '../context/WeatherContext.jsx';
import { getWeatherEmoji } from '../utils/weatherCodes.js';

export default function HourlyForecast() {
  const { weather } = useWeather();
  const scrollRef = useRef(null);
  if (!weather) return null;

  const now = new Date();
  const hourly = weather.hourly;
  const startIdx = hourly.time.findIndex(t => new Date(t) >= now);
  const hours = hourly.time.slice(startIdx, startIdx + 24);

  return (
    <div className="section-card glass-card animate-in" style={{ animationDelay: '0.15s' }}>
      <h3 className="section-title">⏱️ Hourly Forecast</h3>
      <div className="hourly-scroll" ref={scrollRef}>
        {hours.map((t, i) => {
          const idx = startIdx + i;
          const time = new Date(t);
          const label = i === 0 ? 'Now' : time.toLocaleTimeString('en-US', { hour: 'numeric', hour12: true });
          return (
            <div key={t} className="hourly-item">
              <span className="hourly-time">{label}</span>
              <span className="hourly-emoji">{getWeatherEmoji(hourly.weather_code[idx])}</span>
              <span className="hourly-temp">{Math.round(hourly.temperature_2m[idx])}°</span>
              {hourly.precipitation_probability[idx] > 0 && (
                <span className="hourly-precip">💧{hourly.precipitation_probability[idx]}%</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
