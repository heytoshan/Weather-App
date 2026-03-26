import React from 'react';
import { useWeather } from '../context/WeatherContext.jsx';
import { getDaylightProgress, formatTime } from '../utils/helpers.js';

export default function SunriseSunset() {
  const { weather } = useWeather();
  if (!weather) return null;
  const sunrise = weather.daily.sunrise[0];
  const sunset = weather.daily.sunset[0];
  const progress = getDaylightProgress(sunrise, sunset);
  const sunriseTime = formatTime(sunrise);
  const sunsetTime = formatTime(sunset);
  const angle = progress * 180;

  return (
    <div className="section-card glass-card animate-in" style={{ animationDelay: '0.25s' }}>
      <h3 className="section-title">🌅 Sunrise & Sunset</h3>
      <div className="sun-arc-container">
        <svg viewBox="0 0 200 110" className="sun-arc-svg">
          <defs>
            <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f97316" />
              <stop offset="50%" stopColor="#facc15" />
              <stop offset="100%" stopColor="#f97316" />
            </linearGradient>
          </defs>
          <path d="M 10 100 A 90 90 0 0 1 190 100" fill="none" stroke="var(--glass-border)" strokeWidth="3" />
          <path d="M 10 100 A 90 90 0 0 1 190 100" fill="none" stroke="url(#arcGrad)" strokeWidth="3"
            strokeDasharray={`${progress * 283} 283`} />
          {progress > 0 && progress < 1 && (
            <circle
              cx={100 + 90 * Math.cos(Math.PI - (angle * Math.PI / 180))}
              cy={100 - 90 * Math.sin(angle * Math.PI / 180)}
              r="8" fill="#facc15" className="sun-dot"
            />
          )}
          <line x1="10" y1="100" x2="190" y2="100" stroke="var(--glass-border)" strokeWidth="1" strokeDasharray="4" />
        </svg>
        <div className="sun-times">
          <div className="sun-time">
            <span className="sun-label">Sunrise</span>
            <span className="sun-value">{sunriseTime}</span>
          </div>
          <div className="sun-time">
            <span className="sun-label">Sunset</span>
            <span className="sun-value">{sunsetTime}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
