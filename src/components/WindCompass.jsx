import React from 'react';
import { useWeather } from '../context/WeatherContext.jsx';
import { getWindDirection } from '../utils/helpers.js';

export default function WindCompass() {
  const { weather } = useWeather();
  if (!weather) return null;
  const c = weather.current;
  const dir = getWindDirection(c.wind_direction_10m);
  const angle = c.wind_direction_10m;

  return (
    <div className="section-card glass-card animate-in" style={{ animationDelay: '0.3s' }}>
      <h3 className="section-title">🧭 Wind</h3>
      <div className="wind-content">
        <div className="compass">
          <svg viewBox="0 0 120 120" className="compass-svg">
            {['N', 'E', 'S', 'W'].map((d, i) => {
              const a = i * 90;
              const x = 60 + 50 * Math.sin(a * Math.PI / 180);
              const y = 60 - 50 * Math.cos(a * Math.PI / 180);
              return <text key={d} x={x} y={y} textAnchor="middle" dominantBaseline="central" className="compass-label">{d}</text>;
            })}
            <circle cx="60" cy="60" r="40" fill="none" stroke="var(--glass-border)" strokeWidth="1.5" />
            <circle cx="60" cy="60" r="28" fill="none" stroke="var(--glass-border)" strokeWidth="0.5" strokeDasharray="3" />
            <g transform={`rotate(${angle}, 60, 60)`}>
              <polygon points="60,22 55,60 60,55 65,60" fill="var(--accent)" opacity="0.9" />
              <polygon points="60,98 55,60 60,65 65,60" fill="var(--text-muted)" opacity="0.4" />
            </g>
            <circle cx="60" cy="60" r="4" fill="var(--accent)" />
          </svg>
        </div>
        <div className="wind-stats">
          <div className="wind-stat">
            <span className="wind-stat-label">Direction</span>
            <span className="wind-stat-value">{dir} ({c.wind_direction_10m}°)</span>
          </div>
          <div className="wind-stat">
            <span className="wind-stat-label">Speed</span>
            <span className="wind-stat-value">{c.wind_speed_10m} km/h</span>
          </div>
          <div className="wind-stat">
            <span className="wind-stat-label">Gusts</span>
            <span className="wind-stat-value">{c.wind_gusts_10m} km/h</span>
          </div>
        </div>
      </div>
    </div>
  );
}
