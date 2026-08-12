/**
 * Cuaca Malaysia — Main Application Entry Point
 * Orchestrates data fetching, state management, and UI rendering.
 */
import './style.css';
import { locations, DEFAULT_LOCATION, getLocation, getGroupedLocations } from './locations.js';
import { fetchAllData } from './api.js';
import { getWeatherBackground, getCurrentHourIndex } from './utils.js';
import { renderCurrentWeather } from './components/CurrentWeather.js';
import { renderHourlyForecast } from './components/HourlyForecast.js';
import { renderDailyForecast } from './components/DailyForecast.js';
import { renderAirQuality } from './components/AirQuality.js';
import { renderUVIndex } from './components/UVIndex.js';
import { renderWeatherDetails } from './components/WeatherDetails.js';

// --- State ---
let currentLocationName = localStorage.getItem('cuaca-location') || DEFAULT_LOCATION;
let weatherData = null;
let isLoading = false;

// --- DOM References ---
const app = document.getElementById('app');
const mainContent = document.getElementById('main-content');
const locationSelect = document.getElementById('location-select');

// --- Initialize ---
function init() {
  populateLocationSelect();
  locationSelect.value = currentLocationName;
  locationSelect.addEventListener('change', onLocationChange);
  loadWeatherData(currentLocationName);
}

/**
 * Populate the location dropdown with grouped options.
 */
function populateLocationSelect() {
  const groups = getGroupedLocations();
  let html = '';

  // Federal Territories first, then States
  for (const groupName of ['Federal Territories', 'States']) {
    const locs = groups[groupName];
    if (!locs) continue;
    html += `<optgroup label="${groupName}">`;
    for (const loc of locs) {
      const label = loc.capital ? `${loc.name} (${loc.capital})` : loc.name;
      html += `<option value="${loc.name}">${label}</option>`;
    }
    html += `</optgroup>`;
  }

  locationSelect.innerHTML = html;
}

/**
 * Handle location change from dropdown.
 */
function onLocationChange(e) {
  const name = e.target.value;
  currentLocationName = name;
  localStorage.setItem('cuaca-location', name);
  loadWeatherData(name);
}

/**
 * Fetch weather data and render the UI.
 */
async function loadWeatherData(locationName) {
  if (isLoading) return;
  isLoading = true;

  const location = getLocation(locationName);
  if (!location) {
    showError('Location not found', `Could not find data for "${locationName}".`);
    isLoading = false;
    return;
  }

  showLoading();

  try {
    const data = await fetchAllData(location.lat, location.lon);
    weatherData = data;
    renderWeatherUI(data, locationName);
  } catch (err) {
    console.error('Failed to load weather data:', err);
    showError('Failed to load weather data', 'Please check your internet connection and try again.');
  } finally {
    isLoading = false;
  }
}

/**
 * Render the complete weather UI.
 */
function renderWeatherUI(data, locationName) {
  const { weather, airQuality } = data;

  // Update dynamic background
  const bgClass = getWeatherBackground(
    weather.current.weather_code,
    weather.current.is_day === 1
  );
  app.className = bgClass;

  // Get current UV from hourly data
  const currentHourIdx = Math.max(0, getCurrentHourIndex(weather.hourly.time));
  const currentUV = weather.hourly.uv_index?.[currentHourIdx] ?? weather.daily.uv_index_max?.[0];

  // Build the main content sections
  mainContent.innerHTML = `
    <div id="section-current"></div>
    <div id="section-hourly"></div>
    <div id="section-daily"></div>
    <div class="grid-2">
      <div id="section-aqi"></div>
      <div id="section-uv"></div>
    </div>
    <div id="section-details"></div>
    <p class="last-updated">Last updated: ${new Date().toLocaleTimeString('en-MY', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Kuala_Lumpur',
    })}</p>
  `;

  // Render each section
  renderCurrentWeather(document.getElementById('section-current'), weather.current, locationName);
  renderHourlyForecast(document.getElementById('section-hourly'), weather.hourly);
  renderDailyForecast(document.getElementById('section-daily'), weather.daily);
  renderAirQuality(document.getElementById('section-aqi'), airQuality.current);
  renderUVIndex(document.getElementById('section-uv'), currentUV);
  renderWeatherDetails(document.getElementById('section-details'), {
    current: weather.current,
    hourly: weather.hourly,
    daily: weather.daily,
  });
}

/**
 * Show loading state.
 */
function showLoading() {
  mainContent.innerHTML = `
    <div class="loading">
      <div class="loading-spinner" aria-hidden="true"></div>
      <p class="loading-text">Fetching weather data...</p>
    </div>
  `;
}

/**
 * Show error state with retry button.
 */
function showError(title, message) {
  mainContent.innerHTML = `
    <div class="error-state">
      <span class="error-icon" aria-hidden="true">⚠️</span>
      <h2 class="error-title">${title}</h2>
      <p class="error-message">${message}</p>
      <button class="error-retry" id="retry-btn">Try Again</button>
    </div>
  `;
  document.getElementById('retry-btn')?.addEventListener('click', () => {
    loadWeatherData(currentLocationName);
  });
}

// --- Boot ---
document.addEventListener('DOMContentLoaded', init);
