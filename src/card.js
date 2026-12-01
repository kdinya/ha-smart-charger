// === Module: src/card.js ===
// Custom Element definition and lifecycle

class HaSmartCharger extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._config = null;
    this._hass = null;
    this._activeTab = 'home';
    this._data = {};
    this._rendered = false;
  }

  static getStubConfig() {
    return {
      name: 'XY6020L',
      language: 'uk',
      safe_mode: true
    };
  }

  setConfig(config) {
    this._config = {
      ...DEFAULT_CONFIG,
      ...config,
      entities: {
        ...DEFAULT_CONFIG.entities,
        ...(config && config.entities ? config.entities : {})
      }
    };
    this._lang = (this._config.language && I18N[this._config.language]) ? this._config.language : 'uk';
    this._t = I18N[this._lang];
    this._safeMode = this._config.safe_mode !== false; // За замовчуванням безпечний режим увімкнено
  }

  set hass(hass) {
    this._hass = hass;
    this._data = this._extractData(hass);

    if (!this._rendered) {
      this._render();
      this._rendered = true;
    } else {
      this._update(this._data);
    }
  }

  _extractData(hass) {
    if (!hass || !this._config) return {};
    const e = this._config.entities;

    const getState = (entityId, fallback = '--') => {
      if (!entityId || !hass.states[entityId]) return fallback;
      const s = hass.states[entityId].state;
      return (s === 'unavailable' || s === 'unknown') ? fallback : s;
    };

    const vRaw = parseFloat(getState(e.voltage, 0));
    const iRaw = parseFloat(getState(e.current, 0));
    const pRaw = parseFloat(getState(e.power, 0));

    return {
      voltage: !isNaN(vRaw) && vRaw > 0 ? vRaw.toFixed(2) : getState(e.voltage, '0.00'),
      current: !isNaN(iRaw) && iRaw > 0 ? iRaw.toFixed(3) : getState(e.current, '0.000'),
      power: !isNaN(pRaw) && pRaw > 0 ? pRaw.toFixed(2) : getState(e.power, '0.00'),
      energy: getState(e.energy, '0.0'),
      voltage_set: getState(e.voltage_set, '14.40'),
      current_set: getState(e.current_set, '5.000'),
      output: getState(e.output, 'off'),
      mode: getState(e.mode, 'CV'),
      protection: getState(e.protection, 'normal'),
      temperature: getState(e.temperature, '32'),
      wifi: getState(e.wifi, '-58'),
      link: getState(e.link, 'on')
    };
  }

  _render() {
    const t = this._t;
    const d = this._data;
    const isOnline = d.link === 'on' || d.link !== 'off';

    this.shadowRoot.innerHTML = `
      <style>${CARD_STYLES}</style>
      <div class="ha-card-container">
        <!-- Desktop Sidebar -->
        <div class="sidebar">
          <button class="nav-btn ${this._activeTab === 'home' ? 'active' : ''}" data-tab="home" title="${t.nav_home}">
            <svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
            <span>${t.nav_home}</span>
          </button>
          <button class="nav-btn ${this._activeTab === 'charts' ? 'active' : ''}" data-tab="charts" title="${t.nav_charts}">
            <svg viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
            <span>${t.nav_charts}</span>
          </button>
          <button class="nav-btn ${this._activeTab === 'about' ? 'active' : ''}" data-tab="about" title="${t.nav_about}">
            <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
            <span>${t.nav_about}</span>
          </button>

          <div class="sidebar-bottom">
            <div class="device-badge-icon">⚡</div>
            <div class="device-badge-name">XY6020L</div>
          </div>
        </div>

        <!-- Main Workspace -->
        <div class="workspace">
          <!-- Mobile Top Navigation -->
          <div class="mobile-nav">
            <button class="nav-btn ${this._activeTab === 'home' ? 'active' : ''}" data-tab="home">
              <svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path></svg>
              <span>${t.nav_home}</span>
            </button>
            <button class="nav-btn ${this._activeTab === 'charts' ? 'active' : ''}" data-tab="charts">
              <svg viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
              <span>${t.nav_charts}</span>
            </button>
            <button class="nav-btn ${this._activeTab === 'about' ? 'active' : ''}" data-tab="about">
              <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle></svg>
              <span>${t.nav_about}</span>
            </button>
          </div>

          <!-- Top Header -->
          <div class="top-header">
            <div class="title-group">
              <h1>${this._config.name || t.title}</h1>
              <p>${t.subtitle} · v${CARD_VERSION}</p>
            </div>

            <div class="status-chips">
              <div class="chip ${isOnline ? 'chip-online' : ''}" id="chip-status">
                <span class="${isOnline ? 'dot-online' : 'dot-offline'}"></span>
                <span>${isOnline ? t.status_online : t.status_offline}</span>
              </div>
              <div class="chip" id="chip-wifi">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12.55a11 11 0 0 1 14.08 0"></path><path d="M1.42 9a16 16 0 0 1 21.16 0"></path><path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path><line x1="12" y1="20" x2="12.01" y2="20"></line></svg>
                <span>Wi-Fi ${d.wifi} dBm</span>
              </div>
              <div class="chip" id="chip-temp">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"></path></svg>
                <span>${d.temperature} °C</span>
              </div>
            </div>
          </div>

          <!-- Safe Mode Banner (Safety-first) -->
          ${this._safeMode ? renderSafeModeBanner(t) : ''}

          <!-- Dashboard Grid -->
          <div class="dashboard-grid">
            <!-- 3D Volumetric PSU Component -->
            <div class="psu-unit-card">
              ${renderPsu3D(d)}
            </div>

            <!-- Telemetry & Gauges Column -->
            <div class="telemetry-column">
              ${renderGauges(d, t)}
              ${renderStatCards(d, t)}
            </div>
          </div>

          <!-- Hardware Diagnostics and Fan Status -->
          ${renderProtectionsAndFan(d, t)}

          <!-- History Chart -->
          ${renderHistoryChart(null, t)}
        </div>
      </div>
    `;

    this._bindEvents();
  }

  _bindEvents() {
    const navBtns = this.shadowRoot.querySelectorAll('.nav-btn');
    navBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const tab = btn.getAttribute('data-tab');
        if (tab) {
          this._activeTab = tab;
          navBtns.forEach(b => b.classList.toggle('active', b.getAttribute('data-tab') === tab));
        }
      });
    });
  }

  _update(d) {
    if (!this.shadowRoot) return;

    // Update 3D PSU component
    updatePsu3D(this.shadowRoot, d);

    // Update Gauges
    const gvVal = this.shadowRoot.querySelector('#gauge-v-val');
    if (gvVal) gvVal.innerHTML = `${d.voltage}<span class="unit">V</span>`;
    const gvSet = this.shadowRoot.querySelector('#gauge-v-set');
    if (gvSet) gvSet.textContent = `${d.voltage_set} V`;

    const giVal = this.shadowRoot.querySelector('#gauge-i-val');
    if (giVal) giVal.innerHTML = `${d.current}<span class="unit">A</span>`;
    const giSet = this.shadowRoot.querySelector('#gauge-i-set');
    if (giSet) giSet.textContent = `${d.current_set} A`;

    // Update Stat Cards
    const spVal = this.shadowRoot.querySelector('#stat-p-val');
    if (spVal) spVal.innerHTML = `${d.power} <span style="font-size:13px;color:#94a3b8;">W</span>`;
    const spBar = this.shadowRoot.querySelector('#stat-p-bar');
    if (spBar) {
      const p = parseFloat(d.power) || 0;
      spBar.style.width = `${Math.min(100, Math.max(0, (p / 1200) * 100))}%`;
    }

    const seVal = this.shadowRoot.querySelector('#stat-e-val');
    if (seVal) seVal.innerHTML = `${d.energy} <span style="font-size:13px;color:#94a3b8;">Wh</span>`;
    const seBar = this.shadowRoot.querySelector('#stat-e-bar');
    if (seBar) {
      const e = parseFloat(d.energy) || 0;
      seBar.style.width = `${Math.min(100, Math.max(0, (e / 500) * 100))}%`;
    }

    // Update Chips
    const chipTemp = this.shadowRoot.querySelector('#chip-temp span');
    if (chipTemp) chipTemp.textContent = `${d.temperature} °C`;
    const chipWifi = this.shadowRoot.querySelector('#chip-wifi span');
    if (chipWifi) chipWifi.textContent = `Wi-Fi ${d.wifi} dBm`;

    // Update Fan spinner
    const fanInd = this.shadowRoot.querySelector('#fan-indicator');
    if (fanInd) {
      const isFanSpinning = (parseFloat(d.temperature) || 0) > 30 || (d.output === 'on');
      fanInd.classList.toggle('spinning', isFanSpinning);
    }
  }

  getCardSize() {
    return 6;
  }
}

if (!customElements.get('ha-smart-charger')) {
  customElements.define('ha-smart-charger', HaSmartCharger);
}

window.customCards = window.customCards || [];
if (!window.customCards.some(c => c.type === 'ha-smart-charger')) {
  window.customCards.push({
    type: 'ha-smart-charger',
    name: 'XY6020L Smart Charger Card',
    description: '3D Photorealistic Smart Power Supply Card with Safe Monitoring Mode',
    preview: true,
    documentationURL: 'https://github.com/kdinya/ha-smart-charger'
  });
}
