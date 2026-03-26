import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { fetchWeatherByCoords, fetchAirQuality, geocodeCity } from '../utils/api.js';
import { addRecentSearch, getSavedCities, saveCityToStorage, removeCityFromStorage } from '../utils/helpers.js';

const WeatherContext = createContext();

export const useWeather = () => useContext(WeatherContext);

export function WeatherProvider({ children }) {
  const [weather, setWeather] = useState(null);
  const [aqi, setAqi] = useState(null);
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const [savedCities, setSavedCities] = useState(() => getSavedCities());
  const [expandedDay, setExpandedDay] = useState(null);

  const toggleTheme = () => {
    setTheme(prev => {
      const next = prev === 'dark' ? 'light' : 'dark';
      localStorage.setItem('theme', next);
      return next;
    });
  };

  const fetchData = useCallback(async (lat, lon, locInfo) => {
    try {
      setLoading(true);
      setError(null);
      // Fetch weather first — don't wait for AQI
      const weatherData = await fetchWeatherByCoords(lat, lon);
      setWeather(weatherData);
      setLocation(locInfo);
      setLoading(false);
      // Fetch AQI in the background — non-blocking
      fetchAirQuality(lat, lon).then(aqiData => setAqi(aqiData)).catch(() => setAqi(null));
    } catch (err) {
      setError(err.message || 'Failed to fetch weather data');
      setLoading(false);
    }
  }, []);


  const searchCity = useCallback(async (cityName) => {
    try {
      setLoading(true);
      setError(null);
      const results = await geocodeCity(cityName);
      if (!results.length) throw new Error('City not found. Try another search.');
      const { latitude, longitude, name, country, admin1 } = results[0];
      const locInfo = { name, country, admin1, latitude, longitude };
      addRecentSearch(name);
      await fetchData(latitude, longitude, locInfo);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }, [fetchData]);

  const selectCity = useCallback(async (city) => {
    const locInfo = { name: city.name, country: city.country, admin1: city.admin1, latitude: city.latitude, longitude: city.longitude };
    await fetchData(city.latitude, city.longitude, locInfo);
  }, [fetchData]);

  const saveCity = useCallback(() => {
    if (!location) return;
    saveCityToStorage(location);
    setSavedCities(getSavedCities());
  }, [location]);

  const removeCity = useCallback((name) => {
    removeCityFromStorage(name);
    setSavedCities(getSavedCities());
  }, []);

  const detectLocation = useCallback(() => {
    if (!navigator.geolocation) {
      searchCity('London');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        const locInfo = { name: 'Current Location', country: '', latitude, longitude };
        await fetchData(latitude, longitude, locInfo);
      },
      () => searchCity('London'),
      { timeout: 5000 }
    );
  }, [fetchData, searchCity]);

  useEffect(() => {
    detectLocation();
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const value = {
    weather, aqi, location, loading, error, theme, savedCities,
    expandedDay, setExpandedDay,
    toggleTheme, searchCity, selectCity, saveCity, removeCity, detectLocation,
  };

  return <WeatherContext.Provider value={value}>{children}</WeatherContext.Provider>;
}
