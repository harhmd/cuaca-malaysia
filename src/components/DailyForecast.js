import { getWeatherIcon, getWeatherDescription, formatTemp, formatDay } from '../utils.js';

/**
 * Render the 5-day daily forecast.
 */
export function renderDailyForecast(container, dailyData) {
  if (!dailyData || !container) return;

  const numDays = Math.min(6, dailyData.time.length);

  // Find the overall min/max across all days for the temperature bar
  let overallMin = Infinity, overallMax = -Infinity;
  for (let i = 0; i < numDays; i++) {
    overallMin = Math.min(overallMin, dailyData.temperature_2m_min[i]);
    overallMax = Math.max(overallMax, dailyData.temperature_2m_max[i]);
  }
  const range = overallMax - overallMin || 1;

  const rowsHtml = [];
  for (let i = 0; i < numDays; i++) {
    const dayName = formatDay(dailyData.time[i]);
    const icon = getWeatherIcon(dailyData.weather_code[i], true, 32);
    const maxTemp = formatTemp(dailyData.temperature_2m_max[i]);
    const minTemp = formatTemp(dailyData.temperature_2m_min[i]);
    const precipProb = dailyData.precipitation_probability_max[i] ?? 0;

    // Calculate the bar position and width relative to the overall range
    const barLeft = ((dailyData.temperature_2m_min[i] - overallMin) / range) * 100;
    const barWidth = ((dailyData.temperature_2m_max[i] - dailyData.temperature_2m_min[i]) / range) * 100;

    rowsHtml.push(`
      <div class="daily-row fade-in-delay">
        <span class="daily-day">${dayName}</span>
        <div class="daily-icon" title="${getWeatherDescription(dailyData.weather_code[i])}">${icon}</div>
        <div class="daily-temps">
          <span class="daily-temp-min">${minTemp}</span>
          <div class="daily-temp-bar">
            <div class="daily-temp-bar-fill" style="left: ${barLeft}%; width: ${Math.max(barWidth, 8)}%;"></div>
          </div>
          <span class="daily-temp-max">${maxTemp}</span>
        </div>
        <div class="daily-precip">
          ${precipProb > 0 ? `💧 ${precipProb}%` : ''}
        </div>
      </div>
    `);
  }

  container.innerHTML = `
    <div class="card daily-forecast fade-in">
      <h2 class="section-title"><span class="section-emoji" aria-hidden="true">📅</span> 5-Day Forecast</h2>
      ${rowsHtml.join('')}
    </div>
  `;
}
