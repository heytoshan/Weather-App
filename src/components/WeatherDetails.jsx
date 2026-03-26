import React from 'react';
import { useWeather } from '../context/WeatherContext.jsx';
import { getWindDirection, getUVLabel } from '../utils/helpers.js';

export default function WeatherDetails() {
  const { weather } = useWeather();
  if (!weather) return null;
  const c = weather.current;
  const uv = getUVLabel(c.uv_index);
  const windDir = getWindDirection(c.wind_direction_10m);
  const precip = weather.daily.precipitation_probability_max?.[0] || 0;

  const items = [
    { label: 'Feels Like', value: `${Math.round(c.apparent_temperature)}°`, icon: '🌡️' },
    { label: 'Humidity', value: `${c.relative_humidity_2m}%`, icon: '💧' },
    { label: 'Wind', value: `${c.wind_speed_10m} km/h ${windDir}`, icon: '💨' },
    { label: 'UV Index', value: `${Math.round(c.uv_index)} · ${uv.text}`, icon: '☀️', color: uv.color },
    { label: 'Precipitation', value: `${precip}%`, icon: '🌧️' },
    { label: 'Pressure', value: `${Math.round(c.pressure_msl)} hPa`, icon: '⏲️' },
  ];

  return (
    <div className="details-grid animate-in" style={{ animationDelay: '0.1s' }}>
      {items.map((item, i) => (
        <div key={i} className="detail-card glass-card">
          <div className="detail-icon">{item.icon}</div>
          <div className="detail-info">
            <span className="detail-label">{item.label}</span>
            <span className="detail-value" style={item.color ? { color: item.color } : {}}>{item.value}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
