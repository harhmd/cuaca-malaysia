const FORECAST_BASE = 'https://api.open-meteo.com/v1/forecast';
const AIR_QUALITY_BASE = 'https://air-quality-api.open-meteo.com/v1/air-quality';

/**
 * Fetch weather forecast data from Open-Meteo.
 * Returns current weather, hourly (24h), and daily (5-day) forecasts.
 */
export async function fetchWeather(lat, lon) {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current: [
      'temperature_2m', 'relative_humidity_2m', 'apparent_temperature',
      'is_day', 'precipitation', 'rain', 'weather_code',
      'cloud_cover', 'pressure_msl', 'surface_pressure',
      'wind_speed_10m', 'wind_direction_10m', 'wind_gusts_10m'
    ].join(','),
    hourly: [
      'temperature_2m', 'relative_humidity_2m', 'apparent_temperature',
      'precipitation_probability', 'precipitation', 'weather_code',
      'cloud_cover', 'visibility', 'wind_speed_10m', 'wind_direction_10m',
      'uv_index', 'is_day'
    ].join(','),
    daily: [
      'weather_code', 'temperature_2m_max', 'temperature_2m_min',
      'apparent_temperature_max', 'apparent_temperature_min',
      'sunrise', 'sunset', 'daylight_duration',
      'uv_index_max', 'precipitation_sum', 'precipitation_probability_max',
      'wind_speed_10m_max', 'wind_gusts_10m_max', 'wind_direction_10m_dominant'
    ].join(','),
    timezone: 'Asia/Kuala_Lumpur',
    forecast_days: 6,
  });

  const res = await fetch(`${FORECAST_BASE}?${params}`);
  if (!res.ok) throw new Error(`Weather API error: ${res.status}`);
  return res.json();
}

/**
 * Fetch air quality data from Open-Meteo.
 */
export async function fetchAirQuality(lat, lon) {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current: [
      'us_aqi', 'pm10', 'pm2_5', 'carbon_monoxide',
      'nitrogen_dioxide', 'sulphur_dioxide', 'ozone'
    ].join(','),
    hourly: 'us_aqi',
    timezone: 'Asia/Kuala_Lumpur',
    forecast_days: 1,
  });

  const res = await fetch(`${AIR_QUALITY_BASE}?${params}`);
  if (!res.ok) throw new Error(`Air Quality API error: ${res.status}`);
  return res.json();
}

/**
 * Fetch both weather and air quality in parallel.
 */
export async function fetchAllData(lat, lon) {
  const [weather, airQuality] = await Promise.all([
    fetchWeather(lat, lon),
    fetchAirQuality(lat, lon),
  ]);
  return { weather, airQuality };
}
