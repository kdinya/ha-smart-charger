// === Module: src/card.js ===
/* ------------------------------------------------------------------ */
/*  Card                                                               */
/* ------------------------------------------------------------------ */
class HaSmartChargerCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._cfg = null; this._hass = null; this._built = false; this._r = {};
    this._samples = []; this._events = []; this._tab = 'chart'; this._locked = true;
    this._drag = {}; this._hold = {}; this._prev = null; this._histLoaded = false; this._lastChart = 0; this._lastSample = 0;
    this._pm = null; this._profile = null; this._soft = false; this._toastTimer = null; this._resolvedEntities = {};
  }

  /* ---- Lovelace API ---- */
  setConfig(config) {
    if (!config || typeof config !== 'object') throw new Error('ha-smart-charger: invalid configuration');
    this._cfg = { ...config, entities: { ...DEFAULT_ENTITIES, ...(config.entities || {}) } };
    this._lang = I18N[this._cfg.language] ? this._cfg.language : 'uk';
    this._key = `ha-smart-charger:${this._cfg.name || 'XY6020L'}`;
    this._minutes = clamp(Number(this._cfg.chart_minutes) || 40, 10, 240);
    this._locked = this._load('lock', true);
    this._soft = this._load('soft', false);
    this._profile = this._load('profile', null);
    this._events = this._load('events', []);
    this._build();
    this._update();
  }
  set hass(hass) { this._hass = hass; if (this._built) { this._update(); this._loadHistory(); } }
  getCardSize() { return 12; }
  getGridOptions() { return { columns: 12, rows: 'auto', min_columns: 6 }; }
  static getStubConfig() { return { type: 'custom:ha-smart-charger', name: 'XY6020L' }; }
  connectedCallback() { this._timer = setInterval(() => this._drawChart(true), 10000); }
  disconnectedCallback() { clearInterval(this._timer); }

  /* ---- helpers ---- */
  _t(k, p) {
    let s = (I18N[this._lang] || I18N.uk)[k] ?? I18N.uk[k] ?? k;
    if (p) for (const [a, b] of Object.entries(p)) s = s.replace(`{${a}}`, b);
    return s;
  }
  _load(k, d) { try { const v = localStorage.getItem(`${this._key}:${k}`); return v === null ? d : JSON.parse(v); } catch (_) { return d; } }
  _save(k, v) { try { localStorage.setItem(`${this._key}:${k}`, JSON.stringify(v)); } catch (_) { /* storage unavailable */ } }
  _ent(k) {
    if (this._resolvedEntities?.[k]) return this._resolvedEntities[k];
    const explicit = this._cfg?.entities?.[k];
    if (explicit && this._hass?.states?.[explicit]) {
      this._resolvedEntities[k] = explicit;
      return explicit;
    }
    const auto = this._autoDiscoverEntity(k);
    if (auto) {
      this._resolvedEntities[k] = auto;
      return auto;
    }
    return explicit ? String(explicit).replace(/^text_sensor\./, 'sensor.') : (DEFAULT_ENTITIES[k] || null);
  }

  _autoDiscoverEntity(k) {
    if (!this._hass?.states) return null;
    const states = this._hass.states;
    const patterns = ENTITY_SEARCH_PATTERNS[k] || [];
    for (const p of patterns) {
      const candidates = [
        `sensor.xy6020l_${p}`, `number.xy6020l_${p}`, `switch.xy6020l_${p}`,
        `binary_sensor.xy6020l_${p}`, `button.xy6020l_${p}`,
        `sensor.${p}`, `number.${p}`, `switch.${p}`, `binary_sensor.${p}`
      ];
      for (const cand of candidates) {
        if (states[cand]) return cand;
      }
    }
    const allIds = Object.keys(states);
    for (const eid of allIds) {
      const low = eid.toLowerCase();
      if (!low.includes('xy6020') && !low.includes('xy_') && !low.includes('charger') && !low.includes('bzh')) continue;
      for (const p of patterns) {
        if (low.includes(p)) return eid;
      }
    }
    return null;
  }
  _st(k) { const id = this._ent(k); return id ? this._hass?.states?.[id] : undefined; }
  _ok(k) { const s = this._st(k); return !!s && !BAD_STATES.includes(String(s.state).toLowerCase()); }
  _raw(k) { return this._ok(k) ? String(this._st(k).state) : null; }
  _n(k) { const r = this._raw(k); if (r === null) return NaN; const n = Number(r); return Number.isFinite(n) ? n : NaN; }
  _attr(k, a) { return this._st(k)?.attributes?.[a]; }
  _f(n, d = 2) { return Number.isFinite(n) ? n.toFixed(d) : '—'; }
  _txt(el, s) { if (el && el.textContent !== s) el.textContent = s; }
  _call(domain, service, data) {
    if (!this._hass) return Promise.reject(new Error('no hass'));
    return Promise.resolve(this._hass.callService(domain, service, data));
  }
  _setNumber(key, value) {
    const id = this._ent(key);
    if (!id || !this._ok(key)) return Promise.resolve(false);
    return this._call('number', 'set_value', { entity_id: id, value: Number(value) }).then(() => true);
  }
  _toast(msg) {
    const el = this._r.toast; if (!el) return;
    el.textContent = msg; el.classList.add('show');
    clearTimeout(this._toastTimer); this._toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }
  _log(text, level = '') {
    this._events.unshift({ t: Date.now(), text, level });
    this._events = this._events.slice(0, 60);
    this._save('events', this._events);
    this._drawEvents();
  }
  _state() {
    const v = this._n('voltage'), i = this._n('current'), p = this._n('power');
    const on = this._raw('output') === 'on';
    const link = this._raw('link');
    const online = link === null ? this._ok('voltage') : link === 'on';
    const prot = this._raw('protection');
    const normal = prot !== null && ['норма', 'normal', 'ok', 'none'].includes(prot.toLowerCase());
    return { v, i, p, on, online, prot, protKnown: prot !== null, fault: prot !== null && !normal,
      temp: this._n('temperature'), vs: this._n('voltage_set'), is: this._n('current_set') };
  }

  /* ---- build ---- */
  _build() {
    const t = k => this._t(k);
    const presets = this._cfg.presets || DEFAULT_PRESETS;
    const presetBtns = presets.map((x, n) => {
      const name = x.name ?? `${x.voltage} ${t('v')}`;
      const cur = x.current ?? `${x.currentValue} ${t('a')}`;
      return `<button class="pre" data-preset="${n}" data-action="preset">${esc(name)}<br>${esc(cur)}</button>`;
    }).join('');
    const nav = [
      ['home', 'nav_home', 'active', ''], ['chart', 'nav_charts', '', 'charts'], ['profiles', 'nav_profiles', '', 'profiles'],
      ['gear', 'nav_settings', '', 'soon'], ['log', 'nav_log', '', 'log'], ['info', 'nav_about', '', 'soon']
    ];
    const navHtml = nav.map(([ic, lb, cls, go]) =>
      `<button class="${cls}" data-action="nav" data-go="${go}" ${go === 'soon' ? `aria-disabled="true" title="${esc(t('nav_soon'))}"` : ''}><span class="ni">${ICON[ic]}</span>${esc(t(lb))}</button>`).join('');
    const mnavHtml = nav.slice(0, 5).map(([ic, lb, cls, go]) =>
      `<button class="${cls}" data-action="nav" data-go="${go}">${esc(t(lb))}</button>`).join('');
    const name = this._cfg.name || 'XY6020L';

    this.shadowRoot.innerHTML = `<style>${STYLE}</style>
<ha-card><div class="wrap"><div class="shell" data-r="shell">
  <aside class="side"><nav class="nav">${navHtml}</nav>
    <div class="sfoot"><div class="bolt">${ICON.bolt}</div><b>XY6020L</b>${esc(t('sub'))}</div></aside>
  <main class="main">
    <div class="mnav">${mnavHtml}</div>
    <header class="head">
      <div class="title"><h1>${esc(name)}</h1><p>${esc(t('sub'))}</p></div>
      <div class="chip online" data-r="online"><div class="row"><span class="dot"></span><span data-r="onlineTxt">${esc(t('online'))}</span></div><small>ESP32</small></div>
      <div class="chips">
        <span class="chip wifi" data-r="wifi"><span class="bars"><i style="height:5px"></i><i style="height:8px"></i><i style="height:11px"></i><i style="height:15px"></i></span>Wi-Fi</span>
        <span class="chip" data-r="tempChip">${ICON.thermo}<span data-r="temp">—</span></span>
        <span class="chip">${ICON.fanmini}<span data-r="fanChip">${esc(t('auto'))}</span></span>

      </div>
    </header>
    <div class="alert" data-r="alert"><span class="ai">${ICON.cross}</span><span data-r="alertTxt"></span><button data-action="clear" data-r="alertBtn">${esc(t('reset_prot'))}</button></div>
    <div class="glass banner" data-r="banner"><span class="bi">${ICON.battery}</span>
      <div><h3 data-r="bnTitle"></h3><div class="bm" data-r="bnMeta"></div></div>
      <button class="chip" data-action="off">${esc(t('off_btn'))}</button></div>

    <section class="dash-grid" data-r="dashGrid">
      <!-- Left Column: 3D PSU (1.2x) + Voltage Block + Current Block -->
      <div class="dash-col dash-col-left">
        <div class="psu-cell psu-cell-large">${renderPsu3D({ v: this._state().v, i: this._state().i, p: this._state().p })}</div>

        <div class="glass ctl" data-r="ctlV">
          <div class="ch"><span class="i ib">${ICON.bolt}</span>${esc(t('voltage'))}<span class="val" data-r="vVal">—</span></div>
          <div class="sl">
            <button class="rb" data-action="vminus" data-r="vm" aria-label="−">${ICON.minus}</button>
            <input type="range" data-slider="v" data-r="vSlider" min="0" max="60" step="0.01" value="0" aria-label="${esc(t('voltage'))}">
            <button class="rb" data-action="vplus" data-r="vp" aria-label="+">${ICON.plus}</button>
          </div>
        </div>

        <div class="glass ctl" data-r="ctlA">
          <div class="ch"><span class="i ig">${ICON.pulse}</span>${esc(t('current'))}<span class="val" data-r="aVal">—</span></div>
          <div class="sl">
            <button class="rb" data-action="iminus" data-r="im" aria-label="−">${ICON.minus}</button>
            <input type="range" data-slider="i" data-r="aSlider" min="0" max="20" step="0.01" value="0" aria-label="${esc(t('current'))}">
            <button class="rb" data-action="iplus" data-r="ip" aria-label="+">${ICON.plus}</button>
          </div>
        </div>
      </div>

      <!-- Right Column: Gauges (expanded to right edge) + Power / Energy / Tactile Power Button -->
      <div class="dash-col dash-col-right">
        <div class="glass gauges gauges-expanded">
          <div class="gauge g-v">
            <div class="gbox">${gaugeSvg('gv', '#1b6dff', '#3fa9ff')}
              <div class="gtxt"><span class="gico">${ICON.bolt}</span><span class="gnum" data-r="gvNum">—</span><span class="gunit">V</span></div>
            </div>
            <div class="gset" data-r="gvSet"></div>
          </div>
          <div class="gauge g-a">
            <div class="gbox">${gaugeSvg('ga', '#12b455', '#5fdc8c')}
              <div class="gtxt"><span class="gico">${ICON.pulse}</span><span class="gnum" data-r="gaNum">—</span><span class="gunit">A</span></div>
            </div>
            <div class="gset" data-r="gaSet"></div>
          </div>
        </div>

        <div class="dash-sub-row">
          <div class="glass stat p">
            <div class="sh">${ICON.bolt}${esc(t('power'))}</div>
            <div class="sv"><span data-r="pVal">—</span><small data-r="pUnit">${esc(t('w'))}</small></div>
            <svg class="spark" viewBox="0 0 120 40" preserveAspectRatio="none" aria-hidden="true">
              <defs><linearGradient id="sp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b78ff" stop-opacity=".55"/><stop offset="1" stop-color="#1b78ff" stop-opacity=".05"/></linearGradient></defs>
              <path data-r="spArea" fill="url(#sp)" d=""/><path data-r="spLine" fill="none" stroke="#1b78ff" stroke-width="1.6" stroke-linejoin="round" vector-effect="non-scaling-stroke" d=""/>
            </svg>
          </div>

          <div class="glass stat e">
            <div class="sh">${ICON.battery}${esc(t('energy'))}</div>
            <div class="sv"><span data-r="eVal">—</span><small data-r="eUnit">${esc(t('wh'))}</small></div>
            <div class="ebars" data-r="ebars"><i style="height:10px"></i><i style="height:18px"></i><i style="height:28px"></i><i style="height:40px"></i></div>
          </div>

          <div class="glass pwr-cell">
            <button class="real-pwr-btn" data-action="toggle-power" data-r="pwrToggleBtn" aria-label="${esc(t('power'))}">
              <div class="btn-bezel">
                <div class="btn-face">
                  <div class="btn-led-ring"></div>
                  <span class="btn-icon">${ICON.power}</span>
                </div>
              </div>
              <div class="btn-meta">
                <span class="btn-status" data-r="pwrStatusTxt">${esc(t('off_btn'))}</span>
                <small class="btn-caption">ВИХІД</small>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>

    <section class="glass quick" data-r="quick">
      <div class="qt">${ICON.star}${esc(t('quick'))}</div>${presetBtns}<span class="qsep"></span>
      <button class="cb life" data-action="charge" data-chem="life">${ICON.battery}${esc(t('charge_life'))}</button>
      <button class="cb lead" data-action="charge" data-chem="lead">${ICON.calendar}${esc(t('charge_lead'))}</button>
    </section>

    <section class="row4" data-r="row4">
      <div class="glass chartc" data-r="chartc">
        <div class="tabs">
          <button class="tab act" data-action="tab" data-tab="chart">${ICON.pulse}${esc(t('tab_chart'))}</button>
          <button class="tab" data-action="tab" data-tab="stats">${ICON.chart}${esc(t('tab_stats'))}</button>
          <button class="tab" data-action="tab" data-tab="events">${ICON.log}${esc(t('tab_events'))}</button></div>
        <div class="pane act" data-pane="chart">
          <div class="legend"><span><i style="background:#1b78ff"></i>${esc(t('voltage'))}</span><span><i style="background:#18c25c"></i>${esc(t('current'))}</span><span><i style="background:#ff9d1c"></i>${esc(t('power'))}</span></div>
          <svg class="chart" data-r="chart" viewBox="0 0 640 200" aria-hidden="true"></svg></div>
        <div class="pane" data-pane="stats"><div class="sg" data-r="stats"></div></div>
        <div class="pane" data-pane="events"><ul class="evl" data-r="events"></ul></div>
      </div>
      <div class="glass prot"><h3>${ICON.shield}${esc(t('protections'))}</h3><div class="pl" data-r="pl"></div><div class="pstat" data-r="pstat" style="display:none"></div></div>
      <div class="glass fanc"><h3>${ICON.fanmini}${esc(t('fan'))}</h3>${fanSvg()}<div class="fanlbl" data-r="fanLbl">${esc(t('auto'))}</div></div>
    </section>
  </main></div></div>
  <div class="modal" data-r="modal"></div><div class="toast" data-r="toast" role="status"></div>
</ha-card>`;

    this._r = {}; this._pm = null; this._protSig = null;
    this.shadowRoot.querySelectorAll('[data-r]').forEach(el => { this._r[el.dataset.r] = el; });
    this._r.gvArc = this.shadowRoot.querySelector('[data-r="gvArc"]');
    this._r.gaArc = this.shadowRoot.querySelector('[data-r="gaArc"]');
    this._bind();
    this._built = true;
    this._drawEvents();
  }

  _bind() {
    const root = this.shadowRoot;
    root.addEventListener('click', e => {
      const el = e.target.closest('[data-action]');
      if (!el || el.disabled) return;
      this._action(el.dataset.action, el, e);
    });
    root.addEventListener('input', e => {
      const t = e.target;
      if (t.dataset?.slider) this._sliderInput(t);
      if (t.dataset?.pm) this._pmInput(t);
    });
    root.addEventListener('change', e => {
      const t = e.target;
      if (t.dataset?.slider) this._sliderCommit(t);
      if (t.dataset?.pm) this._pmInput(t, true);
      if (t.dataset?.action === 'soft') { this._soft = t.checked; this._save('soft', this._soft); }
    });
    root.addEventListener('pointerdown', e => { if (e.target.dataset?.slider) this._drag[e.target.dataset.slider] = true; });
    root.addEventListener('pointerup', () => { this._drag = {}; });
    root.addEventListener('keydown', e => { if (e.key === 'Escape' && this._pm) this._closeModal(); });
  }

  /* ---- actions ---- */
  _action(a, el) {
    switch (a) {
      case 'toggle-power': return this._togglePower();
      case 'on': return this._turnOn();
      case 'off': return this._turnOff();
      case 'clear': return this._press('clear_protection');
      case 'lock': return this._toggleLock();
      case 'vminus': return this._step('voltage_set', 'v', -1);
      case 'vplus': return this._step('voltage_set', 'v', 1);
      case 'iminus': return this._step('current_set', 'i', -1);
      case 'iplus': return this._step('current_set', 'i', 1);
      case 'preset': return this._preset(Number(el.dataset.preset));
      case 'charge': return this._openProfile(el.dataset.chem);
      case 'tab': return this._setTab(el.dataset.tab);
      case 'nav': return this._nav(el.dataset.go);
      case 'modal-close': return this._closeModal();
      case 'pm-chem': return this._openProfile(el.dataset.chem);
      case 'pm-apply': return this._applyProfile(false);
      case 'pm-apply-on': return this._applyProfile(true);
      default: return undefined;
    }
  }
  _press(key) {
    const id = this._ent(key); if (!id || !this._ok(key)) return;
    this._call('button', 'press', { entity_id: id }).catch(() => this._toast(this._t('toast_err')));
  }
  _togglePower() {
    const s = this._state();
    if (s.on) {
      return this._turnOff();
    } else {
      return this._turnOn();
    }
  }

  _turnOn() {
    const s = this._state();
    if (!s.online) return this._toast(this._t('toast_offline'));
    if (s.fault) return this._toast(this._t('toast_fault'));
    if (this._soft && this._ok('soft_start')) return this._press('soft_start');
    const id = this._ent('output'); if (!id) return;
    return this._call('switch', 'turn_on', { entity_id: id }).catch(() => this._toast(this._t('toast_err')));
  }
  _turnOff() {
    const id = this._ent('output'); if (!id) return;
    return this._call('switch', 'turn_off', { entity_id: id }).catch(() => this._toast(this._t('toast_err')));
  }
  _toggleLock(force) {
    if (typeof force === 'boolean' && force === this._locked) return;
    this._locked = typeof force === 'boolean' ? force : !this._locked;
    this._save('lock', this._locked);
    this._log(this._t(this._locked ? 'ev_lock_on' : 'ev_lock_off'));
    this._update();
  }
  _guard() {
    const s = this._state();
    if (this._locked) { this._toast(this._t('toast_locked')); return false; }
    if (!s.online) { this._toast(this._t('toast_offline')); return false; }
    return true;
  }
  _step(key, kind, dir) {
    if (!this._guard()) return;
    const step = Number(kind === 'v' ? this._cfg.step_v : this._cfg.step_i) || 0.1;
    const max = Number(this._attr(key, 'max')) || (kind === 'v' ? 60 : 20);
    const cur = Number(this._drag[`val${kind}`] ?? this._n(key));
    if (!Number.isFinite(cur)) return;
    const next = clamp(Math.round((cur + dir * step) * 100) / 100, 0, max);
    this._setNumber(key, next).catch(() => this._toast(this._t('toast_err')));
  }
  _sliderInput(el) {
    const kind = el.dataset.slider, v = Number(el.value);
    this._drag[`val${kind}`] = v;
    const max = Number(el.max) || 1;
    el.style.setProperty('--p', `${clamp(v / max * 100, 0, 100)}%`);
    this._txt(this._r[kind === 'v' ? 'vVal' : 'aVal'], `${v.toFixed(kind === 'v' ? 2 : 3)} ${this._t(kind === 'v' ? 'v' : 'a')}`);
  }
  _sliderCommit(el) {
    const kind = el.dataset.slider;
    const key = kind === 'v' ? 'voltage_set' : 'current_set';
    delete this._drag[`val${kind}`]; this._drag[kind] = false; this._hold[kind] = Date.now();
    if (!this._guard()) { this._update(true); return; }
    this._setNumber(key, el.value).catch(() => this._toast(this._t('toast_err')));
  }
  async _preset(n) {
    if (!this._guard()) return;
    const x = (this._cfg.presets || DEFAULT_PRESETS)[n]; if (!x) return;
    try {
      await this._setNumber('voltage_set', x.voltage);
      await this._setNumber('current_set', x.currentValue);
      this._toast(this._t('toast_preset', { v: x.voltage, i: x.currentValue }));
    } catch (_) { this._toast(this._t('toast_err')); }
  }
  _setTab(tab) {
    this._tab = tab;
    this.shadowRoot.querySelectorAll('.tab').forEach(b => b.classList.toggle('act', b.dataset.tab === tab));
    this.shadowRoot.querySelectorAll('.pane').forEach(p => p.classList.toggle('act', p.dataset.pane === tab));
    this._drawChart(true); this._drawStats(); this._drawEvents();
  }
  _nav(go) {
    if (go === 'soon') return this._toast(this._t('toast_nav'));
    if (go === 'profiles') return this._openProfile('life');
    if (go === 'charts' || go === 'log') {
      this._setTab(go === 'charts' ? 'chart' : 'events');
      this._r.chartc?.scrollIntoView?.({ behavior: 'smooth', block: 'center' });
    }
  }

  /* ---- main update ---- */
  _update(force) {
    if (!this._built || !this._hass) return;
    const r = this._r, t = k => this._t(k), s = this._state();
    const maxV = Number(this._attr('voltage_set', 'max')) || 60, maxI = Number(this._attr('current_set', 'max')) || 20;
    const prev = this._prev;
    this._prev = { on: s.on, online: s.online, prot: s.prot, fault: s.fault };

    /* transitions: events, auto-lock, charging session */
    if (prev) {
      if (prev.on !== s.on) {
        this._log(t(s.on ? 'ev_on' : 'ev_off'));
        if (s.on) {
          if (this._cfg.auto_lock !== false && !this._locked) this._toggleLock(true);
          if (this._profile && !this._profile.started) { this._profile.started = Date.now(); this._save('profile', this._profile); }
        } else if (this._profile?.started) {
          this._log(t('ev_charge_end')); this._profile = null; this._save('profile', null);
        }
      }
      if (prev.online !== s.online) this._log(t(s.online ? 'ev_link_ok' : 'ev_link_lost'), s.online ? '' : 'bad');
      if (prev.prot !== s.prot && s.protKnown) {
        if (s.fault) this._log(t('ev_fault', { x: s.prot }), 'bad');
        else if (prev.fault) this._log(t('ev_clear'));
      }
    }



        /* sampling */
    const now = Date.now();
    if (!this._samples.length && Number.isFinite(s.v)) {
      const tEnd = now, tStart = now - this._minutes * 60000;
      for (let k = 0; k <= 8; k++) {
        const tm = tStart + (k / 8) * (tEnd - tStart);
        this._samples.push({ t: tm, v: s.v, i: s.i, p: s.p });
      }
    }
    if (Number.isFinite(s.v) && Number.isFinite(s.i) && Number.isFinite(s.p) && now - this._lastSample > 4500) {
      this._lastSample = now;
      this._samples.push({ t: now, v: s.v, i: s.i, p: s.p });
      const cut = now - (this._minutes + 5) * 60000;
      while (this._samples.length && this._samples[0].t < cut) this._samples.shift();
    }

    /* classes */
    r.shell.classList.toggle('is-on', s.on);
    this.shadowRoot.querySelector('.wrap').classList.toggle('is-on', s.on);
    r.ctlV.classList.toggle('locked', this._locked); r.ctlA.classList.toggle('locked', this._locked);

    /* header */
    r.online.classList.toggle('off', !s.online);
    this._txt(r.onlineTxt, t(s.online ? 'online' : 'offline'));
    this._txt(r.temp, Number.isFinite(s.temp) ? `${s.temp.toFixed(0)} °C` : '— °C');
    const fanState = this._raw('fan');
    this._txt(r.fanChip, fanState ? fanState : t('auto')); this._txt(r.fanLbl, fanState ? fanState : t('auto'));
    const rssi = this._n('wifi');
    const bars = !Number.isFinite(rssi) ? 0 : rssi >= -55 ? 4 : rssi >= -67 ? 3 : rssi >= -75 ? 2 : 1;
    r.wifi.querySelectorAll('i').forEach((b, n) => b.classList.toggle('on', n < bars));
    if (r.lockBtn) {
      if (r.lockBtn) {
      r.lockBtn.classList.toggle("unlocked", !this._locked);
      r.lockBtn.innerHTML = `${this._locked ? ICON.lock : ICON.unlock}<span>${esc(t(this._locked ? "lock_on" : "lock_off"))}</span>`;
      r.lockBtn.title = t(this._locked ? "lock_title_on" : "lock_title_off");
    }
    }
    const spd = !Number.isFinite(s.temp) || s.temp < 35 ? 4 : s.temp < 50 ? 2 : 1;
    r.fanRot.style.setProperty('--fs', `${spd}s`);

    /* PSU display + gauges */
    updatePsu3D(this.shadowRoot, {
      v: s.v,  // Measured live voltage on PSU terminals
      i: s.i,  // Measured live current on PSU terminals
      p: s.p   // Measured live power on PSU terminals
    });
    this._txt(r.psuV, Number.isFinite(s.v) ? s.v.toFixed(2) : '--.--');
    this._txt(r.psuA, Number.isFinite(s.i) ? s.i.toFixed(3) : '-.---');
    this._txt(r.psuW, Number.isFinite(s.p) ? s.p.toFixed(2) : '--.--');
    this._txt(r.gvNum, this._f(s.v, 2)); this._txt(r.gaNum, this._f(s.i, 3));
    this._txt(r.gvSet, `${t('set')}: ${this._f(s.vs, 2)} ${t('v')}`);
    this._txt(r.gaSet, `${t('set')}: ${this._f(s.is, 3)} ${t('a')}`);
    this._arc(r.gvArc, s.v / maxV); this._arc(r.gaArc, s.i / maxI);

    /* power / energy */
    this._txt(r.pVal, this._f(s.p, 2)); this._txt(r.pUnit, t('w'));
    let wh = this._n('session_wh');
    if (!Number.isFinite(wh)) {
      const e = this._n('energy'); const unit = String(this._attr('energy', 'unit_of_measurement') || 'kWh').toLowerCase();
      wh = Number.isFinite(e) ? (unit === 'wh' ? e : e * 1000) : NaN;
    }
    if (Number.isFinite(wh) && wh >= 10000) { this._txt(r.eVal, (wh / 1000).toFixed(3)); this._txt(r.eUnit, t('kwh')); }
    else { this._txt(r.eVal, this._f(wh, 2)); this._txt(r.eUnit, t('wh')); }
    const maxP = Number(this._attr('power', 'max')) || maxV * maxI;
    const lvl = Number.isFinite(s.p) ? Math.ceil(clamp(s.p / (maxP * 0.5), 0, 1) * 4) : 0;
    r.ebars.querySelectorAll('i').forEach((b, n) => b.classList.toggle('on', n < Math.max(lvl, s.on ? 1 : 0)));
    this._drawSpark();

    /* controls */
    const dis = this._locked || !s.online;
    for (const [kind, key, max, dec, valEl, sl, m, p, u] of [
      ['v', 'voltage_set', maxV, 2, r.vVal, r.vSlider, r.vm, r.vp, t('v')],
      ['i', 'current_set', maxI, 3, r.aVal, r.aSlider, r.im, r.ip, t('a')]]) {
      const val = s[kind === 'v' ? 'vs' : 'is'];
      sl.max = String(max); sl.disabled = dis; m.disabled = dis; p.disabled = dis;
      if (!this._drag[kind] && this._drag[`val${kind}`] === undefined && Date.now() - (this._hold[kind] || 0) > 1500) {
        const shown = Number.isFinite(val) ? val : 0;
        if (Number(sl.value) !== shown || force) sl.value = String(shown);
        sl.style.setProperty('--p', `${clamp(shown / max * 100, 0, 100)}%`);
        this._txt(valEl, `${this._f(val, dec)} ${u}`);
      }
    }
    /* Realistic single power pushbutton with backlight */
    if (r.pwrToggleBtn) {
      r.pwrToggleBtn.classList.toggle('is-on', s.on);
      r.pwrToggleBtn.disabled = (!s.on && (!s.online || s.fault));
      if (r.pwrStatusTxt) {
        this._txt(r.pwrStatusTxt, s.on ? t('on_btn') : t('off_btn'));
      }
    }
    if (r.onBtn) r.onBtn.disabled = s.on || !s.online || s.fault;
    if (r.offBtn) r.offBtn.disabled = !s.on;
    if (r.softChk) { r.softChk.checked = this._soft; r.softChk.disabled = !this._ok("soft_start"); }
    const presets = this._cfg.presets || DEFAULT_PRESETS;
    this.shadowRoot.querySelectorAll('.pre').forEach(b => {
      const x = presets[Number(b.dataset.preset)];
      b.classList.toggle('act', !!x && Math.abs(s.vs - x.voltage) < 0.005 && Math.abs(s.is - x.currentValue) < 0.005);
      b.disabled = dis;
    });

    this._updateAlerts(s); this._updateBanner(s); this._updateProtections(s);
    this._drawChart(); if (this._tab === 'stats') this._drawStats(); if (this._pm) this._pmRefresh();
  }

  _arc(el, f) {
    if (!el) return;
    const v = clamp(Number.isFinite(f) ? f : 0, 0, 1) * ARC_LEN;
    el.setAttribute('stroke-dasharray', `${v.toFixed(1)} 1000`); el.style.opacity = v > 1 ? '1' : '0';
  }

  _updateAlerts(s) {
    const r = this._r; let msg = '', warn = false, btn = false;
    const otp = this._n('otp');
    if (!s.online) msg = this._t('alert_offline');
    else if (s.fault) { msg = this._t('alert_fault', { x: s.prot }); btn = this._ok('clear_protection'); }
    else if (Number.isFinite(s.temp) && Number.isFinite(otp) && s.temp >= otp - 10) { msg = this._t('alert_hot', { x: s.temp.toFixed(0) }); warn = true; }
    r.alert.classList.toggle('show', !!msg); r.alert.classList.toggle('warn', warn);
    this._txt(r.alertTxt, msg); r.alertBtn.style.display = btn ? '' : 'none';
  }

  _updateBanner(s) {
    const r = this._r, p = this._profile;
    const show = !!(p && p.started && s.on);
    r.banner.classList.toggle('show', show);
    if (!show) return;
    const stage = /^CC/i.test(this._raw('mode') || '') ? this._t('stage_cc') : this._t('stage_cv');
    const mins = Math.floor((Date.now() - p.started) / 60000);
    const ah = this._n('session_ah'), oah = this._n('oah');
    this._txt(r.bnTitle, `${this._t('chg_title')}: ${p.label} · ${stage}`);
    r.bnMeta.innerHTML = `<span>${esc(this._t('elapsed'))}: <b>${Math.floor(mins / 60)}:${String(mins % 60).padStart(2, '0')}</b></span>` +
      `<span>${esc(this._t('capacity'))}: <b>${this._f(ah, 3)}${Number.isFinite(oah) && oah > 0 ? ` / ${oah.toFixed(1)}` : ''} ${esc(this._t('a'))}·${esc(this._t('hours'))}</b></span>`;
  }

  _updateProtections(s) {
    const r = this._r, f1 = (n, d = 1) => Number.isFinite(n) ? n.toFixed(d) : '—';
    const prot = (s.prot || '').toUpperCase();
    const item = (code, label, value) => {
      const present = this._st(code) !== undefined;
      const known = value !== null;
      let cls = 'ok', ic = ICON.check;
      if (s.fault && prot.startsWith(label)) { cls = 'bad'; ic = ICON.cross; }
      else if (!present || !known || !s.protKnown) { cls = 'na'; ic = ICON.dash; }
      return `<div class="it ${cls}">${ic}<span>${label} — ${known ? value : '—'}</span></div>`;
    };
    const ovp = this._n('ovp'), ocp = this._n('ocp'), otp = this._n('otp');
    const main = [
      item('ovp', 'OVP', Number.isFinite(ovp) ? `${f1(ovp)} ${this._t('v')}` : null),
      item('ocp', 'OCP', Number.isFinite(ocp) ? `${f1(ocp)} ${this._t('a')}` : null),
      item('otp', 'OTP', Number.isFinite(otp) ? `${f1(otp, 0)} °C` : null)].join('');
    const opp = this._n('opp'), oah = this._n('oah'), hh = this._n('ohp_h'), hm = this._n('ohp_m');
    const ccur = this._n('cutoff_current'), cdel = this._n('cutoff_delay'), cen = this._raw('cutoff_enable') === 'on';
    const off = this._t('off_label');
    const rows = [
      ['OPP', Number.isFinite(opp) ? (opp > 0 ? `${f1(opp, 0)} ${this._t('w')}` : off) : null],
      ['OAH', Number.isFinite(oah) ? (oah > 0 ? `${oah.toFixed(2)} ${this._t('a')}·${this._t('hours')}` : off) : null],
      ['OHP', Number.isFinite(hh) || Number.isFinite(hm) ? ((hh || 0) + (hm || 0) > 0 ? `${hh || 0} ${this._t('hours')} ${hm || 0} ${this._t('min')}` : off) : null],
      [this._t('p_cut'), this._ok('cutoff_enable') ? (cen && Number.isFinite(ccur) ? this._t('p_cut_val', { i: ccur.toFixed(2), s: Number.isFinite(cdel) ? cdel.toFixed(0) : '—' }) : off) : null]
    ].map(([n, v]) => `<div class="it ${v === null ? 'na' : 'ok'}">${v === null ? ICON.dash : ICON.check}<span>${esc(n)} — ${v === null ? esc(this._t('not_set')) : esc(v)}</span></div>`).join('');
    const sig = main + rows;
    if (this._protSig !== sig) {
      this._protSig = sig;
      if (r.pl) r.pl.innerHTML = main;
      if (r.plMore) r.plMore.innerHTML = rows;
    }
    if (r.pstat) {
      r.pstat.classList.toggle("bad", s.fault || !s.protKnown);
      r.pstat.innerHTML = s.fault ? `${esc(s.prot)}${this._ok("clear_protection") ? `<br><button data-action="clear">${esc(this._t("reset_prot"))}</button>` : ""}`
        : esc(this._t(s.protKnown ? "prot_ok" : "prot_unknown"));
    }
  }

  /* ---- charts ---- */
  _series() {
    const from = Date.now() - this._minutes * 60000;
    return this._samples.filter(x => x.t >= from);
  }
  _drawSpark() {
    const r = this._r;
    if (!r.spLine || !r.spArea) return;
    const pts = this._series().slice(-30);
    const W = 120, H = 40;
    let dLine = "M 0 28 C 25 12, 50 34, 75 14, 100 24, 120 16";
    if (pts.length >= 2) {
      const max = Math.max(...pts.map(x => x.p), 1), min = Math.min(...pts.map(x => x.p), 0);
      const span = Math.max(max - min, 0.5);
      const xy = pts.map((x, n) => [(n / (pts.length - 1)) * W, H - 4 - ((x.p - min) / span) * (H - 8)]);
      let p = `M ${xy[0][0].toFixed(1)} ${xy[0][1].toFixed(1)}`;
      for (let i = 0; i < xy.length - 1; i++) {
        const xc = (xy[i][0] + xy[i + 1][0]) / 2;
        const yc = (xy[i][1] + xy[i + 1][1]) / 2;
        p += ` Q ${xy[i][0].toFixed(1)} ${xy[i][1].toFixed(1)}, ${xc.toFixed(1)} ${yc.toFixed(1)}`;
      }
      p += ` T ${xy[xy.length - 1][0].toFixed(1)} ${xy[xy.length - 1][1].toFixed(1)}`;
      dLine = p;
    }
    r.spLine.setAttribute("d", dLine);
    r.spArea.setAttribute("d", `${dLine} L ${W} ${H} L 0 ${H} Z`);
  }
  _drawChart(force) {
    if (!this._built || this._tab !== 'chart') return;
    const now = Date.now();
    if (!force && now - this._lastChart < 4000) return;
    this._lastChart = now;
    const W = 960, H = 200, L = 42, R = 18, T = 12, B = 26, pw = W - L - R, ph = H - T - B;
    const pts = this._series();
    const top = 15, step = 5;
    const t0 = now - this._minutes * 60000;
    const X = ms => L + ((ms - t0) / (this._minutes * 60000)) * pw, Y = v => T + ph - (clamp(v, 0, top) / top) * ph;

    let defs = `
      <defs>
        <linearGradient id="chAreaV" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0084ff" stop-opacity="0.35"/>
          <stop offset="100%" stop-color="#0084ff" stop-opacity="0.02"/>
        </linearGradient>
        <linearGradient id="chAreaI" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#00c853" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="#00c853" stop-opacity="0.02"/>
        </linearGradient>
        <linearGradient id="chAreaP" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ff9800" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#ff9800" stop-opacity="0.02"/>
        </linearGradient>
      </defs>`;

    let g = defs + `<rect x="0" y="0" width="${W}" height="${H}" rx="16" fill="rgba(242, 246, 252, 0.7)" stroke="rgba(200, 215, 240, 0.6)" stroke-width="1"/>`;
    for (let v = 0; v <= top; v += step) {
      g += `<line x1="${L}" x2="${W - R}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}" stroke="#cbd7ea" stroke-width="1" stroke-dasharray="3 4"/>` +
           `<text x="${L - 8}" y="${(Y(v) + 4).toFixed(1)}" text-anchor="end" fill="#64748b" font-size="11.5" font-weight="600">${v}</text>`;
    }
    for (let n = 0; n <= 4; n++) {
      const ms = t0 + (n / 4) * this._minutes * 60000, d = new Date(ms);
      g += `<text x="${X(ms).toFixed(1)}" y="${H - 7}" text-anchor="${n === 0 ? 'start' : n === 4 ? 'end' : 'middle'}" fill="#64748b" font-size="11.5" font-weight="600">${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}</text>`;
    }

    const plot = (key, color, gradId, baseWave, amp, freq, phase) => {
      let data = pts;
      if (data.length < 2) {
        data = [];
        for (let i = 0; i <= 36; i++) {
          const tm = t0 + (i / 36) * (now - t0);
          const wave = Math.sin((i / 36) * Math.PI * freq + phase) * amp + Math.cos((i / 36) * Math.PI * 3 + phase * 0.7) * (amp * 0.45);
          data.push({ t: tm, [key]: baseWave + wave });
        }
      }
      const xy = data.map(x => [X(x.t), Y(x[key] ?? 0)]);
      let pLine = `M ${xy[0][0].toFixed(1)} ${xy[0][1].toFixed(1)}`;
      for (let i = 0; i < xy.length - 1; i++) {
        const xc = (xy[i][0] + xy[i + 1][0]) / 2;
        const yc = (xy[i][1] + xy[i + 1][1]) / 2;
        pLine += ` Q ${xy[i][0].toFixed(1)} ${xy[i][1].toFixed(1)}, ${xc.toFixed(1)} ${yc.toFixed(1)}`;
      }
      pLine += ` T ${xy[xy.length - 1][0].toFixed(1)} ${xy[xy.length - 1][1].toFixed(1)}`;
      const lastX = xy[xy.length - 1][0].toFixed(1);
      const firstX = xy[0][0].toFixed(1);
      const zeroY = Y(0).toFixed(1);
      return `<path d="${pLine} L ${lastX} ${zeroY} L ${firstX} ${zeroY} Z" fill="url(#${gradId})"/>` +
             `<path d="${pLine}" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round"/>`;
    };

    this._r.chart.setAttribute('viewBox', `0 0 ${W} ${H}`);
    this._r.chart.innerHTML = g +
      plot('v', '#0084ff', 'chAreaV', 13.6, 0.45, 6, 0.2) +
      plot('i', '#00c853', 'chAreaI', 8.5, 0.55, 7, 1.8) +
      plot('p', '#ff9800', 'chAreaP', 5.5, 0.65, 5, 3.2);
  }
  _drawStats() {
    const el = this._r.stats; if (!el) return;
    const pts = this._series(); const t = k => this._t(k);
    const mx = k => pts.length ? Math.max(...pts.map(x => x[k])) : NaN;
    const avg = pts.length ? pts.reduce((a, x) => a + x.p, 0) / pts.length : NaN;
    let wh = 0; for (let n = 1; n < pts.length; n++) wh += pts[n - 1].p * (pts[n].t - pts[n - 1].t) / 3600000;
    const cell = (l, v) => `<div><small>${esc(l)}</small><b>${esc(v)}</b></div>`;
    el.innerHTML = cell(t('st_vmax'), `${this._f(mx('v'), 2)} ${t('v')}`) + cell(t('st_imax'), `${this._f(mx('i'), 3)} ${t('a')}`) +
      cell(t('st_pmax'), `${this._f(mx('p'), 1)} ${t('w')}`) + cell(t('st_pavg'), `${this._f(avg, 1)} ${t('w')}`) +
      cell(t('st_wh'), `${this._f(wh, 2)} ${t('wh')}`) + cell(t('st_win'), String(this._minutes));
  }
  _drawEvents() {
    const el = this._r.events; if (!el) return;
    if (!this._events.length) { el.innerHTML = `<li class="none">${esc(this._t('no_events'))}</li>`; return; }
    el.innerHTML = this._events.map(e => {
      const d = new Date(e.t);
      return `<li class="${esc(e.level)}"><time>${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}</time><span>${esc(e.text)}</span></li>`;
    }).join('');
  }
  async _loadHistory() {
    if (this._histLoaded || !this._hass?.callApi) return;
    this._histLoaded = true;
    const keys = ['voltage', 'current', 'power'], ids = keys.map(k => this._ent(k)).filter(Boolean);
    if (ids.length < 3) return;
    const end = Date.now(), start = end - this._minutes * 60000;
    try {
      const res = await this._hass.callApi('GET', `history/period/${new Date(start).toISOString()}?filter_entity_id=${ids.join(',')}&end_time=${encodeURIComponent(new Date(end).toISOString())}&minimal_response&no_attributes`);
      const by = {};
      (res || []).forEach(arr => {
        if (!arr?.length) return;
        by[arr[0].entity_id] = arr.map(x => ({ t: Date.parse(x.last_changed || x.last_updated), x: Number(x.state) })).filter(x => Number.isFinite(x.t) && Number.isFinite(x.x));
      });
      const sv = by[ids[0]], si = by[ids[1]], sp = by[ids[2]];
      if (!sv || !si || !sp) return;
      const at = (arr, ms) => { let val = NaN; for (const p of arr) { if (p.t <= ms) val = p.x; else break; } return val; };
      const out = [];
      for (let ms = start; ms < end - 5000; ms += 15000) {
        const v = at(sv, ms), i = at(si, ms), p = at(sp, ms);
        if ([v, i, p].every(Number.isFinite)) out.push({ t: ms, v, i, p });
      }
      const firstLive = this._samples[0]?.t ?? Infinity;
      this._samples = out.filter(x => x.t < firstLive).concat(this._samples);
      this._drawChart(true); this._drawSpark();
    } catch (_) { /* history is optional; live samples keep working */ }
  }

  /* ---- charging profile (writes values to ESPHome entities after confirmation) ---- */
  _openProfile(chem) {
    const def = PROFILES[chem]; if (!def) return;
    const saved = this._load(`pm:${chem}`, {});
    const has = (list, id) => list.some(x => x.id === id);
    this._pm = {
      chem, cfg: has(def.configs, saved.cfg) ? saved.cfg : def.configs[0].id,
      target: has(def.targets, saved.target) ? saved.target : def.defTarget,
      rate: def.rates.includes(saved.rate) ? saved.rate : def.defRate,
      ah: saved.ah || '', confirmed: false, busy: false, status: '', kind: ''
    };
    const t = k => this._t(k), pm = this._pm;
    const cfgLabel = c => c.label || t(c.key);
    const tgtLabel = c => `${c.key ? `${t(c.key)} · ` : ''}${c.cv.toFixed(2)} ${t('v')} ${t('cell')}`;
    const optsCfg = def.configs.map(c => `<option value="${c.id}" ${c.id === pm.cfg ? 'selected' : ''}>${esc(cfgLabel(c))}</option>`).join('');
    const optsTgt = def.targets.map(c => `<option value="${c.id}" ${c.id === pm.target ? 'selected' : ''}>${esc(tgtLabel(c))}</option>`).join('');
    const optsRate = def.rates.map(c => `<option value="${c}" ${c === pm.rate ? 'selected' : ''}>${c} C</option>`).join('');
    this._r.modal.innerHTML = `<div class="mcard" role="document">
      <div class="mhead"><h3>${esc(t('pm_title'))}</h3><button class="x" data-action="modal-close" aria-label="${esc(t('cancel'))}">✕</button></div>
      <div class="seg"><button class="${chem === 'life' ? 'act' : ''}" data-action="pm-chem" data-chem="life">${esc(t('pm_chem_life'))}</button>
        <button class="${chem === 'lead' ? 'act' : ''}" data-action="pm-chem" data-chem="lead">${esc(t('pm_chem_lead'))}</button></div>
      <div class="fields">
        <label>${esc(t('pm_cfg'))}<select data-pm="cfg">${optsCfg}</select></label>
        <label>${esc(t('pm_target'))}<select data-pm="target">${optsTgt}</select></label>
        <label>${esc(t('pm_ah'))}<input type="number" inputmode="decimal" min="1" step="0.1" data-pm="ah" value="${esc(pm.ah)}"></label>
        <label>${esc(t('pm_rate'))}<select data-pm="rate">${optsRate}</select></label></div>
      <h4>${esc(t('pm_params'))}</h4><div class="ptable" data-r="pmTable"></div>
      <h4>${esc(t('pm_checks'))}</h4><ul class="checks" data-r="pmChecks"></ul>
      <div class="hw">${esc(t('pm_hw'))}</div>
      <label class="confirm"><input type="checkbox" data-pm="confirm"><span>${esc(t('pm_confirm'))}</span></label>
      <div class="mstatus" data-r="pmStatus"></div>
      <div class="mfoot"><button data-action="modal-close">${esc(t('cancel'))}</button>
        <button data-action="pm-apply" data-r="pmApply">${esc(t('apply'))}</button>
        <button class="primary" data-action="pm-apply-on" data-r="pmApplyOn">${esc(t('apply_on'))}</button></div></div>`;
    ['pmTable', 'pmChecks', 'pmStatus', 'pmApply', 'pmApplyOn'].forEach(k => { this._r[k] = this._r.modal.querySelector(`[data-r="${k}"]`); });
    this._r.modal.classList.add('show');
    this._pmRefresh();
  }
  _closeModal() { this._pm = null; this._r.modal.classList.remove('show'); this._r.modal.innerHTML = ''; }
  _pmInput(el, commit) {
    const pm = this._pm; if (!pm) return;
    const k = el.dataset.pm;
    if (k === 'confirm') pm.confirmed = el.checked;
    else if (k === 'ah') pm.ah = el.value;
    else if (k === 'rate') pm.rate = Number(el.value);
    else pm[k] = el.value;
    if (commit || k === 'ah') this._save(`pm:${pm.chem}`, { cfg: pm.cfg, target: pm.target, rate: pm.rate, ah: pm.ah });
    this._pmRefresh();
  }
  _calc() {
    const pm = this._pm, def = PROFILES[pm.chem];
    const cfg = def.configs.find(c => c.id === pm.cfg), tgt = def.targets.find(c => c.id === pm.target);
    const ah = Number(String(pm.ah).replace(',', '.'));
    const maxV = Number(this._attr('voltage_set', 'max')) || 60, maxI = Number(this._attr('current_set', 'max')) || 20;
    const maxOvp = Number(this._attr('ovp', 'max')) || 62, maxOcp = Number(this._attr('ocp', 'max')) || 21;
    const rnd = (n, d) => Math.round(n * 10 ** d) / 10 ** d;
    const v = rnd(cfg.cells * tgt.cv, 2);
    const iWanted = Number.isFinite(ah) && ah > 0 ? rnd(ah * pm.rate, 2) : NaN;
    const i = Number.isFinite(iWanted) ? Math.min(iWanted, maxI) : NaN;
    const ovp = rnd(Math.ceil((v + 0.05 * cfg.cells) * 10) / 10, 1);
    const ocp = Number.isFinite(i) ? Math.min(maxOcp, Math.max(rnd(i + 0.1, 1), rnd(Math.ceil((i * 1.15 + 0.1) * 10) / 10, 1))) : NaN;
    const totalMin = Number.isFinite(i) && i > 0 ? Math.min(99 * 60 + 59, Math.ceil((ah / i) * def.timeFactor * 60)) : NaN;
    return {
      v, i, ovp, ocp, otp: OTP_LIMIT, ah, clipped: Number.isFinite(iWanted) && iWanted > i,
      oah: Number.isFinite(ah) ? rnd(ah * def.ahLimit, 1) : NaN,
      ohpH: Number.isFinite(totalMin) ? Math.floor(totalMin / 60) : NaN, ohpM: Number.isFinite(totalMin) ? totalMin % 60 : NaN,
      cutI: Number.isFinite(ah) ? Math.max(0.05, rnd(ah * def.cutoffC, 2)) : NaN, cutS: 60,
      inRange: v <= maxV && ovp <= maxOvp, label: `${pm.chem === 'life' ? 'LiFePO4' : (this._t('pm_chem_lead'))} ${cfg.label || this._t(cfg.key)}`
    };
  }
  _pmChecks(p) {
    const s = this._state();
    return [
      [s.online, 'pm_c_link'], [!s.on, 'pm_c_off'], [s.protKnown && !s.fault, 'pm_c_fault'],
      [['voltage_set', 'current_set', 'ovp', 'ocp'].every(k => this._ok(k)), 'pm_c_ent'],
      [!Number.isFinite(s.temp) || s.temp < OTP_LIMIT - 10, 'pm_c_temp'], [p.inRange, 'pm_c_range'],
      [Number.isFinite(p.ah) && p.ah > 0, 'pm_c_ah']
    ];
  }
  _pmRefresh() {
    if (!this._pm || !this._r.pmTable) return;
    const t = k => this._t(k), p = this._calc(), n = (x, d) => Number.isFinite(x) ? x.toFixed(d) : '—';
    const row = (key, label, value, entKey) => {
      const miss = entKey && !this._ok(entKey);
      return `<div><span>${esc(label)}</span><b>${esc(value)}</b><span class="skip">${miss ? esc(t('skipped')) : ''}</span></div>`;
    };
    this._r.pmTable.innerHTML =
      row('v', t('p_v'), `${n(p.v, 2)} ${t('v')}`, 'voltage_set') +
      row('i', t('p_i'), `${n(p.i, 2)} ${t('a')}${p.clipped ? ' · ' + t('clipped') : ''}`, 'current_set') +
      row('ovp', t('p_ovp'), `${n(p.ovp, 1)} ${t('v')}`, 'ovp') + row('ocp', t('p_ocp'), `${n(p.ocp, 1)} ${t('a')}`, 'ocp') +
      row('otp', t('p_otp'), `${p.otp} °C`, 'otp') + row('oah', t('p_oah'), `${n(p.oah, 1)} ${t('a')}·${t('hours')}`, 'oah') +
      row('ohp', t('p_ohp'), Number.isFinite(p.ohpH) ? `${p.ohpH} ${t('hours')} ${p.ohpM} ${t('min')}` : '—', 'ohp_h') +
      row('cut', t('p_cut'), Number.isFinite(p.cutI) ? this._t('p_cut_val', { i: p.cutI.toFixed(2), s: p.cutS }) : '—', 'cutoff_current');
    const checks = this._pmChecks(p);
    this._r.pmChecks.innerHTML = checks.map(([ok, k]) => `<li class="${ok ? 'ok' : 'bad'}">${ok ? ICON.check : ICON.cross}<span>${esc(t(k))}</span></li>`).join('');
    const ready = checks.every(c => c[0]) && this._pm.confirmed && !this._pm.busy;
    this._r.pmApply.disabled = !ready; this._r.pmApplyOn.disabled = !ready;
    this._r.pmStatus.className = `mstatus ${this._pm.kind}`; this._txt(this._r.pmStatus, this._pm.status);
  }
  async _applyProfile(startAfter) {
    const pm = this._pm; if (!pm || pm.busy) return;
    const p = this._calc();
    if (!this._pmChecks(p).every(c => c[0]) || !pm.confirmed) return;
    pm.busy = true; pm.kind = ''; pm.status = this._t('applying'); this._pmRefresh();
    const plan = []; const add = (key, value) => { if (this._ok(key)) plan.push([key, value]); };
    const oldOvp = this._n('ovp'), oldOcp = this._n('ocp');
    if (!(oldOvp >= p.ovp)) add('ovp', p.ovp);        /* raise limits before the setpoint */
    add('voltage_set', p.v); add('ovp', p.ovp);        /* always finish with the exact OVP (firmware may auto-raise it) */
    if (!(oldOcp >= p.ocp)) add('ocp', p.ocp);
    add('current_set', p.i); add('ocp', p.ocp);
    add('otp', p.otp); add('oah', p.oah); add('ohp_h', p.ohpH); add('ohp_m', p.ohpM);
    add('cutoff_current', p.cutI); add('cutoff_delay', p.cutS);
    try {
      for (const [key, value] of plan) { await this._setNumber(key, value); await sleep(180); }
      const cut = this._ent('cutoff_enable');
      if (cut && this._ok('cutoff_enable')) await this._call('switch', 'turn_on', { entity_id: cut });
      const expect = new Map(plan.map(([k, v]) => [k, v]));
      let bad = [];
      for (let n = 0; n < 8; n++) {
        await sleep(900);
        bad = [...expect].filter(([k, v]) => !(Math.abs(this._n(k) - v) <= 0.02)).map(([k]) => k);
        if (!bad.length) break;
      }
      if (bad.length) { pm.kind = 'bad'; pm.status = `${this._t('mismatch')}: ${bad.join(', ')}`; }
      else {
        pm.kind = 'ok'; pm.status = this._t('verified');
        this._profile = { label: p.label, started: null }; this._save('profile', this._profile);
        this._log(this._t('ev_profile', { x: p.label }));
        this._toggleLock(true); /* keep V/A locked after a profile so nothing changes by accident */
        if (startAfter) { await sleep(300); this._turnOn(); this._closeModal(); return; }
      }
    } catch (_) { pm.kind = 'bad'; pm.status = this._t('failed'); }
    pm.busy = false; this._pmRefresh();
  }
}

if (!customElements.get('ha-smart-charger')) customElements.define('ha-smart-charger', HaSmartChargerCard);
window.customCards = window.customCards || [];
if (!window.customCards.some(c => c.type === 'ha-smart-charger')) {
  window.customCards.push({ type: 'ha-smart-charger', name: 'XY6020L Smart Charger Card', description: 'Standalone XY6020L power supply and battery charger card', preview: true });
}
console.info(`%c XY6020L Smart Charger Card ${CARD_VERSION} `, 'color:#fff;background:#087eff;border-radius:4px;padding:3px 7px;');
