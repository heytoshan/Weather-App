import React from 'react';
import { useWeather } from '../context/WeatherContext.jsx';
import { getSuggestions } from '../utils/helpers.js';

export default function SmartSuggestions() {
  const { weather } = useWeather();
  if (!weather) return null;

  const c = weather.current;
  const tips = getSuggestions({
    precipitation_probability: weather.daily.precipitation_probability_max?.[0] || 0,
    weather_code: c.weather_code,
    uv_index: c.uv_index,
    wind_speed: c.wind_speed_10m,
    temperature: c.temperature_2m,
  });

  return (
    <div className="section-card glass-card animate-in" style={{ animationDelay: '0.4s' }}>
      <h3 className="section-title">💡 Smart Tips</h3>
      <div className="tips-list">
        {tips.map((tip, i) => (
          <div key={i} className="tip-item">
            <span className="tip-icon">{tip.icon}</span>
            <span className="tip-text">{tip.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
