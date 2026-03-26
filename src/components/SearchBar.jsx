import React, { useState, useEffect, useRef } from 'react';
import { useWeather } from '../context/WeatherContext.jsx';
import { geocodeCity } from '../utils/api.js';
import { getRecentSearches } from '../utils/helpers.js';

export default function SearchBar() {
  const { searchCity, selectCity, detectLocation, location, saveCity, savedCities } = useWeather();
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const debounceRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) setShowDropdown(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleInput = (value) => {
    setQuery(value);
    clearTimeout(debounceRef.current);
    if (value.length < 2) { setSuggestions([]); return; }
    debounceRef.current = setTimeout(async () => {
      try {
        const results = await geocodeCity(value);
        setSuggestions(results.slice(0, 5));
      } catch { setSuggestions([]); }
    }, 300);
  };

  const handleSelect = (city) => {
    setQuery('');
    setSuggestions([]);
    setShowDropdown(false);
    selectCity(city);
  };

  const handleSearch = (e) => {
    if (e.key === 'Enter' && query.trim()) {
      searchCity(query.trim());
      setQuery('');
      setSuggestions([]);
      setShowDropdown(false);
    }
  };

  const handleFocus = () => {
    setRecentSearches(getRecentSearches());
    setShowDropdown(true);
  };

  const isSaved = savedCities.some(c => c.name === location?.name);

  return (
    <div className="search-wrapper" ref={wrapperRef}>
      <div className="search-bar">
        <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <input
          type="text"
          placeholder="Search city..."
          value={query}
          onChange={(e) => handleInput(e.target.value)}
          onKeyDown={handleSearch}
          onFocus={handleFocus}
          className="search-input"
        />
        <button className="icon-btn" onClick={detectLocation} title="Use my location">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>
        </button>
        {location && (
          <button className="icon-btn" onClick={saveCity} title={isSaved ? 'City saved' : 'Save city'}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill={isSaved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
          </button>
        )}
      </div>

      {showDropdown && (suggestions.length > 0 || recentSearches.length > 0) && (
        <div className="search-dropdown glass-card">
          {suggestions.length > 0 ? (
            suggestions.map((s, i) => (
              <button key={i} className="dropdown-item" onClick={() => handleSelect(s)}>
                <span className="dropdown-city">{s.name}</span>
                <span className="dropdown-meta">{[s.admin1, s.country].filter(Boolean).join(', ')}</span>
              </button>
            ))
          ) : (
            <>
              {recentSearches.length > 0 && (
                <>
                  <div className="dropdown-label">Recent Searches</div>
                  {recentSearches.map((r, i) => (
                    <button key={i} className="dropdown-item" onClick={() => { searchCity(r); setShowDropdown(false); setQuery(''); }}>
                      <span className="dropdown-city">🕐 {r}</span>
                    </button>
                  ))}
                </>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
