import { getAQILevel } from '../utils.js';

/**
 * Render the air quality index section with pollutant breakdown.
 */
export function renderAirQuality(container, aqData) {
  if (!aqData || !container) return;

  const aqi = aqData.us_aqi;
  const levelInfo = getAQILevel(aqi);

  const pollutants = [
    { name: 'PM2.5', value: aqData.pm2_5, unit: 'µg/m³', max: 75 },
    { name: 'PM10', value: aqData.pm10, unit: 'µg/m³', max: 150 },
    { name: 'O₃', value: aqData.ozone, unit: 'µg/m³', max: 200 },
    { name: 'NO₂', value: aqData.nitrogen_dioxide, unit: 'µg/m³', max: 200 },
    { name: 'SO₂', value: aqData.sulphur_dioxide, unit: 'µg/m³', max: 350 },
    { name: 'CO', value: aqData.carbon_monoxide, unit: 'µg/m³', max: 15000 },
  ];

  const pollutantHtml = pollutants
    .map((p) => {
      const val = p.value ?? 0;
      const percentage = Math.min(100, (val / p.max) * 100);
      return `
      <div class="pollutant-item">
        <div class="pollutant-header">
          <span class="pollutant-name">${p.name}</span>
          <span class="pollutant-value">${val != null ? Math.round(val * 10) / 10 : '--'} <small>${p.unit}</small></span>
        </div>
        <div class="pollutant-bar">
          <div class="pollutant-bar-fill" style="width: ${percentage}%; background-color: ${levelInfo.color};"></div>
        </div>
      </div>`;
    })
    .join('');

  container.innerHTML = `
    <div class="card air-quality fade-in">
      <h2 class="section-title"><span class="section-emoji" aria-hidden="true">🌬️</span> Air Quality</h2>
      <div class="aqi-display">
        <div class="aqi-value" style="color: ${levelInfo.color};">${aqi ?? '--'}</div>
        <div class="aqi-info">
          <span class="aqi-level" style="background-color: ${levelInfo.color}; color: ${levelInfo.textColor};">${levelInfo.level}</span>
          <span class="aqi-label">US AQI</span>
        </div>
      </div>
      <div class="pollutant-list">
        ${pollutantHtml}
      </div>
    </div>
  `;
}
