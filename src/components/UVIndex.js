import { getUVLevel } from '../utils.js';

/**
 * Render the UV Index semi-circle gauge.
 */
export function renderUVIndex(container, uvValue) {
  if (uvValue === undefined || uvValue === null || !container) return;

  const uv = Math.round(uvValue * 10) / 10;
  const levelInfo = getUVLevel(uv);

  // Calculate needle rotation: 0 UV = -90deg (left), 11+ UV = +90deg (right)
  const maxUv = 11;
  const clampedUv = Math.min(Math.max(uv, 0), maxUv);
  const degrees = (clampedUv / maxUv) * 180 - 90;

  const svgGauge = `
    <svg viewBox="0 0 200 115" class="uv-gauge-svg" role="img" aria-label="UV Index gauge showing ${uv}">
      <defs>
        <linearGradient id="uv-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#4CAF50" />
          <stop offset="25%" stop-color="#FFC107" />
          <stop offset="50%" stop-color="#FF9800" />
          <stop offset="75%" stop-color="#F44336" />
          <stop offset="100%" stop-color="#9C27B0" />
        </linearGradient>
      </defs>
      <!-- Background arc -->
      <path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="14" stroke-linecap="round" />
      <!-- Colored arc -->
      <path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="url(#uv-gradient)" stroke-width="14" stroke-linecap="round" />
      <!-- Needle -->
      <g transform="translate(100, 100) rotate(${degrees})">
        <line x1="0" y1="0" x2="0" y2="-65" stroke="${levelInfo.color}" stroke-width="3" stroke-linecap="round" />
        <circle cx="0" cy="0" r="6" fill="${levelInfo.color}" />
        <circle cx="0" cy="0" r="3" fill="#fff" />
      </g>
    </svg>
  `;

  container.innerHTML = `
    <div class="card uv-index fade-in">
      <h2 class="section-title"><span class="section-emoji" aria-hidden="true">☀️</span> UV Index</h2>
      <div class="uv-gauge">
        ${svgGauge}
      </div>
      <div class="uv-value" style="color: ${levelInfo.color};">${uv}</div>
      <div class="uv-level" style="color: ${levelInfo.color};">${levelInfo.level}</div>
      <p class="uv-advice">${levelInfo.advice}</p>
    </div>
  `;
}
