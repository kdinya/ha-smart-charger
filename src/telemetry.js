// === Module: src/telemetry.js ===
// Read-Only Safe Telemetry Panels and Gauges

function renderSafeModeBanner(t) {
  return `
    <div class="safe-mode-banner">
      <div class="safe-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
        </svg>
      </div>
      <div class="safe-text">
        <h4>${t.safe_banner_title}</h4>
        <p>${t.safe_banner_desc}</p>
      </div>
    </div>
  `;
}

function renderGauges(data, t) {
  const v = data.voltage || '0.00';
  const vSet = data.voltage_set || '--';
  const i = data.current || '0.000';
  const iSet = data.current_set || '--';

  return `
    <div class="gauges-row">
      <div class="gauge-tile">
        <div class="label">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0284c7" stroke-width="2.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
          ${t.voltage}
        </div>
        <div class="value" id="gauge-v-val">${v}<span class="unit">V</span></div>
        <div class="subtext">🔒 ${t.set_target}: <strong id="gauge-v-set">${vSet} V</strong></div>
      </div>

      <div class="gauge-tile">
        <div class="label">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#16a34a" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><path d="M12 6v12M8 10h8"></path></svg>
          ${t.current}
        </div>
        <div class="value" id="gauge-i-val">${i}<span class="unit">A</span></div>
        <div class="subtext">🔒 ${t.set_target}: <strong id="gauge-i-set">${iSet} A</strong></div>
      </div>
    </div>
  `;
}

function renderStatCards(data, t) {
  const p = parseFloat(data.power) || 0;
  const pPercent = Math.min(100, Math.max(0, (p / 1200) * 100));
  const e = parseFloat(data.energy) || 0;
  const ePercent = Math.min(100, Math.max(0, (e / 500) * 100));

  return `
    <div class="stats-row">
      <div class="stat-card">
        <div class="header">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0284c7" stroke-width="2.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path></svg>
          ${t.power}
        </div>
        <div class="number" id="stat-p-val">${data.power || '0.0'} <span style="font-size:13px;color:#94a3b8;">W</span></div>
        <div class="bar-bg">
          <div class="bar-fill-power" id="stat-p-bar" style="width: ${pPercent}%;"></div>
        </div>
      </div>

      <div class="stat-card">
        <div class="header">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#16a34a" stroke-width="2.5"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
          ${t.energy}
        </div>
        <div class="number" id="stat-e-val">${data.energy || '0.0'} <span style="font-size:13px;color:#94a3b8;">Wh</span></div>
        <div class="bar-bg">
          <div class="bar-fill-energy" id="stat-e-bar" style="width: ${ePercent}%;"></div>
        </div>
      </div>
    </div>
  `;
}

function renderProtectionsAndFan(data, t) {
  const isFanSpinning = (parseFloat(data.temperature) || 0) > 30 || (data.output === 'on');
  return `
    <div class="hardware-status-row">
      <div class="status-box">
        <h3>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16a34a" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
          ${t.protections}
        </h3>
        <div class="protection-list">
          <div class="protection-item">
            <span>OVP (Захист від перенапруги)</span>
            <span class="badge-ok">62.0 V</span>
          </div>
          <div class="protection-item">
            <span>OCP (Захист від перевантаження струмом)</span>
            <span class="badge-ok">20.5 A</span>
          </div>
          <div class="protection-item">
            <span>OTP (Захист від перегріву)</span>
            <span class="badge-ok">75.0 °C</span>
          </div>
        </div>
      </div>

      <div class="status-box fan-indicator-card">
        <div class="fan-circle ${isFanSpinning ? 'spinning' : ''}" id="fan-indicator">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="2"></circle>
            <path d="M12 10c0-3.3-2.7-6-6-6 0 3.3 2.7 6 6 6z"></path>
            <path d="M14 12c3.3 0 6-2.7 6-6 0 3.3-2.7 6-6 6z"></path>
            <path d="M12 14c0 3.3 2.7 6 6 6 0-3.3-2.7-6-6-6z"></path>
            <path d="M10 12c-3.3 0-6 2.7-6 6 0-3.3 2.7-6 6-6z"></path>
          </svg>
        </div>
        <div style="font-size:12px;font-weight:700;color:#334155;">${t.fan}: ${data.fan || t.fan_auto}</div>
      </div>
    </div>
  `;
}

function renderHistoryChart(history, t) {
  const points = (history && history.length > 1) ? history : [
    { v: 14.38, i: 4.2, p: 60.4 },
    { v: 14.39, i: 4.22, p: 60.7 },
    { v: 14.40, i: 4.25, p: 61.2 },
    { v: 14.40, i: 4.25, p: 61.2 },
    { v: 14.41, i: 4.24, p: 61.1 }
  ];

  const w = 500;
  const h = 100;
  const step = w / (points.length - 1);

  const vPath = points.map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${idx * step} ${h - (pt.v / 20) * h}`).join(' ');
  const iPath = points.map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${idx * step} ${h - (pt.i / 10) * h}`).join(' ');

  return `
    <div class="chart-box">
      <div class="chart-header">
        <h3>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0284c7" stroke-width="2.5"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
          ${t.nav_charts}
        </h3>
        <div class="chart-legend">
          <div class="legend-item"><div class="legend-dot" style="background:#0284c7;"></div>${t.voltage}</div>
          <div class="legend-item"><div class="legend-dot" style="background:#16a34a;"></div>${t.current}</div>
        </div>
      </div>
      <div class="chart-svg-container">
        <svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" style="width:100%;height:100%;">
          <line x1="0" y1="25" x2="${w}" y2="25" stroke="#f1f5f9" stroke-width="1" stroke-dasharray="4" />
          <line x1="0" y1="50" x2="${w}" y2="50" stroke="#f1f5f9" stroke-width="1" stroke-dasharray="4" />
          <line x1="0" y1="75" x2="${w}" y2="75" stroke="#f1f5f9" stroke-width="1" stroke-dasharray="4" />
          <path d="${vPath}" fill="none" stroke="#0284c7" stroke-width="2.5" />
          <path d="${iPath}" fill="none" stroke="#16a34a" stroke-width="2" />
        </svg>
      </div>
    </div>
  `;
}
