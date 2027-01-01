// AI NOTICE: Read AGENTS.md before making any changes.
// === Module: src/card.js ===
/* ------------------------------------------------------------------ */
/*  Card                                                               */
/* ------------------------------------------------------------------ */
/* profile parameters the user can correct by hand after the automatic calculation */
const PM_FIELDS = [
  { k: 'v', l: 'p_v', u: 'v', d: 2, st: 0.01, e: 'voltage_set' }, { k: 'i', l: 'p_i', u: 'a', d: 2, st: 0.01, e: 'current_set' },
  { k: 'ovp', l: 'p_ovp', u: 'v', d: 1, st: 0.1, e: 'ovp' }, { k: 'ocp', l: 'p_ocp', u: 'a', d: 1, st: 0.1, e: 'ocp' },
  { k: 'otp', l: 'p_otp', u: 'deg', d: 0, st: 1, e: 'otp' }, { k: 'oah', l: 'p_oah', u: 'ah_unit', d: 1, st: 0.1, e: 'oah' },
  { k: 'ohpH', l: 'p_ohp_h', u: 'hours', d: 0, st: 1, e: 'ohp_h' }, { k: 'ohpM', l: 'p_ohp_m', u: 'min', d: 0, st: 1, e: 'ohp_m' },
  { k: 'cutI', l: 'p_cut_i', u: 'a', d: 2, st: 0.01, e: 'cutoff_current' }, { k: 'cutS', l: 'p_cut_s', u: 'sec', d: 0, st: 1, e: 'cutoff_delay' }
];

class HaSmartChargerCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._cfg = null; this._hass = null; this._built = false; this._r = {};
    this._samples = []; this._events = []; this._tab = 'chart'; this._lockedV = true; this._lockedA = true;
    this._drag = {}; this._hold = {}; this._prev = null; this._histLoaded = false; this._lastChart = 0; this._lastSample = 0;
    this._pm = null; this._profile = null; this._soft = false; this._toastTimer = null; this._autoLockTimer = null; this._resolvedEntities = {};
    this._batUser = null; this._batUserLoaded = false; this._batSig = ''; this._batEntsCache = null;
    this._page = 'home'; this._cData = {}; this._cLoaded = ''; this._cLoading = false; this._lastCDraw = 0; this._cHover = null; this._setSig = '';
  }

  /* ---- Lovelace API ---- */
  setConfig(config) {
    if (!config || typeof config !== 'object') throw new Error('ha-smart-charger: invalid configuration');
    this._cfg = { ...config, entities: { ...DEFAULT_ENTITIES, ...(config.entities || {}) } };
    this._userEntities = { ...(config.entities || {}) }; this._resolvedEntities = {};
    this._lang = I18N[this._cfg.language] ? this._cfg.language : 'uk';
    this._ro = this._cfg.read_only === true; /* optional display-only mode */
    this._key = `ha-smart-charger:${this._cfg.name || 'XY6020L'}`;
    this._minutes = clamp(Number(this._cfg.chart_minutes) || 40, 10, 240);
    this._lockedV = this._load('lock_v', this._load('lock', true));
    this._lockedA = this._load('lock_a', this._load('lock', true));
    this._soft = this._load('soft', false);
    this._profile = this._load('profile', null);
    this._events = this._load('events', []);
    this._cSel = this._load('csel', ['voltage', 'current', 'power']);
    this._cWin = CHART_WINS.includes(this._load('cwin', 60)) ? this._load('cwin', 60) : 60; this._cView = null; this._cDrag = null; this._cPtrs = new Map();
    /* battery choice from the Battery tab: local copy for an instant first paint, Home Assistant user data is the source */
    this._batUser = this._load('battery', null); this._batUserLoaded = false; this._batEntsCache = null; this._batSig = '';
    this._build();
    this._update();
  }
  /* Re-render only when one of the card's own entities changed: Home Assistant replaces the
     state object of an entity only when that entity changes, so a reference check is enough. */
  set hass(hass) {
    const prev = this._hass; this._hass = hass;
    this._ensureBatUser();
    this._ensureProfiles();
    if (!this._built) return;
    if (prev && !this._changed(prev, hass)) return;
    /* a hidden card (closed/background tab, scrolled away) is not redrawn: the newest state is
       applied once it becomes visible again */
    if (!this._active()) { this._dirty = true; return; }
    this._update(); this._loadHistory();
  }
  /* visible = the browser tab is shown and the card is on screen */
  _active() {
    const hidden = typeof document !== 'undefined' && document.hidden === true;
    return !hidden && this._inView !== false;
  }
  _applyActive() {
    const on = this._active();
    /* every CSS animation of the card stops while it is not visible */
    const card = this._r?.haCard || (this._r && (this._r.haCard = this.shadowRoot.querySelector('ha-card')));
    card?.classList?.toggle('anim-paused', !on);
    if (on && this._dirty && this._built && this._hass) {
      this._dirty = false;
      this._update(); this._loadHistory();
      if (this._page === 'home') this._drawChart(true);
    }
  }
  _watchIds() {
    const now = Date.now();
    if (this._watch && now - this._watchT < ENT_RETRY_MS && this._watchPage === this._page) return this._watch;
    const ids = new Set();
    for (const k of new Set([...Object.keys(DEFAULT_ENTITIES), ...Object.keys(ENTITY_CODES)])) {
      const id = this._ent(k); if (id) ids.add(id);
    }
    if (this._page === 'settings') for (const id of this._deviceEntities()) ids.add(id);
    for (const id of Object.values(this._batEnts())) if (id) ids.add(id);
    if (this._page === 'battery') for (const d of bmsDevices(this._hass)) { const id = bmsEntities(this._hass, d.id).soc; if (id) ids.add(id); }
    this._watch = [...ids]; this._watchT = now; this._watchPage = this._page;
    return this._watch;
  }
  _changed(prev, next) {
    const a = prev.states, b = next.states;
    if (!a || !b || prev.entities !== next.entities || prev.language !== next.language) { this._watch = null; return true; }
    if (a === b) return false;
    for (const id of this._watchIds()) if (a[id] !== b[id]) return true;
    return false;
  }
  getCardSize() { return 12; }
  getGridOptions() { return { columns: 12, rows: 'auto', min_columns: 6 }; }
  static getStubConfig() { return { type: 'custom:ha-smart-charger', name: 'XY6020L' }; }
  static getConfigElement() { return document.createElement('ha-smart-charger-editor'); }
  connectedCallback() {
    /* time-based parts (samples, session timer, offline grace) refresh even when no entity changes */
    clearInterval(this._timer);
    this._timer = setInterval(() => {
      if (!this._active()) { this._dirty = true; return; }
      this._update(); if (Date.now() - this._lastChart > 9000) this._drawChart(true);
    }, 5000);
    this._visFn = () => { this._applyActive(); if (!document.hidden) this._ensureProfiles(true); };
    document.addEventListener('visibilitychange', this._visFn);
    this._io?.disconnect(); this._io = null;
    if (typeof IntersectionObserver !== 'undefined') {
      this._io = new IntersectionObserver(es => {
        const e = es[es.length - 1]; if (!e) return;
        this._inView = e.isIntersecting; this._applyActive();
      });
      this._io.observe(this);
    }
    /* an expanded alert collapses on any tap, inside or outside the card */
    this._docDown = e => { if (this._alertOpen && !e.composedPath().includes(this._r.alertHead)) this._setAlertOpen(false); };
    document.addEventListener('pointerdown', this._docDown, true);
    /* a finger can leave the card before it is lifted, so the end of a slider drag is also caught on the window */
    if (typeof window !== 'undefined' && window.addEventListener) {
      window.addEventListener('pointerup', this._dragEndFn(), true);
      window.addEventListener('pointercancel', this._dragEndFn(), true);
    }
    if (this._built) this._observeLayout();
    /* "to top" button: appears while the page is scrolled up after scrolling down far enough,
       hides while scrolling down and near the top. Home Assistant scrolls either the window or a
       view container, so the scrolling element is taken from the event. */
    window.removeEventListener('scroll', this._scrollFn, true);
    this._scrollFn = e => {
      const el = e.currentTarget && e.currentTarget.nodeType === 1 ? e.currentTarget
        : (e.target && e.target.nodeType === 1 ? e.target : (document.scrollingElement || document.documentElement));
      if (!el.contains || !(el.contains(this) || this.shadowRoot.contains(el) || el === document.scrollingElement || el === document.documentElement)) return;
      if (el.classList?.contains('page') && !el.classList.contains('act')) return;
      const y = el.scrollTop || 0, last = this._scrollY ?? y; this._scrollY = y; this._scrollEl = el;
      const btn = this._r.toTop; if (!btn) return;
      let show = btn.classList.contains('show');
      if (y < 160) show = false; else if (y < last - 4) show = true; else if (y > last + 4) show = false;
      btn.classList.toggle('in', !!el.classList?.contains('page'));
      btn.classList.toggle('show', show);
    };
    window.addEventListener('scroll', this._scrollFn, { capture: true, passive: true });
    /* pages that scroll inside the card get exactly the height left on screen, so nothing is cut off */
    window.removeEventListener('resize', this._fitFn);
    this._fitFn = () => { cancelAnimationFrame(this._fitRaf); this._fitRaf = requestAnimationFrame(() => this._fitPages()); };
    window.addEventListener('resize', this._fitFn, { passive: true });
    window.visualViewport?.addEventListener('resize', this._fitFn, { passive: true });
    /* ha-bms-ble-card may be loaded after this card: refresh the Battery tab once it is defined */
    if (typeof customElements !== 'undefined' && customElements.whenDefined) {
      customElements.whenDefined(BMS_CARD_TAG).then(() => { this._batSig = ''; if (this._page === 'battery') this._renderBattery(); }).catch(() => {});
    }
  }
  disconnectedCallback() {
    clearInterval(this._timer);
    for (const k of ['v', 'i']) if (this._q?.[k]) this._flushSet(k, true); /* do not lose a queued setpoint */
    if (this._dragEnd && typeof window !== 'undefined' && window.removeEventListener) {
      window.removeEventListener('pointerup', this._dragEnd, true);
      window.removeEventListener('pointercancel', this._dragEnd, true);
    }
    document.removeEventListener('pointerdown', this._docDown, true);
    if (this._scrollFn) window.removeEventListener('scroll', this._scrollFn, true);
    if (this._fitFn) { window.removeEventListener('resize', this._fitFn); window.visualViewport?.removeEventListener('resize', this._fitFn); }
    if (this._visFn) document.removeEventListener('visibilitychange', this._visFn);
    this._io?.disconnect(); this._io = null; this._inView = undefined;
    this._ro_obs?.disconnect(); this._ro_obs = null;
  }

  _dragEndFn() {
    return this._dragEnd || (this._dragEnd = () => {
      for (const k of ['v', 'i']) if (this._drag[k]) this._hold[k] = Date.now();
      this._drag = {};
    });
  }

  /* ---- helpers ---- */
  _t(k, p) {
    let s = (I18N[this._lang] || I18N.uk)[k] ?? I18N.uk[k] ?? k;
    if (p) for (const [a, b] of Object.entries(p)) s = s.replace(`{${a}}`, b);
    return s;
  }
  _load(k, d) { try { const v = localStorage.getItem(`${this._key}:${k}`); return v === null ? d : JSON.parse(v); } catch (_) { return d; } }
  _save(k, v) {
    try { localStorage.setItem(`${this._key}:${k}`, JSON.stringify(v)); } catch (_) { /* storage unavailable */ }
  }
  _profKey() { return `ha-smart-charger-profiles:${this._cfg?.name || 'XY6020L'}`; }
  /* Profiles live in Home Assistant user data (the same list on every device and browser);
     localStorage keeps a copy for the first paint. A change is never written as a whole cached list:
     it is queued as an operation (put/del/mark), and every write re-reads the list from Home Assistant
     and applies the queued operations on top, so a stale tab or device cannot wipe profiles saved
     elsewhere, and a profile saved before the first load finished is not lost. */
  _applyProfOps(list, ops) {
    let out = Array.isArray(list) ? list.filter(x => x && x.id && x.slot) : [];
    for (const o of Array.isArray(ops) ? ops : []) {
      if (!o) continue;
      if (o.op === 'put' && o.rec && o.rec.id) {
        const n = out.findIndex(x => x.id === o.rec.id);
        if (n >= 0) out[n] = o.rec; else out.push(o.rec);
      } else if (o.op === 'del') out = out.filter(x => x.id !== o.id);
      else if (o.op === 'mark') out = out.map(x => (x.id === o.id ? { ...x, written: true, writtenAt: o.at } : x));
    }
    return out;
  }
  _profPending() { const q = this._load('profiles_pending', []); return Array.isArray(q) ? q : []; }
  _profOp(op) {
    this._save('profiles', this._applyProfOps(this._profiles(), [op]));
    this._save('profiles_pending', [...this._profPending(), op]);
    this._flushProfiles();
  }
  _remoteProfiles(r) { return r && r.value && Array.isArray(r.value.list) ? r.value.list.filter(x => x && x.id && x.slot) : null; }
  /* writes queued profile changes to Home Assistant: read the latest list, apply the queue, write back */
  _flushProfiles() {
    if (this._profFlushing || !this._cfg || !this._hass?.callWS) return;
    const q = this._profPending(); if (!q.length) return;
    this._profFlushing = true;
    const key = this._profKey();
    this._hass.callWS({ type: 'frontend/get_user_data', key }).then(r => {
      if (key !== this._profKey()) throw new Error('card renamed');
      const remote = this._remoteProfiles(r);
      const list = this._applyProfOps(remote || this._profiles(), q);
      return this._hass.callWS({ type: 'frontend/set_user_data', key, value: { list } }).then(() => list);
    }).then(list => {
      const rest = this._profPending().slice(q.length);
      this._save('profiles_pending', rest);
      this._save('profiles', this._applyProfOps(list, rest));
      this._profSyncFail = false; this._profFlushing = false;
      this._profSig = '';
      if (this._built && this._page === 'profiles') this._renderProfiles();
      if (rest.length) this._flushProfiles();
    }).catch(() => {
      this._profFlushing = false;
      /* the change stays in this browser and in the queue; say so once and retry */
      if (!this._profSyncFail && this._built) this._toast(this._t('pf_sync_fail'));
      this._profSyncFail = true;
      clearTimeout(this._profFlushT);
      this._profFlushT = setTimeout(() => this._flushProfiles(), 15000);
    });
  }
  /* (re)loads profiles from Home Assistant: on start, when the tab becomes visible again and when the
     Profiles page opens. Profiles saved earlier only in this browser are merged in once. */
  _ensureProfiles(force) {
    if (this._profLoading || !this._cfg || !this._hass?.callWS) return;
    if (!force && (this._profLoaded || Date.now() < (this._profRetry || 0))) return;
    if (force && Date.now() - (this._profAt || 0) < 3000) return;
    this._profLoading = true; this._profAt = Date.now();
    const key = this._profKey();
    this._hass.callWS({ type: 'frontend/get_user_data', key }).then(r => {
      this._profLoading = false;
      if (key !== this._profKey()) return;
      const remote = this._remoteProfiles(r);
      const pending = this._profPending();
      let list = remote ? remote.slice() : this._profiles();
      if (!this._load('profiles_synced', false)) {
        for (const x of this._profiles()) {
          if (list.some(y => y.id === x.id || y.slot === x.slot)) continue;
          list.push(x); pending.push({ op: 'put', rec: x });
        }
        if (!remote && list.length) for (const x of list) if (!pending.some(o => o.rec && o.rec.id === x.id)) pending.push({ op: 'put', rec: x });
        this._save('profiles_synced', true);
      }
      this._profLoaded = true;
      this._save('profiles', this._applyProfOps(list, pending));
      this._save('profiles_pending', pending);
      if (pending.length) this._flushProfiles();
      this._profSig = '';
      if (this._built) { this._update(); if (this._page === 'profiles') this._renderProfiles(); }
    }).catch(() => { this._profLoading = false; this._profRetry = Date.now() + 30000; });
  }
  _ent(k) {
    const states = this._hass?.states;
    if (!states) return null;
    const explicit = this._cfg?.entities?.[k];
    const userSet = this._cfg?.entities && Object.prototype.hasOwnProperty.call(this._userEntities || {}, k);
    if (explicit && userSet && states[explicit]) return explicit;
    const cached = this._resolvedEntities[k];
    if (cached && cached.id && states[cached.id]) return cached.id;
    const fallback = explicit ? String(explicit).replace(/^text_sensor\./, 'sensor.') : null;
    if (explicit && states[explicit]) { this._resolvedEntities[k] = { id: explicit, t: Date.now() }; return explicit; }
    /* a missing entity is searched again only every ENT_RETRY_MS, not on every render */
    if (cached && !cached.id && Date.now() - cached.t < ENT_RETRY_MS) return fallback;
    const id = this._findEntity(k);
    this._resolvedEntities[k] = { id, t: Date.now() };
    return id || fallback;
  }

  /* Finds an entity by domain and the trailing "(Code)" in its name, then by object_id suffix.
     Prefers entities of the configured device and the shortest id. */
  _findEntity(k) {
    const spec = ENTITY_CODES[k]; const states = this._hass?.states;
    if (!spec || !states) return null;
    const [domain, codes, slugs] = spec;
    const dev = String(this._cfg.device || 'xy6020l').toLowerCase();
    let best = null, bestScore = -1;
    for (const id of Object.keys(states)) {
      if (!id.startsWith(`${domain}.`)) continue;
      const obj = id.slice(domain.length + 1);
      const fn = String(states[id].attributes?.friendly_name || '');
      const code = this._code(fn);
      let score = -1;
      if (code && codes.includes(code)) score = 4;
      else if (slugs.some(x => obj === `${dev}_${x}`)) score = 4;
      else if (obj.startsWith(`${dev}_`) && slugs.some(x => obj.endsWith(`_${x}`))) score = 2;
      if (score < 0) continue;
      if (obj.startsWith(dev) || fn.toLowerCase().startsWith(dev)) score += 2;
      if (score > bestScore || (score === bestScore && id.length < best.length)) { best = id; bestScore = score; }
    }
    return best;
  }
  _code(name) { const m = String(name || '').match(/\(([^()]+)\)\s*$/); return m ? m[1].trim().toLowerCase() : null; }
  _st(k) { const id = this._ent(k); return id ? this._hass?.states?.[id] : undefined; }
  _ok(k) { const s = this._st(k); return !!s && !BAD_STATES.includes(String(s.state).toLowerCase()); }
  /* A HA button entity stays "unknown" until its first press, so only "unavailable" makes it unusable. */
  _btnOk(k) { const s = this._st(k); return !!s && String(s.state).toLowerCase() !== 'unavailable'; }
  _raw(k) { return this._ok(k) ? this._eff(this._ent(k)) : null; }
  /* Pending targets: after a command the card shows the requested state at once and keeps it
     for a short time. The ESP publishes the new value immediately, but a Modbus read that was
     already in flight can report the old value once more; without this hold the button or the
     setpoint jumps back and the next tap is computed from the old value. */
  _eff(id) {
    const st = this._hass?.states?.[id]; if (!st) return null;
    const real = String(st.state), p = this._pendSt?.[id];
    if (!p) return real;
    const now = Date.now();
    if (now > p.until || BAD_STATES.includes(real.toLowerCase())) { delete this._pendSt[id]; return real; }
    const same = p.num ? Math.abs(Number(real) - Number(p.v)) < 0.0051 : real === p.v;
    if (same && !p.seen) { p.seen = true; p.until = Math.min(p.until, now + PEND_CONFIRM_MS); }
    return p.v;
  }
  _expect(id, value, num) {
    if (!id) return;
    this._pendSt = this._pendSt || {};
    this._pendSt[id] = { v: String(value), num: !!num, until: Date.now() + PEND_MS, seen: false };
    clearTimeout(this._pendTimer);
    this._pendTimer = setTimeout(() => this._refreshNow(), PEND_MS + 60);
  }
  _unexpect(id) { if (this._pendSt?.[id]) { delete this._pendSt[id]; this._refreshNow(); } }
  _refreshNow() { this._update(); if (this._page === 'settings') this._updateSettings(); }
  _n(k) { const r = this._raw(k); if (r === null) return NaN; const n = Number(r); return Number.isFinite(n) ? n : NaN; }
  /* value Home Assistant actually reports, without a pending target: used to verify writes */
  _nReal(k) { if (!this._ok(k)) return NaN; const n = Number(this._st(k).state); return Number.isFinite(n) ? n : NaN; }
  _setpointMax(kind) {
    const key = kind === 'v' ? 'voltage_set' : 'current_set';
    const cfgKey = kind === 'v' ? 'max_v' : 'max_i';
    const fallback = kind === 'v' ? 24 : 20;
    const entityMax = Number(this._attr(key, 'max'));
    const cfgMax = Number(this._cfg?.[cfgKey]);
    const deviceMax = Number.isFinite(entityMax) && entityMax > 0 ? entityMax : fallback;
    return Math.min(deviceMax, Number.isFinite(cfgMax) && cfgMax > 0 ? cfgMax : deviceMax);
  }
  _attr(k, a) { return this._st(k)?.attributes?.[a]; }
  _f(n, d = 2) { return Number.isFinite(n) ? n.toFixed(d) : '—'; }
  _txt(el, s) { if (el && el.textContent !== s) el.textContent = s; }
  /* write-only-if-changed DOM helpers: an update touches only what really changed,
     so the browser does not restyle or repaint untouched parts of the card */
  _prop(el, k, v) { if (el && el[k] !== v) el[k] = v; }
  _cls(el, c) { if (el && el.className !== c) el.className = c; }
  _setAttr(el, k, v) { if (el && el.getAttribute(k) !== v) el.setAttribute(k, v); }
  _css(el, k, v) {
    if (!el) return;
    const c = el.__css || (el.__css = {});
    if (c[k] !== v) { c[k] = v; el.style.setProperty(k, v); }
  }
  _html(el, h) { if (el && el.__html !== h) { el.__html = h; el.innerHTML = h; } }
  _call(domain, service, data) {
    if (!this._hass) return Promise.reject(new Error('no hass'));
    if (this._stale) { this._toast(this._t('esp_off')); return Promise.reject(new Error('esp offline')); }
    const id = data?.entity_id;
    let target = null, num = false;
    if (typeof id === 'string') {
      if (service === 'turn_on' || service === 'turn_off') target = service === 'turn_on' ? 'on' : 'off';
      else if (service === 'set_value' && Number.isFinite(Number(data.value))) { target = Number(data.value); num = true; }
      else if (service === 'select_option' && data.option !== undefined) target = data.option;
    }
    if (target !== null) { this._expect(id, target, num); this._refreshNow(); }
    let res;
    try { res = Promise.resolve(this._hass.callService(domain, service, data)); } catch (err) { res = Promise.reject(err); }
    return target === null ? res : res.catch(err => { this._unexpect(id); throw err; });
  }
  _setNumber(key, value) {
    const id = this._ent(key);
    if (!id || !this._ok(key) || value === null || value === '' || !Number.isFinite(Number(value))) return Promise.resolve(false);
    return this._call('number', 'set_value', { entity_id: id, value: Number(value) }).then(() => true);
  }

  _scheduleAutoLock() {
    if (this._autoLockTimer) clearTimeout(this._autoLockTimer);
    this._autoLockTimer = setTimeout(() => {
      if (!this._lockedV || !this._lockedA) {
        this._toggleLock(true);
      }
    }, 15000);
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
    const link = this._raw('link');
    const hasLiveSignals = this._ok('voltage') || this._ok('output') || this._ok('voltage_set');
    const st = this._raw('esp_status');
    const espOnline = st !== null ? st === 'on' : ['voltage', 'output', 'voltage_set', 'link'].some(k => this._ok(k));
    const online = espOnline && (link !== null ? (link === 'on' || hasLiveSignals) : hasLiveSignals);
    const prot = espOnline ? this._raw('protection') : null;
    const normal = prot !== null && ['норма', 'normal', 'ok', 'none'].includes(prot.toLowerCase());
    const on = espOnline && this._raw('output') === 'on';

    if (!espOnline) {
      return {
        v: NaN, i: NaN, p: NaN, on: false, online: false, espOnline: false,
        prot: null, protKnown: false, fault: false,
        temp: NaN, tempEsp: NaN, vs: NaN, is: NaN
      };
    }

    const v = this._n('voltage'), i = this._n('current'), p = this._n('power');
    return {
      v, i, p, on, online, espOnline, prot, protKnown: prot !== null, fault: prot !== null && !normal,
      temp: this._n('temperature'), tempEsp: this._n('temp_esp'), vs: this._n('voltage_set'), is: this._n('current_set')
    };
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
      ['home', 'nav_home', 'home'], ['chart', 'nav_charts', 'charts'], ['profiles', 'nav_profiles', 'profiles'],
      ['gear', 'nav_settings', 'settings'], ['battery', 'nav_battery', 'battery']
    ];
    /* narrow screens hide the icons and use short labels where the full one does not fit */
    const navShort = { settings: 'nav_settings_s', battery: 'nav_battery_s' };
    const navHtml = nav.map(([ic, lb, go]) =>
      `<button class="${go === this._page ? 'active' : ''}" data-action="nav" data-go="${go}" ${go === 'soon' ? `aria-disabled="true" title="${esc(t('nav_soon'))}"` : `title="${esc(t(lb))}"`}><span class="ni">${ICON[ic]}</span><span class="nl${navShort[go] ? ' has-s' : ''}">${esc(t(lb))}</span>${navShort[go] ? `<span class="nl-s">${esc(t(navShort[go]))}</span>` : ''}</button>`).join('');
    const mnavHtml = nav.slice(0, 5).map(([ic, lb, go]) =>
      `<button class="${go === this._page ? 'active' : ''}" data-action="nav" data-go="${go}">${esc(t(lb))}</button>`).join('');
    const name = this._cfg.name || 'XY6020L';
    const wins = CHART_WINS.map(w => `<button class="tab ${w === this._cWin ? 'act' : ''}" data-action="cwin" data-win="${w}">${esc(t(`w${w}`))}</button>`).join('');

    this.shadowRoot.innerHTML = `<style>${STYLE}</style>
<ha-card><div class="wrap"><div class="shell${this._ro ? ' ro' : ''}" data-r="shell">
  <aside class="side"><nav class="nav">${navHtml}</nav></aside>
  <main class="main">
    <div class="mnav">${mnavHtml}</div>

  <div class="page act" data-page="home">
    <section class="dash-grid" data-r="dashGrid">
      <div class="dash-col dash-col-left">
        <header class="head" data-r="head">
          <div class="title">
            <div class="title-top">
              <h1>${esc(name)}</h1>
              <span class="espb off" data-r="espBadge">${esc(t('esp32'))}<span class="net">${ICON.wifi}</span></span>
            </div>
            <p>${esc(t('sub'))}</p>
          </div>
          <div class="head-right">
            <div class="head-net-badges">
              <span class="srcb off" data-r="srcBadge" title="${esc(t('src_title'))}"><span class="src-ico" data-r="srcIco">${ICON.plug}</span><span class="src-lbl" data-r="srcLbl">—</span></span>
            </div>
            <div class="head-temp-wrap">
              <button type="button" class="glass keylock-btn" data-action="toggle_key_lock" data-r="keyLockBtn" aria-label="${esc(t('key_lock_title_off'))}" title="${esc(t('key_lock_title_off'))}">
                <span class="keylock-ico" data-r="keyLockIco">${ICON.unlock}</span><span class="keylock-lbl">${esc(t('key_lock_lbl'))}</span>
              </button>
              <div class="head-temp-row">
                <span class="glass temp-mini-cell" title="${esc(t('s_tesp'))}"><span class="temp-icon">${ICON.chip}</span><span class="temp-label">${esc(t('lbl_temp_esp'))}</span><span class="temp-val" data-r="espTempVal">—</span><span class="temp-unit">°C</span></span>
                <span class="glass temp-mini-cell" title="${esc(t('s_tin'))}"><span class="temp-icon">${ICON.thermo}</span><span class="temp-label">${esc(t('lbl_temp_psu'))}</span><span class="temp-val" data-r="psuTempVal">—</span><span class="temp-unit">°C</span></span>
                <button type="button" class="glass temp-mini-cell auto-cell" data-action="toggle_auto_on" data-r="autoCell" aria-pressed="false" title="${esc(t('auto_title_off'))}"><span class="temp-icon">${ICON.autoOn}</span><span class="temp-label">${esc(t('auto_lbl'))}</span><span class="auto-sw" aria-hidden="true"><span class="auto-knob"></span></span></button>
              </div>
            </div>
          </div>
        </header>

        <div class="psu-cell psu-cell-large">
          ${renderPsu3D({ units: { v: t('v'), i: t('a'), p: t('w') }, lockTitle: t('key_lock_title_off') })}
          <button type="button" class="psu-prof-caption" data-action="open-qp-drop" data-r="psuProfCaption" title="${esc(t('qp_label'))}">
            <span class="psu-prof-ico">${ICON.profiles}</span>
            <span class="psu-prof-text" data-r="psuProfText">—</span>
          </button>
          <div class="alert" data-r="alert">
            <div class="al-head" data-action="alert-toggle" data-r="alertHead" role="button" tabindex="0" aria-expanded="false">
              <span class="ai">${ICON.cross}</span><span class="al-txt" data-r="alertTxt"></span>
              <button class="al-btn" data-action="clear" data-r="alertBtn">${esc(t('reset_prot'))}</button>
              <button class="al-btn" data-action="prot-fix" data-r="alertFix" style="display:none">${esc(t('pw_fix'))}</button>
              <span class="al-info" title="${esc(t('alert_more'))}">${ICON.info}</span>
            </div>
            <div class="al-more" data-r="alertMore"></div>
          </div>
        </div>

        <div class="ctl-stack">
          <div class="info-row">
          <div class="glass info-cell vin-cell" data-r="vinCell">
            <span class="info-icon">${ICON.plug}</span>
            <span class="info-label" title="${esc(t('lbl_vin'))}">${esc(t('lbl_vin_s'))}</span>
            <span class="info-main"><span class="info-val" data-r="vinVal">—</span><span class="info-unit">${esc(t('v'))}</span></span>

          </div>
          <div class="glass info-cell ah-cell" data-r="ahCell">
            <span class="info-icon">${ICON.battery}</span>
            <span class="info-label" title="${esc(t('lbl_ah_t'))}">${esc(t('lbl_ah'))}</span>
            <span class="info-main"><span class="info-val" data-r="ahVal">—</span><span class="info-unit">${esc(t('ahs'))}</span></span>
          </div>
          <div class="glass info-cell ontime-cell" data-r="onTimeCell">
            <span class="info-icon">${ICON.timer}</span>
            <span class="info-label" title="${esc(t('lbl_ontime'))}">${esc(t('lbl_ontime_c'))}</span>
            <span class="info-main"><span class="info-val" data-r="onTimeVal">—</span></span>
          </div>
        </div>

        <div class="glass ctl ctlV" data-r="ctlV">
          <div class="ch"><span class="i ib">${ICON.bolt}</span><span class="ct">${esc(t('voltage'))}</span>
            <button class="lockb lockb-v" data-action="lock_v" data-r="lockVBtn"></button>
            <span class="val" data-r="vVal">—</span></div>
          <div class="sl">
            <button class="rb" data-action="vminus" data-r="vm" aria-label="−">${ICON.minus}</button>
            <input type="range" data-slider="v" data-r="vSlider" min="0" max="24" step="0.1" value="0" aria-label="${esc(t('voltage'))}">
            <button class="rb" data-action="vplus" data-r="vp" aria-label="+">${ICON.plus}</button>
          </div>
        </div>

        <div class="glass ctl ctlA" data-r="ctlA">
          <div class="ch"><span class="i ig">${ICON.pulse}</span><span class="ct">${esc(t('current'))}</span>
            <button class="lockb lockb-a" data-action="lock_a" data-r="lockABtn"></button>
            <span class="val" data-r="aVal">—</span></div>
          <div class="sl">
            <button class="rb" data-action="iminus" data-r="im" aria-label="−">${ICON.minus}</button>
            <input type="range" data-slider="i" data-r="aSlider" min="0" max="20" step="0.05" value="0" aria-label="${esc(t('current'))}">
            <button class="rb" data-action="iplus" data-r="ip" aria-label="+">${ICON.plus}</button>
          </div>
        </div>
        </div>
      </div>

      <div class="dash-col dash-col-right">
        <div class="glass gauges gauges-expanded">
          <div class="gauge g-v">
            <div class="gbox">${gaugeSvg('gv', '#1b6dff', '#3fa9ff')}
              <div class="gtxt"><span class="gico">${ICON.bolt}</span><span class="gline"><span class="gnum" data-r="gvNum">—</span><span class="gunit">V</span></span></div>
            </div>
            <div class="gset" data-r="gvSet"></div>
          </div>
          <div class="gauge g-a">
            <div class="gbox">${gaugeSvg('ga', '#12b455', '#5fdc8c')}
              <div class="gtxt"><span class="gico">${ICON.pulse}</span><span class="gline"><span class="gnum" data-r="gaNum">—</span><span class="gunit">A</span></span></div>
            </div>
            <div class="gset" data-r="gaSet"></div>
          </div>
          <div class="gmode" data-r="gMode"></div>
        </div>

        <div class="dash-sub-row">
          <div class="glass quick" data-r="quickPresets"><div class="qhead"><span class="qt">${ICON.bolt}${esc(t('quick'))}</span>
            <div class="qprof-wrap"><button type="button" class="c-select-btn qprof-btn" data-action="open-qp-drop" data-r="qProfBtn" aria-label="${esc(t('qp_label'))}"><span class="c-select-val" data-r="qProfVal">${esc(t('qp_choose'))}</span><span class="c-select-arrow">${ICON.chevronDown}</span></button></div></div>
            <div class="qpres">${presetBtns}</div></div>

          <div class="glass pwr-cell">
            <button class="real-pwr-btn" data-action="toggle-power" data-r="pwrToggleBtn" aria-label="${esc(t('on_btn'))}" title="${esc(t('on_btn'))}">
              <div class="btn-bezel"><div class="btn-face"><span class="btn-icon">${ICON.power}</span></div></div>
            </button>
            <span class="pwr-status-text" data-r="pwrStatusText" style="display:none"></span>
          </div>
        </div>

        <div class="glass dash-prot-card" data-r="protCard">
          <div class="prot-card-head">
            <div class="prot-card-title-row">
              <span class="prot-card-icon">${ICON.shield}</span>
              <span class="prot-card-title">${esc(t('protections'))}</span>
              <button type="button" class="sinfo-btn" data-action="xy-info" aria-label="${esc(t('prot_info'))}" title="${esc(t('prot_info'))}">i</button>
            </div>
            <span class="prot-card-actions">
              <button class="prot-reset-btn" data-action="prot-reset" data-r="protResetBtn" hidden title="${esc(t('reset_prot'))}">${esc(t('reset_prot_short'))}</button>
              <span class="prot-card-status" data-r="protCardStatus">${esc(t('prot_ok'))}</span>
            </span>
          </div>
          <div class="prot-badges-grid">
            <div class="prot-badge" data-r="pbOvp" title="OVP (Over Voltage Protection)">
              <span class="pb-lbl">OVP</span>
              <span class="pb-val" data-r="pvOvp">—</span>
              <span class="pb-cur" data-r="pcOvp" title="${esc(t('pb_now'))}"></span>
            </div>
            <div class="prot-badge" data-r="pbOcp" title="OCP (Over Current Protection)">
              <span class="pb-lbl">OCP</span>
              <span class="pb-val" data-r="pvOcp">—</span>
              <span class="pb-cur" data-r="pcOcp" title="${esc(t('pb_now'))}"></span>
            </div>
            <div class="prot-badge" data-r="pbOpp" title="OPP (Over Power Protection)">
              <span class="pb-lbl">OPP</span>
              <span class="pb-val" data-r="pvOpp">—</span>
              <span class="pb-cur" data-r="pcOpp" title="${esc(t('pb_now'))}"></span>
            </div>
            <div class="prot-badge" data-r="pbOtp" title="OTP (Over Temperature Protection)">
              <span class="pb-lbl">OTP</span>
              <span class="pb-val" data-r="pvOtp">—</span>
              <span class="pb-cur" data-r="pcOtp" title="${esc(t('pb_now'))}"></span>
            </div>
            <div class="prot-badge" data-r="pbLvp" title="LVP (Low Voltage Protection)">
              <span class="pb-lbl">LVP</span>
              <span class="pb-val" data-r="pvLvp">—</span>
              <span class="pb-cur" data-r="pcLvp" title="${esc(t('pb_now'))}"></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>

  <div class="page" data-page="charts">
    <section class="glass cpage">
      <div class="chead"><h3>${ICON.pulse}${esc(t('ch_title'))}</h3><div class="cwins">${wins}</div></div>
      <div class="csel" data-r="cSel"></div>
      <div class="ctools">
        <div class="czoom">
          <button class="zb" data-action="czoom" data-z="out" title="${esc(t('z_out'))}" aria-label="${esc(t('z_out'))}">−</button>
          <button class="zb" data-action="czoom" data-z="in" title="${esc(t('z_in'))}" aria-label="${esc(t('z_in'))}">+</button>
          <button class="zb" data-action="czoom" data-z="left" title="${esc(t('z_left'))}" aria-label="${esc(t('z_left'))}">‹</button>
          <button class="zb" data-action="czoom" data-z="right" title="${esc(t('z_right'))}" aria-label="${esc(t('z_right'))}">›</button>
          <button class="zb wide" data-action="czoom" data-z="reset" data-r="cReset">${esc(t('z_reset'))}</button>
        </div>
        <div class="crange" data-r="cRange"></div>
      </div>
      <div class="cbox">
        <svg class="bigchart" data-r="bigChart" viewBox="0 0 960 340" preserveAspectRatio="none" aria-hidden="true"></svg>
        <div class="ctip" data-r="cTip"></div>
      </div>
      <div class="cstats" data-r="cStats"></div>
      <div class="cnote" data-r="cNote">${esc(t('ch_hint'))}</div>
    </section>
  </div>

  <div class="page" data-page="profiles">
    <section class="ppage" data-r="profBody"></section>
  </div>

  <div class="page" data-page="settings">
    <section class="spage" data-r="setBody"></section>
  </div>

  <div class="page" data-page="battery">
    <section class="bpage" data-r="batBody"></section>
  </div>
  </main></div></div>
  <div class="modal" data-r="modal"></div><div class="c-dropdown-popover" data-r="dropPopover"></div><div class="toast" data-r="toast" role="status"></div>
</ha-card><button type="button" class="to-top" data-action="to-top" data-r="toTop" aria-label="${esc(t('to_top'))}" title="${esc(t('to_top'))}"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M12 5.6 4.3 13.3l1.4 1.4L11 9.4V20h2V9.4l5.3 5.3 1.4-1.4z"/></svg></button>`;

    this._r = {}; this._pm = null; this._protSig = null; this._setSig = ''; this._cSelSig = '';
    this.shadowRoot.querySelectorAll('[data-r]').forEach(el => { this._r[el.dataset.r] = el; });
    /* pages scroll inside the card (the top panel stays put): the "to top" button follows the active page */
    this.shadowRoot.querySelectorAll('.page').forEach(pg => pg.addEventListener('scroll', e => this._scrollFn?.(e), { passive: true }));
    this._r.haCard = this.shadowRoot.querySelector('ha-card');
    this._r.gvArc = this.shadowRoot.querySelector('[data-r="gvArc"]');
    this._r.gaArc = this.shadowRoot.querySelector('[data-r="gaArc"]');
    this._bind();
    this._built = true;
    this._alertOpen = false; this._profSig = '';
    this._showPage(this._page);
    this._drawEvents();
    this._observeLayout();
    if (!this._active()) this._r.haCard?.classList?.add('anim-paused');
  }

  /* Wide layout: the top edge of the gauges block follows the top edge of the ESP32 badge */
  _observeLayout() {
    this._ro_obs?.disconnect();
    const main = this.shadowRoot.querySelector('.main');
    if (main && typeof ResizeObserver !== 'undefined') {
      this._ro_obs = new ResizeObserver(() => { this._alignTop(); this._fitFn?.(); });
      this._ro_obs.observe(main);
      const head = this.shadowRoot.querySelector('.head'); if (head) this._ro_obs.observe(head);
    }
    document.fonts?.ready?.then(() => this._alignTop());
    requestAnimationFrame(() => this._alignTop());
  }
  _fitPages() {
    const pg = this.shadowRoot.querySelector('.page.act'), card = this._r.haCard;
    if (!pg || !card) return;
    if (getComputedStyle(pg).overflowY !== 'auto') { this.style.removeProperty('--page-max'); return; }
    const vh = window.visualViewport?.height || window.innerHeight || 0;
    /* space under the page: the padding of its container and whatever the card draws below it */
    const main = pg.parentElement, r = pg.getBoundingClientRect();
    let below = (parseFloat(getComputedStyle(main).paddingBottom) || 0) + Math.max(0, card.getBoundingClientRect().bottom - main.getBoundingClientRect().bottom);
    for (let n = pg.nextElementSibling; n; n = n.nextElementSibling) if (!n.classList.contains('page')) below += n.getBoundingClientRect().height;
    const top = Math.min(Math.max(r.top, 0), vh * 0.6);
    const h = Math.max(260, Math.floor(vh - top - below - 8));
    if (Math.abs((this._pageMax || 0) - h) < 2) return;
    this._pageMax = h; this.style.setProperty('--page-max', `${h}px`);
  }
  _alignTop() {
    const col = this.shadowRoot.querySelector('.dash-col-right');
    const g = this.shadowRoot.querySelector('.gauges'), b = this._r.espBadge, grid = this._r.dashGrid;
    if (!col || !g || !b || !grid || this._page !== 'home') return;
    if (getComputedStyle(grid).display !== 'grid') { col.style.marginTop = ''; return; }
    const d = b.getBoundingClientRect().top - g.getBoundingClientRect().top;
    if (Math.abs(d) < 0.5) return;
    const cur = parseFloat(getComputedStyle(col).marginTop) || 0;
    col.style.marginTop = `${(cur + d).toFixed(1)}px`;
  }

  _bind() {
    const root = this.shadowRoot;
    root.addEventListener('click', e => {
      if (e.target === this._r.modal) { this._closeModal(); return; }
      const el = e.target.closest('[data-action]');
      if (!el || el.disabled) return;
      this._action(el.dataset.action, el, e);
    });
    root.addEventListener('input', e => {
      const t = e.target;
      if (t.dataset?.slider) this._sliderInput(t);
      if (t.dataset?.pm) this._pmInput(t);
      if (t.dataset?.sl) this._slCheck();
    });
    root.addEventListener('change', e => {
      const t = e.target;
      if (t.dataset?.slider) this._sliderCommit(t);
      if (t.dataset?.pm) this._pmInput(t);
      if (t.dataset?.action === 'soft') { this._soft = t.checked; this._save('soft', this._soft); }
      if (t.dataset?.cser) this._toggleSeries(t.dataset.cser, t.checked);
      if (t.dataset?.set) this._setChange(t);
      if (t.dataset?.qprof) this._quickProfile(t);
    });
    /* charts page: hover readout, drag-to-zoom, pan, pinch and wheel zoom */
    const cFrac = (svg, x) => {
      const b = svg.getBoundingClientRect(); if (!b.width) return 0;
      /* the plot area is the viewBox minus the axis margins (58 of 960 on each side) */
      return clamp(((x - b.left) / b.width * 960 - 58) / 844, 0, 1);
    };
    root.addEventListener('pointerdown', e => {
      const svg = e.target.closest?.('[data-r="bigChart"]'); if (!svg) return;
      this._cPtrs.set(e.pointerId, e.clientX);
      try { svg.setPointerCapture(e.pointerId); } catch (_) { /* optional */ }
      const f = cFrac(svg, e.clientX);
      if (this._cPtrs.size === 2) {
        const xs = [...this._cPtrs.values()];
        this._cDrag = { pinch: true, d0: Math.abs(xs[0] - xs[1]) || 1, at: cFrac(svg, (xs[0] + xs[1]) / 2), range: this._chartRange(Date.now()) };
        return;
      }
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      const pan = e.shiftKey || (e.pointerType !== 'mouse' && !!this._cView);
      this._cDrag = { pan, f0: f, f1: f, range: this._chartRange(Date.now()) };
      if (e.pointerType !== 'mouse' && !pan) { this._cHover = f; this._drawBig(true); }
    });
    root.addEventListener('pointermove', e => {
      const svg = e.target.closest?.('[data-r="bigChart"]'); if (!svg) return;
      const f = cFrac(svg, e.clientX), d = this._cDrag;
      if (this._cPtrs.has(e.pointerId)) this._cPtrs.set(e.pointerId, e.clientX);
      if (d?.pinch) {
        if (this._cPtrs.size < 2) return;
        const xs = [...this._cPtrs.values()], k = d.d0 / (Math.abs(xs[0] - xs[1]) || 1);
        this._cHover = null; this._zoomChart(k, d.at, d.range); return;
      }
      if (d?.pan) {
        const span = d.range.t1 - d.range.t0;
        this._setView(d.range.t0 - (f - d.f0) * span, d.range.t1 - (f - d.f0) * span);
        this._cHover = null; this._drawBig(true); return;
      }
      /* touch without zoom: the finger is a readout cursor, not a range selection */
      if (d && e.pointerType === 'mouse') d.f1 = f;
      this._cHover = f; this._drawBig(true);
    });
    const cUp = e => {
      if (!this._cPtrs.has(e.pointerId)) return;
      this._cPtrs.delete(e.pointerId);
      const d = this._cDrag; if (!d) return;
      if (d.pinch) { if (!this._cPtrs.size) this._cDrag = null; return; }
      this._cDrag = null;
      if (!d.pan && Math.abs(d.f1 - d.f0) > 0.012) {
        const span = d.range.t1 - d.range.t0, a = Math.min(d.f0, d.f1), b = Math.max(d.f0, d.f1);
        this._setView(d.range.t0 + a * span, d.range.t0 + b * span);
      }
      this._drawBig(true);
    };
    root.addEventListener('pointerup', cUp);
    root.addEventListener('pointercancel', cUp);
    root.addEventListener('pointerleave', e => {
      if (e.target?.dataset?.r === 'bigChart' && this._cHover !== null && !this._cDrag) { this._cHover = null; this._drawBig(true); }
    }, true);
    root.addEventListener('dblclick', e => {
      if (!e.target.closest?.('[data-r="bigChart"]')) return;
      this._cView = null; this._drawBig(true);
    });
    root.addEventListener('wheel', e => {
      const svg = e.target.closest?.('[data-r="bigChart"]'); if (!svg) return;
      e.preventDefault();
      const r = this._chartRange(Date.now()), span = r.t1 - r.t0;
      const horiz = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      if (e.shiftKey || horiz) {
        const dx = (horiz ? e.deltaX : e.deltaY) / 600;
        this._setView(r.t0 + dx * span, r.t1 + dx * span);
        this._drawBig(true); return;
      }
      this._zoomChart(e.deltaY > 0 ? 1.25 : 0.8, cFrac(svg, e.clientX));
    }, { passive: false });
    root.addEventListener('pointerdown', e => { if (e.target.dataset?.slider) this._drag[e.target.dataset.slider] = true; });
    root.addEventListener('pointerup', this._dragEndFn());
    root.addEventListener('pointercancel', this._dragEndFn());
    root.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        if (this._r.dropPopover?.classList.contains('show')) { this._closeCustomDropdown(); return; }
        if (this._r.modal?.classList.contains('show')) { this._closeModal(); return; }
      }
      if ((e.key === 'Enter' || e.key === ' ') && e.target === this._r.alertHead) { e.preventDefault(); this._setAlertOpen(!this._alertOpen); }
    });
    root.addEventListener('focusin', e => {
      const t = e.target;
      if (t && t.matches && t.matches('.mcard input, .mcard select, .mcard textarea')) {
        setTimeout(() => {
          t.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 120);
      }
    });
  }

  /* ---- actions ---- */
  _action(a, el) {
    if (this._ro && !['tab', 'nav', 'modal-close', 'cwin', 'czoom', 'param-info', 'confirm-unlock', 'alert-toggle', 'bat-pick', 'bat-clear', 'bat-show', 'bat-sel'].includes(a)) return undefined; /* read-only: no service calls */
    switch (a) {
      case 'toggle-power': return this._togglePower();
      case 'on': return this._turnOn();
      case 'off': return this._turnOff();
      case 'clear': return this._press('clear_protection');
      case 'prot-fix': return this._showPage('settings');
      case 'slot-edit': return this._openSlotEdit(el.dataset.eid);
      case 'sl-save': return this._slSave();
      case 'prot-reset': return this._askResetProtection();
      case 'toggle_key_lock': return this._toggleKeyLock();
      case 'toggle_auto_on': return this._toggleAutoOn();
      case 'bat-pick': return this._setBattery({ device_id: el.dataset.dev });
      case 'bat-clear': return this._setBattery({ device_id: '' });
      case 'bat-show': return this._setBattery({ show: !this._batCfg().show });
      case 'bat-sel': return this._r.batBody?.querySelector('.bat-sel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      case 'lock': return (this._lockedV || this._lockedA) ? this._showUnlockConfirm('both') : this._toggleLock(true);
      case 'lock_v': return this._lockedV ? this._showUnlockConfirm('v') : this._toggleLockV(true);
      case 'lock_a': return this._lockedA ? this._showUnlockConfirm('a') : this._toggleLockA(true);
      case 'confirm-unlock': {
        const target = el.dataset.target;
        if (target === 'v') this._toggleLockV(false);
        else if (target === 'a') this._toggleLockA(false);
        else this._toggleLock(false);
        this._scheduleAutoLock();
        return this._closeModal();
      }
      case 'param-info': return this._showParamInfo(el.dataset.code, el.dataset.eid);
      case 'xy-info': return this._showXyInfo();
      case 'ss-slot': return this._ssSlotDrop(el);
      case 'ss-save': return this._ssSave();
      case 'to-top': return this._toTop();
      case 'vminus': return this._step('voltage_set', 'v', -1);
      case 'vplus': return this._step('voltage_set', 'v', 1);
      case 'iminus': return this._step('current_set', 'i', -1);
      case 'iplus': return this._step('current_set', 'i', 1);
      case 'preset': return this._preset(Number(el.dataset.preset));
      case 'open-qp-drop': return this._openQuickProfileDropdown(el);
      case 'open-pm-drop': return this._openPmDropdown(el, el.dataset.k);
      case 'open-setting-drop': return this._openSettingDropdown(el);
      case 'close-cpopover': return this._closeCustomDropdown();
      case 'cpop-item': return this._cpopSelectCb ? this._cpopSelectCb(el.dataset.val) : undefined;
      case 'charge': return this._openProfile({ chem: el.dataset.chem });
      case 'alert-toggle': return this._setAlertOpen(!this._alertOpen);
      case 'confirm-ok': { const cb = this._confirmCb; this._closeModal(); return cb ? cb() : undefined; }
      case 'pf-new': return this._openProfile({});
      case 'pf-open': { const pr = this._profiles().find(x => x.id === el.dataset.id); return pr ? this._openProfile(pr) : undefined; }
      case 'pf-del': return this._deleteProfile(el.dataset.id);
      case 'pf-load': return this._loadProfile(el.dataset.id);
      case 'pm-reset': if (this._pm) { delete this._pm.ov[el.dataset.k]; this._pmRefresh(); } return undefined;
      case 'pm-reset-all': if (this._pm) { this._pm.ov = {}; this._pmRefresh(); } return undefined;
      case 'pm-ow-yes': { const pm = this._pm; if (!pm) return undefined; const on = pm.ask === 'on'; pm.ask = null; pm.owOk = true; return this._applyProfile(on); }
      case 'pm-ow-no': if (this._pm) { this._pm.ask = null; this._pmRefresh(); } return undefined;
      case 'pm-save': return this._pmSave();
      case 'tab': return this._setTab(el.dataset.tab);
      case 'nav': return this._nav(el.dataset.go);
      case 'modal-close': return this._closeModal();
      case 'cwin': return this._setWin(Number(el.dataset.win));
      case 'czoom': {
        const z = el.dataset.z;
        if (z === 'in') return this._zoomChart(0.5);
        if (z === 'out') return this._zoomChart(2);
        if (z === 'left' || z === 'right') { const r = this._chartRange(Date.now()), d = (r.t1 - r.t0) * (z === 'left' ? -0.4 : 0.4); this._setView(r.t0 + d, r.t1 + d); return this._drawBig(true); }
        this._cView = null; return this._drawBig(true);
      }
      case 'set-toggle': return this._setToggle(el.dataset.eid);
      case 'set-press': return this._setPress(el.dataset.eid);
      case 'set-step': return this._setStep(el.dataset.eid, Number(el.dataset.dir));
      case 'pm-chem': return this._openProfile({ ...this._pm, chem: el.dataset.chem, cfg: null, target: null, rate: null, ov: {} });
      case 'pm-apply': return this._applyProfile(false);
      case 'pm-apply-on': return this._applyProfile(true);
      default: return undefined;
    }
  }
  _askResetProtection() {
    const s = this._state();
    if (!s.espOnline || !s.fault || !this._btnOk('clear_protection')) return undefined;
    const x = s.prot ? this._stateText(s.prot) : 'FAULT';
    return this._confirmAsk(this._t('confirm_reset_prot_msg', { x }), this._t('reset_prot'), () => {
      const id = this._ent('clear_protection'); if (!id || !this._btnOk('clear_protection')) return undefined;
      return this._call('button', 'press', { entity_id: id }).then(() => this._toast(this._t('set_saved', { x: this._t('reset_prot') })), () => this._toast(this._t('toast_err')));
    }, true, this._t('confirm_reset_prot_title'));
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
    // The card writes to the ESPHome output switch. PSU Modbus telemetry may be offline
    // while the ESP remains reachable, so do not block power-on on s.online alone.
    if (!s.espOnline) return this._toast(this._t('toast_offline'));
    if (s.fault) return this._toast(this._t('toast_fault'));
    if (this._profile) {
      this._toggleLock(true);
      if (this._ok('key_lock')) {
        this._call('switch', 'turn_on', { entity_id: this._ent('key_lock') }).catch(() => {});
      }
    }
    const soft = this._ok('soft_start_on') ? !['Вимкнено', 'off', 'unknown', 'unavailable'].includes(String(this._raw('soft_start_on'))) : this._soft;
    if (soft && this._ok('soft_start')) return this._press('soft_start');
    const id = this._ent('output'); if (!id) return;
    return this._call('switch', 'turn_on', { entity_id: id }).catch(() => this._toast(this._t('toast_err')));
  }
  _turnOff() {
    const id = this._ent('output'); if (!id) return;
    return this._call('switch', 'turn_off', { entity_id: id }).catch(() => this._toast(this._t('toast_err')));
  }
  _toggleLockV(force) {
    if (typeof force === 'boolean' && force === this._lockedV) return;
    this._lockedV = typeof force === 'boolean' ? force : !this._lockedV;
    this._save('lock_v', this._lockedV);
    this._log(this._t(this._lockedV ? 'ev_lock_v_on' : 'ev_lock_v_off'));
    if (!this._lockedV) this._scheduleAutoLock();
    else if (this._lockedA && this._autoLockTimer) { clearTimeout(this._autoLockTimer); this._autoLockTimer = null; }
    this._update();
  }
  _toggleLockA(force) {
    if (typeof force === 'boolean' && force === this._lockedA) return;
    this._lockedA = typeof force === 'boolean' ? force : !this._lockedA;
    this._save('lock_a', this._lockedA);
    this._log(this._t(this._lockedA ? 'ev_lock_a_on' : 'ev_lock_a_off'));
    if (!this._lockedA) this._scheduleAutoLock();
    else if (this._lockedV && this._autoLockTimer) { clearTimeout(this._autoLockTimer); this._autoLockTimer = null; }
    this._update();
  }
  _toggleLock(force) {
    const target = typeof force === 'boolean' ? force : (!this._lockedV || !this._lockedA);
    this._toggleLockV(target);
    this._toggleLockA(target);
    if (!target) this._scheduleAutoLock();
    else if (this._autoLockTimer) { clearTimeout(this._autoLockTimer); this._autoLockTimer = null; }
  }
  _toggleKeyLock(force) {
    const id = this._ent('key_lock');
    const isModuleLocked = this._moduleLocked();
    const target = typeof force === 'boolean' ? force : !isModuleLocked;
    if (!target) {
      const msg = this._t('confirm_unlock_module_msg');
      const btn = this._t('confirm_unlock_btn');
      return this._confirmAsk(msg, btn, () => {
        /* physical PSU buttons only: the card V/A sliders keep their own lock */
        if (id && this._ok('key_lock')) {
          this._call('switch', 'turn_off', { entity_id: id }).catch(() => this._toast(this._t('toast_err')));
        } else this._keyLockedLocal = false;
        this._toast(this._t('toast_module_unlocked'));
        this._update();
      }, false);
    } else {
      /* "Buttons" controls only the physical PSU buttons; the card V/A sliders lock on their own */
      if (id && this._ok('key_lock')) {
        this._call('switch', 'turn_on', { entity_id: id }).catch(() => this._toast(this._t('toast_err')));
      } else this._keyLockedLocal = true;
      this._toast(this._t('toast_module_locked'));
      this._update();
    }
  }
  /* "Auto": with current firmware the ESP "Auto restart" switch (output back on after a delay once
     input power returns, only if it was on when power was lost); older firmware falls back to the
     PSU's own Power-on output. Turning it on asks for confirmation. */
  _autoKey() { return this._ok('auto_restart') ? 'auto_restart' : 'power_on_output'; }
  _autoDelay() { const d = this._n('auto_restart_delay'); return Number.isFinite(d) ? String(Math.round(d)) : '5'; }
  _autoT(k) { return this._autoKey() === 'auto_restart' ? this._t(k + '_esp', { x: this._autoDelay() }) : this._t(k); }
  _autoOn() { return this._raw(this._autoKey()) === 'on'; }
  _toggleAutoOn() {
    const key = this._autoKey();
    const id = this._ent(key);
    if (!id || !this._ok(key)) return this._toast(this._t('auto_na'));
    if (this._autoOn()) {
      this._call('switch', 'turn_off', { entity_id: id }).then(() => this._toast(this._t('toast_auto_off'))).catch(() => this._toast(this._t('toast_err')));
      return undefined;
    }
    return this._confirmAsk(this._autoT('confirm_auto_msg'), this._t('confirm_auto_btn'), () => {
      this._call('switch', 'turn_on', { entity_id: id }).then(() => this._toast(this._t('toast_auto_on'))).catch(() => this._toast(this._t('toast_err')));
    }, false);
  }
  _updateAutoOn() {
    const el = this._r.autoCell;
    if (!el) return;
    const ok = this._ok(this._autoKey());
    const on = ok && this._autoOn();
    const wait = on && this._autoKey() === 'auto_restart' && this._raw('auto_pending') === 'on';
    el.classList.toggle('on', on);
    el.classList.toggle('wait', wait);
    el.classList.toggle('na', !ok);
    this._setAttr(el, 'aria-pressed', on ? 'true' : 'false');
    let title = !ok ? this._t('auto_na') : this._autoT(on ? 'auto_title_on' : 'auto_title_off');
    if (wait) title += ' ' + this._t('auto_wait_esp', { x: this._autoDelay() });
    if (el.title !== title) el.title = title;
  }
  _moduleLocked() {
    return this._ok('key_lock') ? (this._raw('key_lock') === 'on') : this._keyLockedLocal !== false;
  }
  _updateKeyLock(s) {
    const btn = this._r.keyLockBtn;
    if (!btn) return;
    const isModuleLocked = this._moduleLocked();
    btn.classList.toggle('locked', !!isModuleLocked);
    const title = this._t(isModuleLocked ? 'key_lock_title_on' : 'key_lock_title_off');
    this._prop(btn, 'title', title);
    this._setAttr(btn, 'aria-label', title);
    if (this._keyLockIcoSig !== isModuleLocked) {
      this._keyLockIcoSig = isModuleLocked;
      const icoEl = this._r.keyLockIco || btn.querySelector('.keylock-ico');
      if (icoEl) icoEl.innerHTML = isModuleLocked ? ICON.lock : ICON.unlock;
    }
  }
  _guard(kind) {
    const s = this._state();
    const isLocked = (kind === 'i' || kind === 'a') ? this._lockedA : kind === 'v' ? this._lockedV : (this._lockedV || this._lockedA);
    if (isLocked) {
      const msg = (kind === 'i' || kind === 'a') ? this._t('toast_locked_a') : kind === 'v' ? this._t('toast_locked_v') : this._t('toast_locked');
      this._toast(msg);
      return false;
    }
    if (!s.espOnline) { this._toast(this._t('toast_offline')); return false; }
    return true;
  }
  _step(key, kind, dir) {
    if (!this._guard(kind)) return;
    const step = kind === 'v' ? 0.1 : 0.05;
    const max = this._setpointMax(kind);
    const cur = Number(this._q?.[kind]?.value ?? this._drag[`val${kind}`] ?? this._n(key));
    if (!Number.isFinite(cur)) return;
    let next;
    if (kind === 'v') {
      next = clamp(Math.round((cur + dir * step) * 10) / 10, 0, max);
      next = Number(next.toFixed(1));
    } else {
      next = clamp(Math.round((cur + dir * step) * 20) / 20, 0, max);
      next = Number(next.toFixed(2));
    }
    this._scheduleAutoLock();
    this._queueSet(kind, next, STEP_SEND_MS, STEP_MAX_WAIT_MS);
  }
  /* Main V/I controls do not write on every tap or slider move: the requested value is shown at
     once and sent to the PSU as one command when the user pauses (fewer Modbus writes, no queue
     of stale values, no Auto OVP write per tap). */
  _queueSet(kind, value, delay, maxWait) {
    const q = this._q || (this._q = {});
    const now = Date.now();
    const e = q[kind] || (q[kind] = { first: now });
    e.value = value;
    clearTimeout(e.timer);
    const wait = maxWait ? Math.max(0, Math.min(delay, e.first + maxWait - now)) : delay;
    e.timer = setTimeout(() => this._flushSet(kind), wait);
    this._showSet(kind, value);
  }
  _flushSet(kind, now) {
    const e = this._q?.[kind]; if (!e) return;
    clearTimeout(e.timer);
    if (!now && this._drag[kind]) { e.timer = setTimeout(() => this._flushSet(kind), SLIDER_SEND_MS); return; } /* still dragging */
    delete this._q[kind];
    this._hold[kind] = Date.now();
    if (!this._guard(kind)) { if (this._update) this._update(true); return; }
    this._setNumber(kind === 'v' ? 'voltage_set' : 'current_set', e.value).catch(() => this._toast(this._t('toast_err')));
  }
  _cancelQueued() {
    for (const k of ['v', 'i']) { const e = this._q?.[k]; if (e) { clearTimeout(e.timer); delete this._q[k]; } }
  }
  _showSet(kind, v) {
    const r = this._r || {};
    const sl = r[kind === 'v' ? 'vSlider' : 'aSlider'];
    const dec = kind === 'v' ? 1 : 2;
    if (sl) {
      const max = Number(sl.max) || this._setpointMax(kind);
      if (!this._drag[kind]) this._prop(sl, 'value', v.toFixed(dec));
      this._css(sl, '--p', `${clamp(v / max * 100, 0, 100)}%`);
    }
    this._txt(r[kind === 'v' ? 'vVal' : 'aVal'], `${v.toFixed(dec)} ${this._t(kind === 'v' ? 'v' : 'a')}`);
  }
  _sliderInput(el) {
    const kind = el.dataset.slider;
    if (kind === 'v' ? this._lockedV : this._lockedA) {
      const cur = Number(this._drag[`val${kind}`] ?? this._n(kind === 'v' ? 'voltage_set' : 'current_set'));
      if (Number.isFinite(cur)) el.value = cur.toFixed(kind === 'v' ? 1 : 2);
      this._guard(kind);
      return;
    }
    let v = Number(el.value);
    if (kind === 'v') {
      v = clamp(Math.round(v * 10) / 10, 0, this._setpointMax(kind));
      el.value = v.toFixed(1);
    } else {
      v = clamp(Math.round(v * 20) / 20, 0, this._setpointMax(kind));
      el.value = v.toFixed(2);
    }
    this._drag[`val${kind}`] = v;
    const max = Number(el.max) || (kind === 'v' ? 24 : 20);
    el.style.setProperty('--p', `${clamp(v / max * 100, 0, 100)}%`);
    this._scheduleAutoLock();
    this._txt(this._r[kind === 'v' ? 'vVal' : 'aVal'], `${v.toFixed(kind === 'v' ? 1 : 2)} ${this._t(kind === 'v' ? 'v' : 'a')}`);
  }
  _sliderCommit(el) {
    const kind = el.dataset.slider;
    const key = kind === 'v' ? 'voltage_set' : 'current_set';
    let val = Number(el.value);
    if (kind === 'v') {
      val = clamp(Math.round(val * 10) / 10, 0, this._setpointMax(kind));
    } else {
      val = clamp(Math.round(val * 20) / 20, 0, this._setpointMax(kind));
    }
    this._scheduleAutoLock();
    delete this._drag[`val${kind}`]; this._drag[kind] = false; this._hold[kind] = Date.now();
    if (!Number.isFinite(val) || !this._ent(key)) return;
    if (!this._guard(kind)) { this._cancelQueued(); this._update(true); return; }
    this._queueSet(kind, val, SLIDER_SEND_MS);
  }
  async _preset(n) {
    if (!this._guard('v') || !this._guard('i')) return;
    this._scheduleAutoLock();
    const x = (this._cfg.presets || DEFAULT_PRESETS)[n]; if (!x) return;
    this._cancelQueued();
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
    return this._showPage(go);
  }
  _showPage(page) {
    this._r.toTop?.classList.remove('show'); this._scrollY = 0;
    this._page = ['home', 'charts', 'profiles', 'settings', 'battery'].includes(page) ? page : 'home';
    if (this._page === 'profiles') this._ensureProfiles(true);
    this.shadowRoot.querySelectorAll('.page').forEach(el => el.classList.toggle('act', el.dataset.page === this._page));
    this.shadowRoot.querySelectorAll('.nav button, .mnav button').forEach(b => b.classList.toggle('active', b.dataset.go === this._page));
    if (this._page === 'charts') { this._renderSeriesPicker(); this._loadChartHistory(); this._drawBig(true); }
    if (this._page === 'settings') { this._setSig = ''; this._updateSettings(); }
    if (this._page === 'profiles') { this._profSig = ''; this._renderProfiles(); }
    if (this._page === 'battery') { this._batSig = ''; this._watch = null; this._renderBattery(); }
    if (this._page === 'home') { this._drawChart(true); requestAnimationFrame(() => this._alignTop()); }
    this._pageMax = 0; this._fitFn?.();
  }

  /* transitions: events, auto-lock, charging session.
     While the ESP is offline the output state is unknown, not "off": the last known
     output/protection state is kept, so a link drop neither ends a charging session
     nor drops the active profile; it is re-evaluated once the ESP is back. */
  _trackTransitions(s) {
    const t = k => this._t(k), prev = this._prev;
    this._prev = {
      on: s.espOnline ? s.on : (prev ? prev.on : false), online: s.online,
      prot: s.espOnline ? s.prot : (prev ? prev.prot : null), fault: s.espOnline ? s.fault : !!prev?.fault
    };
    if (!prev) return;
    if (s.espOnline && prev.on !== s.on) {
      this._log(t(s.on ? 'ev_on' : 'ev_off'));
      if (s.on) {
        if (this._cfg.auto_lock !== false && (!this._lockedV || !this._lockedA)) this._toggleLock(true);
        if (this._profile) {
          this._toggleLock(true);
          if (this._ok('key_lock')) {
            this._call('switch', 'turn_on', { entity_id: this._ent('key_lock') }).catch(() => {});
          }
          if (!this._profile.started) { this._profile.started = Date.now(); this._save('profile', this._profile); }
        }
      } else if (this._profile?.started) {
        this._log(t('ev_charge_end')); this._profile = null; this._save('profile', null);
      }
    }
    if (prev.online !== s.online) this._log(t(s.online ? 'ev_link_ok' : 'ev_link_lost'), s.online ? '' : 'bad');
    if (s.espOnline && prev.prot !== s.prot && s.protKnown) {
      if (s.fault) this._log(t('ev_fault', { x: this._stateText(s.prot) }), 'bad');
      else if (prev.fault) this._log(t('ev_clear'));
    }
  }

  /* ---- main update ---- */
  _update(force) {
    if (!this._built || !this._hass) return;
    const r = this._r, t = k => this._t(k), s = this._state();
    const presets = this._cfg.presets || DEFAULT_PRESETS;
    const maxV = this._setpointMax('v'), maxI = this._setpointMax('i');
    /* short ESP link drop: keep the last values (dimmed, controls blocked) for offline_grace seconds
       instead of blanking the whole card; after that the usual offline placeholders are shown */
    const tNow = Date.now(), grace = clamp(Number(this._cfg.offline_grace ?? 20), 0, 300) * 1000;
    if (s.espOnline) { this._seenOnline = true; this._offSince = 0; }
    else if (this._seenOnline && !this._offSince) this._offSince = tNow;
    const stale = !s.espOnline && this._seenOnline && grace > 0 && tNow - this._offSince < grace;
    if (this._stale !== stale) { this._stale = stale; r.shell.classList.toggle('stale', stale); }
    if (stale) {
      r.espBadge.classList.add('off'); this._prop(r.espBadge, 'title', t('esp_off'));
      return;
    }
    this._trackTransitions(s);

        /* sampling */
    const now = Date.now();
    if (Number.isFinite(s.v) && Number.isFinite(s.i) && Number.isFinite(s.p) && now - this._lastSample > 4500) {
      this._lastSample = now;
      this._samples.push({ t: now, v: s.v, i: s.i, p: s.p });
      const cut = now - (this._minutes + 5) * 60000;
      while (this._samples.length && this._samples[0].t < cut) this._samples.shift();
    }

    /* classes */
    r.shell.classList.toggle('is-on', s.on);
    (r.wrap || (r.wrap = this.shadowRoot.querySelector('.wrap')))?.classList.toggle('is-on', s.on);
    if (r.ctlV) r.ctlV.classList.toggle('locked', this._lockedV);
    if (r.ctlA) r.ctlA.classList.toggle('locked', this._lockedA);

    /* header: ESP32 badge with network icon */
    r.espBadge.classList.toggle('off', !s.espOnline);
    this._prop(r.espBadge, 'title', t(s.espOnline ? 'esp_on' : 'esp_off'));
    if (r.srcBadge) {
      r.srcBadge.classList.toggle('off', !s.espOnline);
      if (!s.espOnline) {
        if (r.srcLbl) this._txt(r.srcLbl, '—');
        this._html(r.srcIco, ICON.plug);
        this._cls(r.srcBadge, 'srcb off');
        this._prop(r.srcBadge, 'title', t('src_offline'));
      } else {
        /* the XY6020L is powered only from the mains PSU: online means mains is present */
        if (r.srcLbl) this._txt(r.srcLbl, t('src_mains'));
        this._html(r.srcIco, ICON.plug);
        this._cls(r.srcBadge, 'srcb mains');
        this._prop(r.srcBadge, 'title', `${t('src_title')}: ${t('src_mains')}`);
      }
    }
    const fanState = this._raw('fan');
    this._txt(r.fanLbl, fanState ? fanState : t('auto'));
    if (r.lockVBtn) {
      r.lockVBtn.classList.toggle('unlocked', !this._lockedV);
      const lockVHtml = `${this._lockedV ? ICON.lock : ICON.unlock}<span class="lockb-lbl"><span class="lockb-unit">V</span><span class="lockb-txt"> ${esc(t(this._lockedV ? 'lock_on' : 'lock_off'))}</span></span>`;
      this._html(r.lockVBtn, lockVHtml);
      this._prop(r.lockVBtn, 'title', t(this._lockedV ? 'lock_v_title_on' : 'lock_v_title_off'));
    }
    if (r.lockABtn) {
      r.lockABtn.classList.toggle('unlocked', !this._lockedA);
      const lockAHtml = `${this._lockedA ? ICON.lock : ICON.unlock}<span class="lockb-lbl"><span class="lockb-unit">A</span><span class="lockb-txt"> ${esc(t(this._lockedA ? 'lock_on' : 'lock_off'))}</span></span>`;
      this._html(r.lockABtn, lockAHtml);
      this._prop(r.lockABtn, 'title', t(this._lockedA ? 'lock_a_title_on' : 'lock_a_title_off'));
    }
    const spd = !Number.isFinite(s.temp) || s.temp < 35 ? 4 : s.temp < 50 ? 2 : 1;
    this._css(r.fanRot, '--fs', `${spd}s`);

    /* Active profile resolution */
    const matchProf = this._matchedProfile();
    const activeProf = matchProf ? this._profile : null;
    const fwProg = this._ok('act_prog') ? String(this._raw('act_prog') || '').trim() : '';
    const profSlot = matchProf ? matchProf.slot : (/^M\d$/.test(fwProg) ? fwProg : '');
    const profName = matchProf ? matchProf.name : '';

    /* PSU display + gauges */
    updatePsu3D(this.shadowRoot, {
      v: s.v,  // Measured live voltage on PSU terminals
      i: s.i,  // Measured live current on PSU terminals
      p: s.p,  // Measured live power on PSU terminals
      espOnline: s.espOnline,
      mode: !s.on ? '' : /^CC/i.test(String(this._raw('mode') || '')) ? 'cc' : /^CV/i.test(String(this._raw('mode') || '')) ? 'cv' : 'cv',
      on: s.on,
      profileSlot: profSlot,
      keyLocked: this._moduleLocked(),
      lockTitle: this._t(this._moduleLocked() ? 'key_lock_title_on' : 'key_lock_title_off'),
      battery: this._batOverlay()
    });

    if (r.psuProfText) {
      const txt = matchProf ? `${profSlot}${profName ? ` · ${profName}` : ''}` : (profSlot && profSlot !== 'M0' ? profSlot : this._t(this._profiles().length ? 'qp_manual' : 'qp_none'));
      this._txt(r.psuProfText, txt);
    }
    this._updateKeyLock(s);
    this._updateAutoOn();

    /* Live temperatures under PSU */
    const tempPsu = this._n('temperature');
    const tempEsp = s.espOnline ? this._n('temp_esp') : NaN;
    if (r.psuTempVal) {
      this._txt(r.psuTempVal, Number.isFinite(tempPsu) ? tempPsu.toFixed(1) : '—');
      r.psuTempVal.closest('.temp-mini-cell')?.classList.toggle('warn', Number.isFinite(tempPsu) && tempPsu >= 55);
      r.psuTempVal.closest('.temp-mini-cell')?.classList.toggle('hot', Number.isFinite(tempPsu) && tempPsu >= 65);
    }
    if (r.espTempVal) {
      this._txt(r.espTempVal, s.espOnline && Number.isFinite(tempEsp) ? tempEsp.toFixed(1) : '—');
      r.espTempVal.closest('.temp-mini-cell')?.classList.toggle('warn', s.espOnline && Number.isFinite(tempEsp) && tempEsp >= 65);
      r.espTempVal.closest('.temp-mini-cell')?.classList.toggle('hot', s.espOnline && Number.isFinite(tempEsp) && tempEsp >= 75);
    }
    this._txt(r.gvNum, s.espOnline ? this._f(s.v, 2) : '—');
    this._txt(r.gaNum, s.espOnline ? this._f(s.i, 2) : '—');
    this._txt(r.gvSet, s.espOnline && Number.isFinite(s.vs) ? `${t('set')}: ${this._f(s.vs, 2)} ${t('v')}` : '—');
    this._txt(r.gaSet, s.espOnline && Number.isFinite(s.is) ? `${t('set')}: ${this._f(s.is, 2)} ${t('a')}` : '—');
    this._arc(r.gvArc, s.espOnline ? s.v / maxV : 0);
    this._arc(r.gaArc, s.espOnline ? s.i / maxI : 0);
    /* what the PSU is regulating right now: CV (voltage) or CC (current) */
    const modeRaw = String(this._raw('mode') || '');
    const mode = !s.on ? 'off' : /^CC/i.test(modeRaw) ? 'cc' : /^CV/i.test(modeRaw) ? 'cv' : '';
    if (r.gMode) {
      if (!s.espOnline) {
        const html = `<span class="dot"></span>—`;
        this._html(r.gMode, html);
        this._cls(r.gMode, 'gmode off');
      } else {
        const html = mode ? `<span class="dot"></span>${esc(t('reg_' + mode))}` : '';
        this._html(r.gMode, html);
        this._cls(r.gMode, `gmode ${mode}`);
      }
    }
    r.gvSet?.classList.toggle('reg', mode === 'cv');
    r.gaSet?.classList.toggle('reg', mode === 'cc');

    /* charge counter (Ah) in the info row under the PSU */
    const ah = s.espOnline ? this._n('session_ah') : NaN;
    if (r.ahVal) this._txt(r.ahVal, Number.isFinite(ah) ? ah.toFixed(2) : '—');

    /* input voltage, output on-time and load */
    if (!s.espOnline) {
      this._txt(r.vinVal, '—');
      this._txt(r.onTimeVal, '—');
    } else {
      const vin = this._n('vin');
      this._txt(r.vinVal, Number.isFinite(vin) ? vin.toFixed(2) : '—');
      const lvpN = this._n('lvp');
      r.vinCell?.classList.toggle('hot', Number.isFinite(vin) && Number.isFinite(lvpN) && lvpN > 0 && vin <= lvpN + 0.3);
      const onRaw = this._raw('on_time');
      this._txt(r.onTimeVal, onRaw !== null ? onRaw : (s.on ? '—' : t('ontime_off')));
    }

    /* controls */
    for (const [kind, key, max, step, dec, valEl, sl, m, p, u] of [
      ['v', 'voltage_set', maxV, 0.1, 1, r.vVal, r.vSlider, r.vm, r.vp, t('v')],
      ['i', 'current_set', maxI, 0.05, 2, r.aVal, r.aSlider, r.im, r.ip, t('a')]]) {
      const dis = (kind === 'v' ? this._lockedV : this._lockedA) || !s.espOnline;
      const val = s[kind === 'v' ? 'vs' : 'is'];
      this._prop(sl, 'max', String(max)); this._prop(sl, 'step', String(step));
      this._prop(sl, 'disabled', dis); this._prop(m, 'disabled', dis); this._prop(p, 'disabled', dis);
      if (!this._drag[kind] && this._drag[`val${kind}`] === undefined && !this._q?.[kind] && Date.now() - (this._hold[kind] || 0) > 1500) {
        if (!s.espOnline) {
          this._prop(sl, 'value', '0');
          this._css(sl, '--p', '0%');
          this._txt(valEl, '—');
        } else {
          let shown = Number.isFinite(val) ? val : 0;
          if (kind === 'v') shown = clamp(Math.round(shown * 10) / 10, 0, max);
          else shown = clamp(Math.round(shown * 20) / 20, 0, max);
          if (Number(sl.value) !== shown || force) sl.value = String(shown);
          this._css(sl, '--p', `${clamp(shown / max * 100, 0, 100)}%`);
          this._txt(valEl, `${shown.toFixed(dec)} ${u}`);
        }
      }
    }
    /* Realistic single power pushbutton with backlight */
    if (r.pwrToggleBtn) {
      r.pwrToggleBtn.classList.toggle('is-on', s.on);
      this._prop(r.pwrToggleBtn, 'disabled', !s.on && (!s.espOnline || s.fault));
      const lbl = s.on ? t('off_btn') : t('on_btn');
      if (r.pwrToggleBtn.title !== lbl) { r.pwrToggleBtn.title = lbl; r.pwrToggleBtn.setAttribute('aria-label', lbl); }
    }
    if (r.pwrStatusText) {
      this._txt(r.pwrStatusText, !s.espOnline ? '—' : (s.on ? t('psu_is_on') : t('psu_is_off')));
      this._cls(r.pwrStatusText, `pwr-status-text ${!s.espOnline ? 'offline' : (s.on ? 'is-on' : 'is-off')}`);
    }
    this._prop(r.onBtn, 'disabled', s.on || !s.espOnline || s.fault);
    this._prop(r.offBtn, 'disabled', !s.on);
    this._prop(r.softChk, 'checked', this._soft); this._prop(r.softChk, 'disabled', !this._ok("soft_start"));
    this.shadowRoot.querySelectorAll('.pre').forEach(b => {
      const x = presets[Number(b.dataset.preset)];
      b.classList.toggle('act', !!x && Math.abs(s.vs - x.voltage) < 0.005 && Math.abs(s.is - x.currentValue) < 0.005);
      this._prop(b, 'disabled', this._lockedV || this._lockedA || !s.espOnline);
    });

    this._updateQuickProfiles(s);
    this._updateAlerts(s); this._updateProtections(s);
    this._sampleSeries(now);
    if (this._page === 'home') { this._drawChart(); if (this._tab === 'stats') this._drawStats(); }
    if (this._page === 'charts') this._drawBig();
    if (this._page === 'settings') this._updateSettings();
    if (this._page === 'profiles') this._renderProfiles();
    if (this._page === 'battery') this._renderBattery();
    if (this._pm) this._pmRefresh();
  }

  _arc(el, f) {
    if (!el) return;
    const v = clamp(Number.isFinite(f) ? f : 0, 0, 1) * ARC_LEN;
    this._setAttr(el, 'stroke-dasharray', `${v.toFixed(1)} 1000`); this._css(el, 'opacity', v > 1 ? '1' : '0');
  }

  _updateAlerts(s) {
    const r = this._r; let msg = '', more = '', warn = false, btn = false, fix = false;
    const otp = this._n('otp');
    if (!s.online) {
      msg = this._t(s.espOnline ? 'alert_modbus_s' : 'alert_offline_s');
      more = this._t(s.espOnline ? 'alert_modbus_d' : 'alert_offline_d');
    }
    else if (s.fault) { msg = this._t('alert_fault', { x: this._stateText(s.prot) }); more = this._t('alert_fault_d', { x: this._stateText(s.prot) }); btn = this._ok('clear_protection'); }
    else if (this._raw('input_ov') === 'on') {
      const vin = this._n('vin'), mx = this._n('input_max');
      msg = this._t('alert_inov_s');
      more = this._t('alert_inov_d', { x: Number.isFinite(vin) ? vin.toFixed(1) : '—', y: Number.isFinite(mx) ? mx.toFixed(1) : '—' });
      btn = this._ok('clear_protection');
    }
    else if (this._raw('input_lost') === 'on') {
      const auto = this._ok('auto_restart') && this._raw('auto_restart') === 'on';
      msg = this._t('alert_inlost_s');
      more = this._t('alert_inlost_d', { x: this._t(auto ? 'alert_inlost_auto' : 'alert_inlost_manual', { x: this._autoDelay() }) });
    }
    else if (this._protWarn()) {
      msg = this._t('pw_s'); more = this._t('pw_d', { x: this._protWarn() }); warn = true; fix = true;
    }
    else if (Number.isFinite(s.temp) && Number.isFinite(otp) && s.temp >= otp - 10) {
      msg = this._t('alert_hot_s', { x: s.temp.toFixed(0) }); more = this._t('alert_hot_d', { x: s.temp.toFixed(0) }); warn = true;
    }
    if (!msg && this._alertOpen) this._setAlertOpen(false);
    r.alert.classList.toggle('show', !!msg); r.alert.classList.toggle('warn', warn);
    /* the status line takes the place of the profile caption under the PSU picture */
    r.psuProfCaption?.classList.toggle('hidden', !!msg);
    this._txt(r.alertTxt, msg); this._txt(r.alertMore, more); this._css(r.alertBtn, 'display', btn ? '' : 'none');
    this._css(r.alertFix, 'display', fix ? '' : 'none');
  }
  /* text of the firmware protection check, '' when everything is fine or unknown */
  _protWarn() {
    if (!this._ok('prot_warn')) return '';
    const v = String(this._raw('prot_warn') || '').trim();
    return !v || v === 'Норма' || v === 'Normal' ? '' : v;
  }
  /* program M1–M9 data published by the firmware: "v=..;i=..;..." */
  _slotData(id) {
    const st = this._hass?.states?.[id]; if (!st || BAD_STATES.includes(String(st.state).toLowerCase())) return null;
    const o = {}; String(st.state).split(';').forEach(x => { const [k, v] = x.split('='); if (k && v !== undefined && v !== '' && Number.isFinite(Number(v))) o[k.trim()] = Number(v); });
    return 'v' in o && 'i' in o ? o : null;
  }
  _slotIssues(d) {
    if (!d) return [];
    const out = [];
    if (d.i > 0 && d.ocp < d.i - 0.005) out.push(`OCP ${d.ocp} A < I set ${d.i} A`);
    if (d.v > 0 && d.ovp < d.v - 0.005) out.push(`OVP ${d.ovp} V < V set ${d.v} V`);
    if (d.opp > 0 && d.v * d.i > d.opp + 0.5) out.push(`OPP ${d.opp} W < V×I ${Math.round(d.v * d.i)} W`);
    return out;
  }
  _slotSummary(d) {
    if (!d) return this._t('sl_empty');
    const f = (x, n = 2) => Number.isFinite(x) ? String(+x.toFixed(n)) : '—';
    return `${f(d.v)} V · ${f(d.i)} A · OVP ${f(d.ovp)} · OCP ${f(d.ocp)} · OPP ${f(d.opp, 0)} W`;
  }
  _slotChips(d) {
    if (!d) return `<span class="spc empty">${esc(this._t('sl_empty'))}</span>`;
    const f = (x, n = 2) => Number.isFinite(x) ? String(+x.toFixed(n)) : '—';
    const c = (k, v, u) => `<span class="spc"><em>${k}</em>${v}${u ? ` ${u}` : ''}</span>`;
    return c('V', f(d.v), 'V') + c('I', f(d.i), 'A') + c('OVP', f(d.ovp), 'V') + c('OCP', f(d.ocp), 'A') + c('OPP', f(d.opp, 0), 'W');
  }
  _writeSlotService() {
    const sv = this._hass?.services?.esphome || {};
    const want = `${String(this._cfg.device || 'xy6020l').toLowerCase()}_write_slot`;
    if (sv[want]) return want;
    return Object.keys(sv).find(k => /_write_slot$/.test(k)) || '';
  }
  _openSlotEdit(id) {
    const m = /program m(\d)/i.exec(String(this._hass?.states?.[id]?.attributes?.friendly_name || id)) || /_m(\d)$/.exec(id);
    const slot = m ? Number(m[1]) : 0; if (!(slot >= 1 && slot <= 9)) return;
    const t = (k, p) => this._t(k, p), d = this._slotData(id) || {};
    const F = [['v', 'sl_v', 'V', 0.01, 0, 24], ['i', 'sl_i', 'A', 0.01, 0, 20], ['lvp', 'sl_lvp', 'V', 0.01, 0, 70], ['ovp', 'sl_ovp', 'V', 0.01, 0, 62],
      ['ocp', 'sl_ocp', 'A', 0.01, 0, 21], ['opp', 'sl_opp', 'W', 1, 0, 480], ['ohp_h', 'sl_ohp_h', t('bat_h'), 1, 0, 99], ['ohp_m', 'sl_ohp_m', t('bat_min'), 1, 0, 59],
      ['oah', 'sl_oah', 'Ah', 0.001, 0, 9999], ['owh', 'sl_owh', 'Wh', 0.01, 0, 4200000], ['otp', 'sl_otp', '°C', 1, 0, 110]];
    this._sl = { slot, id, F };
    const x = `M${slot}`;
    this._r.modal.innerHTML = `<div class="mcard" role="document">
      <div class="mhead"><h3>${esc(t('sl_title', { x }))}</h3><button class="x" data-action="modal-close" aria-label="${esc(t('cancel'))}">✕</button></div>
      <p class="phint">${esc(t('sl_hint'))}</p>
      <div class="fields sl-fields">${F.map(([k, l, u, st, mn, mx]) => `<label>${esc(t(l))}<span class="sl-in"><input type="number" data-sl="${k}" min="${mn}" max="${mx}" step="${st}" inputmode="decimal" value="${Number.isFinite(d[k]) ? d[k] : ''}"><small>${esc(u)}</small></span></label>`).join('')}</div>
      <p class="phint sl-bad" data-r="slBad"></p>
      <div class="mfoot" style="justify-content:flex-end; gap:10px;"><button data-action="modal-close">${esc(t('cancel'))}</button>
        <button class="primary" data-action="sl-save">${esc(t('sl_save', { x }))}</button></div></div>`;
    this._showModal();
    this._slCheck();
  }
  _slRead() {
    const o = {}; this._r.modal?.querySelectorAll('[data-sl]').forEach(el => { o[el.dataset.sl] = Number(el.value); });
    return o;
  }
  _slCheck() {
    const el = this._r.modal?.querySelector('[data-r="slBad"]'); if (!el || !this._sl) return;
    const bad = this._slotIssues(this._slRead());
    el.textContent = bad.length ? this._t('sl_bad', { x: bad.join('; ') }) : '';
  }
  async _slSave() {
    const sl = this._sl; if (!sl || sl.busy) return;
    const t = (k, p) => this._t(k, p), x = `M${sl.slot}`;
    const svc = this._writeSlotService(); if (!svc) return this._toast(t('sl_no_action'));
    const d = this._slRead(), data = { slot: sl.slot };
    for (const [k, , , , mn, mx] of sl.F) {
      const n = d[k];
      if (!Number.isFinite(n)) return this._toast(t('sl_fail', { x }));
      const key = { v: 'v_set', i: 'i_set' }[k] || k;
      data[key] = ['ohp_h', 'ohp_m', 'otp'].includes(k) ? Math.round(clamp(n, mn, mx)) : clamp(n, mn, mx);
    }
    sl.busy = true;
    try {
      await this._call('esphome', svc, data);
      this._log(t('sl_done', { x })); this._toast(t('sl_done', { x }));
      this._closeModal(); this._sl = null;
    } catch (e) { sl.busy = false; this._toast(t('sl_fail', { x })); }
  }
  _setAlertOpen(open) {
    this._alertOpen = !!open;
    this._r.alert?.classList.toggle('open', this._alertOpen);
    this._r.alertHead?.setAttribute('aria-expanded', String(this._alertOpen));
  }


  _updateProtections(s) {
    const r = this._r, f1 = (n, d = 1) => Number.isFinite(n) ? n.toFixed(d) : '—';
    this._prop(r.protResetBtn, 'hidden', !(s.espOnline && s.fault && this._btnOk('clear_protection')) || !!this._ro);
    if (!s.espOnline) {
      for (const el of [r.pvOvp, r.pvOcp, r.pvOpp, r.pvOtp, r.pvLvp, r.pvOhp]) { if (el) this._txt(el, '—'); }
      for (const el of [r.pcOvp, r.pcOcp, r.pcOpp, r.pcOtp, r.pcLvp, r.pcOhp]) { if (el) this._txt(el, ''); }
      if (r.protCardStatus) { this._cls(r.protCardStatus, 'prot-card-status off'); this._txt(r.protCardStatus, '—'); }
      return;
    }
    const ovp = this._n('ovp'), ocp = this._n('ocp'), opp = this._n('opp'), otp = this._n('otp'), lvp = this._n('lvp');
    const prot = (s.prot || '').toUpperCase();

    if (r.pvOvp) this._txt(r.pvOvp, Number.isFinite(ovp) ? `${f1(ovp, 1)} V` : '—');
    if (r.pvOcp) this._txt(r.pvOcp, Number.isFinite(ocp) ? `${f1(ocp, 2)} A` : '—');
    if (r.pvOpp) this._txt(r.pvOpp, Number.isFinite(opp) ? (opp > 0 ? `${f1(opp, 0)} W` : this._t('off_label')) : '—');
    if (r.pvOtp) this._txt(r.pvOtp, Number.isFinite(otp) ? `${f1(otp, 0)} °C` : '—');
    if (r.pvLvp) this._txt(r.pvLvp, Number.isFinite(lvp) ? (lvp > 0 ? `${f1(lvp, 1)} V` : this._t('off_label')) : '—');

    const cur = (el, n, d, u) => { if (el) this._txt(el, Number.isFinite(n) ? `(${n.toFixed(d)} ${u})` : ''); };
    cur(r.pcOvp, s.v, 2, 'V'); cur(r.pcOcp, s.i, 2, 'A'); cur(r.pcOpp, s.p, 1, 'W');
    cur(r.pcOtp, this._n('temperature'), 0, '°C'); cur(r.pcLvp, this._n('vin'), 1, 'V');
    if (r.pbOvp) r.pbOvp.classList.toggle('trip', s.fault && prot.includes('OVP'));
    if (r.pbOcp) r.pbOcp.classList.toggle('trip', s.fault && prot.includes('OCP'));
    if (r.pbOpp) r.pbOpp.classList.toggle('trip', s.fault && prot.includes('OPP'));
    if (r.pbOtp) r.pbOtp.classList.toggle('trip', s.fault && prot.includes('OTP'));
    if (r.pbLvp) r.pbLvp.classList.toggle('trip', s.fault && prot.includes('LVP'));

    if (r.protCardStatus) {
      r.protCardStatus.classList.toggle('bad', s.fault);
      r.protCardStatus.classList.toggle('off', !s.online);
      if (!s.online) {
        this._txt(r.protCardStatus, '—');
      } else if (s.fault) {
        this._txt(r.protCardStatus, s.prot ? this._stateText(s.prot) : 'FAULT');
      } else {
        this._txt(r.protCardStatus, this._t('prot_ok'));
      }
    }

    if (r.pstat) {
      r.pstat.classList.toggle("bad", s.fault || !s.protKnown);
      this._html(r.pstat, s.fault ? `${esc(this._stateText(s.prot))}${this._ok("clear_protection") ? `<br><button data-action="clear">${esc(this._t("reset_prot"))}</button>` : ""}`
        : esc(this._t(s.protKnown ? "prot_ok" : "prot_unknown")));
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
    let dLine = "M 0 28 C 25 12, 50 34, 75 14 S 100 24, 120 16";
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
    this._setAttr(r.spLine, "d", dLine);
    this._setAttr(r.spArea, "d", `${dLine} L ${W} ${H} L 0 ${H} Z`);
  }
  _drawChart(force) {
    if (!this._built || this._tab !== 'chart' || !this._r.chart) return;
    const now = Date.now();
    if (!force && now - this._lastChart < 4000) return;
    this._lastChart = now;
    const W = 960, H = 200, L = 46, R = 18, T = 12, B = 26, pw = W - L - R, ph = H - T - B;
    const pts = this._series();
    const t0 = now - this._minutes * 60000;
    const peak = pts.length ? Math.max(...pts.map(x => Math.max(x.v, x.i, x.p))) : 0;
    const top = niceCeil(Math.max(peak, 1)), step = top / 4;
    const X = ms => L + ((ms - t0) / (this._minutes * 60000)) * pw, Y = v => T + ph - (clamp(v, 0, top) / top) * ph;
    let g = `<rect x="0" y="0" width="${W}" height="${H}" rx="16" fill="rgba(242,246,252,.7)" stroke="rgba(200,215,240,.6)"/>`;
    for (let n = 0; n <= 4; n++) {
      const v = step * n;
      g += `<line x1="${L}" x2="${W - R}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}" stroke="#cbd7ea" stroke-dasharray="3 4"/>` +
        `<text x="${L - 8}" y="${(Y(v) + 4).toFixed(1)}" text-anchor="end" fill="#64748b" font-size="11.5" font-weight="600">${fmtTick(v)}</text>`;
    }
    for (let n = 0; n <= 4; n++) {
      const ms = t0 + (n / 4) * this._minutes * 60000;
      g += `<text x="${X(ms).toFixed(1)}" y="${H - 7}" text-anchor="${n === 0 ? 'start' : n === 4 ? 'end' : 'middle'}" fill="#64748b" font-size="11.5" font-weight="600">${hhmm(ms)}</text>`;
    }
    if (pts.length < 2) {
      g += `<text x="${W / 2}" y="${H / 2}" text-anchor="middle" fill="#64748b" font-size="14" font-weight="700">${esc(this._t('ch_nodata'))}</text>`;
    } else {
      for (const [k, c] of [['v', '#0084ff'], ['i', '#00c853'], ['p', '#ff9800']]) {
        const d = pts.map((x, n) => `${n ? 'L' : 'M'}${X(x.t).toFixed(1)} ${Y(x[k]).toFixed(1)}`).join(' ');
        g += `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>`;
      }
    }
    this._setAttr(this._r.chart, 'viewBox', `0 0 ${W} ${H}`);
    this._html(this._r.chart, g);
  }

  /* ---- charts page: all parameters on one chart ---- */
  _chartSeries() { return CHART_SERIES.filter(([k]) => this._st(k) !== undefined); }
  _sampleSeries(now) {
    const cut = now - (CHART_WINS[CHART_WINS.length - 1] + 5) * 60000;
    for (const [k] of CHART_SERIES) {
      const x = this._n(k);
      const arr = this._cData[k] || (this._cData[k] = []);
      const last = arr[arr.length - 1];
      if (!Number.isFinite(x)) {
        /* offline or unavailable: a break in the line, never a flat bridge over the gap */
        if (last && Number.isFinite(last.x)) arr.push({ t: now, x: NaN });
        continue;
      }
      if (!last || last.x !== x || now - last.t > 30000) arr.push({ t: now, x });
      while (arr.length && arr[0].t < cut) arr.shift();
      if (arr.length > 20000) arr.splice(0, arr.length - 20000);
    }
  }
  _toggleSeries(k, on) {
    this._cSel = on ? [...new Set([...this._cSel, k])] : this._cSel.filter(x => x !== k);
    this._save('csel', this._cSel); this._loadChartHistory(); this._drawBig(true);
  }
  _setWin(w) {
    if (!CHART_WINS.includes(w)) return;
    this._cWin = w; this._cView = null; this._save('cwin', w);
    this.shadowRoot.querySelectorAll('[data-action="cwin"]').forEach(b => b.classList.toggle('act', Number(b.dataset.win) === w));
    this._loadChartHistory(); this._drawBig(true);
  }
  /* visible time range: the whole window, or a zoomed part of it; a zoomed range touching "now" keeps following live data */
  _chartRange(now) {
    const v = this._cView;
    if (!v) return { t0: now - this._cWin * 60000, t1: now, live: true };
    if (v.live) { const span = v.t1 - v.t0; return { t0: now - span, t1: now, live: true }; }
    return { t0: v.t0, t1: v.t1, live: false };
  }
  _setView(a, b) {
    const now = Date.now(), minT = now - this._cWin * 60000, full = now - minT;
    let span = clamp(b - a, 60000, full);
    if (span >= full - 1000) { this._cView = null; return; }
    a = clamp(a, minT, now - span);
    this._cView = { t0: a, t1: a + span, live: a + span >= now - 1500 };
  }
  _zoomChart(f, at = 0.5, base) {
    const r = base || this._chartRange(Date.now()), span = r.t1 - r.t0, c = r.t0 + span * at, ns = span * f;
    this._setView(c - ns * at, c - ns * at + ns);
    this._drawBig(true);
  }
  _renderSeriesPicker() {
    const el = this._r.cSel; if (!el) return;
    const list = this._chartSeries(), sig = list.map(x => x[0]).join(',') + '|' + this._cSel.join(',');
    if (sig === this._cSelSig) return;
    this._cSelSig = sig;
    el.innerHTML = list.map(([k, lb, c]) => `<label class="cs"><input type="checkbox" data-cser="${k}" ${this._cSel.includes(k) ? 'checked' : ''}>` +
      `<i style="background:${c}"></i><span>${esc(this._t(lb))}</span><b data-cval="${k}">—</b></label>`).join('');
  }
  async _loadChartHistory() {
    if (!this._hass?.callApi) return;
    const keys = this._cSel.filter(k => this._st(k) !== undefined);
    const sig = `${keys.join(',')}|${this._cWin}`;
    if (!keys.length || this._cLoading || sig === this._cLoaded) return;
    this._cLoading = true; this._txt(this._r.cNote, this._t('ch_loading'));
    const end = Date.now(), start = end - this._cWin * 60000;
    const ids = keys.map(k => this._ent(k));
    try {
      const res = await this._hass.callApi('GET', `history/period/${new Date(start).toISOString()}?filter_entity_id=${ids.join(',')}&end_time=${encodeURIComponent(new Date(end).toISOString())}&minimal_response&no_attributes`);
      (res || []).forEach(arr => {
        if (!arr?.length) return;
        const k = keys[ids.indexOf(arr[0].entity_id)]; if (!k) return;
        /* unavailable/unknown states stay in as NaN, so outages show as gaps */
        const hist = arr.map(x => ({ t: Date.parse(x.last_changed || x.last_updated), x: x.state === '' || x.state === null ? NaN : Number(x.state) })).filter(x => Number.isFinite(x.t));
        const live = (this._cData[k] || []).filter(x => x.t > (hist.length ? hist[hist.length - 1].t : 0));
        this._cData[k] = hist.concat(live);
      });
      this._cLoaded = sig;
    } catch (_) { /* history is optional; live values keep the chart going */ }
    this._cLoading = false; this._txt(this._r.cNote, this._t('ch_hint'));
    this._drawBig(true);
  }
  /* value of a step series at a moment (NaN inside a gap) */
  _cAt(arr, ms) {
    let lo = 0, hi = arr.length - 1, v = NaN;
    while (lo <= hi) { const m = (lo + hi) >> 1; if (arr[m].t <= ms) { v = arr[m].x; lo = m + 1; } else hi = m - 1; }
    return v;
  }
  /* time-axis ticks on round local times for the visible span */
  _cTicks(t0, t1) {
    const M = 60000, H = 60 * M, steps = [M, 2 * M, 5 * M, 10 * M, 15 * M, 30 * M, H, 2 * H, 3 * H, 6 * H, 12 * H, 24 * H];
    const step = steps.find(s => (t1 - t0) / s <= 7) || 24 * H;
    const mid = new Date(t0); mid.setHours(0, 0, 0, 0);
    const out = [];
    for (let t = mid.getTime() + Math.ceil((t0 - mid.getTime()) / step) * step; t <= t1; t += step) {
      const d = new Date(t);
      out.push({ t, lbl: d.getHours() === 0 && d.getMinutes() === 0 ? ddmm(t) : hhmm(t) });
    }
    return out;
  }
  _drawBig(force) {
    const svg = this._r.bigChart; if (!svg || this._page !== 'charts') return;
    const now = Date.now(), rng = this._chartRange(now);
    /* a zoomed range in the past does not change by itself: redraw only on interaction or new history */
    if (!force && (!rng.live || now - this._lastCDraw < 2000)) return;
    this._lastCDraw = now;
    this._renderSeriesPicker();
    const t = k => this._t(k);
    const W = 960, H = 340, L = 58, R = 58, T = 14, B = 30, pw = W - L - R, ph = H - T - B;
    const { t0, t1 } = rng, span = Math.max(t1 - t0, 1), X = ms => L + ((ms - t0) / span) * pw;
    const sel = this._chartSeries().filter(([k]) => this._cSel.includes(k));
    let g = `<rect x="0" y="0" width="${W}" height="${H}" rx="14" fill="rgba(242,246,252,.75)" stroke="rgba(200,215,240,.6)"/>`;
    for (let n = 0; n <= 4; n++) {
      const y = T + ph - (n / 4) * ph;
      g += `<line x1="${L}" x2="${W - R}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#cbd7ea" stroke-dasharray="3 4"/>`;
    }
    for (const tk of this._cTicks(t0, t1)) {
      const x = X(tk.t); if (x < L + 14 || x > W - R - 14) continue;
      g += `<line x1="${x.toFixed(1)}" x2="${x.toFixed(1)}" y1="${T}" y2="${T + ph}" stroke="#dbe4f2" stroke-width="1"/>` +
        `<text x="${x.toFixed(1)}" y="${H - 9}" text-anchor="middle" fill="${tk.lbl.includes('.') ? '#0f172a' : '#64748b'}" font-size="12" font-weight="${tk.lbl.includes('.') ? 800 : 600}">${tk.lbl}</text>`;
    }
    const hoverT = this._cHover === null || this._cDrag?.pan ? null : t0 + this._cHover * span;
    const tipRows = [], stats = [];
    let drawn = 0, gaps = '';
    sel.forEach(([k, lb, c, dec], idx) => {
      const all = this._cData[k] || [];
      const prev = all.filter(p => p.t < t0).pop();
      const pts = (prev ? [{ t: t0, x: prev.x }] : []).concat(all.filter(p => p.t >= t0 && p.t <= t1));
      const fin = pts.filter(p => Number.isFinite(p.x));
      const unit = this._attr(k, 'unit_of_measurement') || '';
      if (!fin.length) return;
      let lo = Infinity, hi = -Infinity;
      for (const p of fin) { if (p.x < lo) lo = p.x; if (p.x > hi) hi = p.x; }
      /* scale to the visible data; keep zero in view when the data is close to it */
      const pad = Math.max((hi - lo) * 0.08, Math.abs(hi) * 0.01, 0.01);
      let a = lo - pad, b = hi + pad;
      if (lo >= 0 && a < 0) a = 0;
      if (lo >= 0 && lo < hi * 0.25) a = 0;
      const stepY = niceCeil((b - a) / 4); a = Math.floor(a / stepY) * stepY; b = a + stepY * 4;
      if (b < hi) b = a + niceCeil((hi - a) / 4) * 4;
      const Y = v => T + ph - ((v - a) / (b - a)) * ph;
      /* path: steps for sparse data, per-pixel min/max for dense data, a break at every gap */
      let d = '', open = false;
      const dense = pts.length > pw * 2;
      if (dense) {
        const cols = new Map();
        for (const p of pts) {
          const cx = Math.round(X(p.t));
          if (!Number.isFinite(p.x)) { cols.set(cx, null); continue; }
          const cc = cols.get(cx);
          if (cc === undefined || cc === null) cols.set(cx, { mn: p.x, mx: p.x, last: p.x });
          else { cc.mn = Math.min(cc.mn, p.x); cc.mx = Math.max(cc.mx, p.x); cc.last = p.x; }
        }
        for (const [cx, cc] of [...cols.entries()].sort((p, q) => p[0] - q[0])) {
          if (!cc) { open = false; continue; }
          d += `${open ? 'L' : 'M'}${cx} ${Y(cc.mx).toFixed(1)} L${cx} ${Y(cc.mn).toFixed(1)} L${cx} ${Y(cc.last).toFixed(1)} `;
          open = true;
        }
      } else {
        for (let n = 0; n < pts.length; n++) {
          const p = pts[n], x = X(p.t).toFixed(1);
          if (!Number.isFinite(p.x)) { open = false; continue; }
          d += open ? `H${x} V${Y(p.x).toFixed(1)} ` : `M${x} ${Y(p.x).toFixed(1)} `;
          open = true;
        }
      }
      const lastP = pts[pts.length - 1];
      if (open && lastP && Number.isFinite(lastP.x)) d += `H${X(Math.min(t1, now)).toFixed(1)}`;
      g += `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>`;
      drawn++;
      /* outages of the first selected parameter shaded on the chart */
      if (idx === 0) {
        for (let n = 0; n < pts.length; n++) {
          if (Number.isFinite(pts[n].x) || (n > 0 && !Number.isFinite(pts[n - 1].x))) continue;
          const nx = pts.slice(n + 1).find(p => Number.isFinite(p.x));
          const xa = X(pts[n].t), xb = X(nx ? nx.t : Math.min(t1, now));
          if (xb - xa < 1) continue;
          gaps += `<rect x="${xa.toFixed(1)}" y="${T}" width="${(xb - xa).toFixed(1)}" height="${ph}" fill="rgba(148,163,184,.16)"/>`;
          if (xb - xa > 70) gaps += `<text x="${((xa + xb) / 2).toFixed(1)}" y="${T + 16}" text-anchor="middle" fill="#64748b" font-size="11" font-weight="700">${esc(t('ch_gap'))}</text>`;
        }
      }
      if (idx < 2) {
        for (let n = 0; n <= 4; n++) {
          const v = a + (n / 4) * (b - a), y = T + ph - (n / 4) * ph;
          g += `<text x="${idx === 0 ? L - 8 : W - R + 8}" y="${(y + 4).toFixed(1)}" text-anchor="${idx === 0 ? 'end' : 'start'}" fill="${c}" font-size="11.5" font-weight="700">${fmtTick(v)}</text>`;
        }
      }
      /* min / time-weighted average / max for the visible range */
      let area = 0, dur = 0;
      for (let n = 0; n < pts.length; n++) {
        if (!Number.isFinite(pts[n].x)) continue;
        const te = n + 1 < pts.length ? pts[n + 1].t : Math.min(t1, now);
        const dt = Math.max(te - Math.max(pts[n].t, t0), 0); area += pts[n].x * dt; dur += dt;
      }
      const avg = dur > 0 ? area / dur : fin[fin.length - 1].x;
      stats.push(`<div class="cst"><i style="background:${c}"></i><span>${esc(t(lb))}</span><b>${esc(t('st_min'))} ${lo.toFixed(dec)} · ${esc(t('st_avg'))} ${avg.toFixed(dec)} · ${esc(t('st_max'))} ${hi.toFixed(dec)}${unit ? ` ${esc(unit)}` : ''}</b></div>`);
      if (hoverT !== null) {
        const v = this._cAt(all, hoverT);
        tipRows.push(`<div class="tr"><i style="background:${c}"></i><span>${esc(t(lb))}</span><b>${Number.isFinite(v) ? `${v.toFixed(dec)}${unit ? ` ${esc(unit)}` : ''}` : '—'}</b></div>`);
        if (Number.isFinite(v)) g += `<circle cx="${X(hoverT).toFixed(1)}" cy="${Y(clamp(v, a, b)).toFixed(1)}" r="4.5" fill="#fff" stroke="${c}" stroke-width="2.4"/>`;
      }
    });
    g = gaps ? g.replace(/(<rect[^>]*\/>)/, `$1${gaps}`) : g;
    /* values next to the parameter names: at the hovered moment, otherwise the live value */
    for (const [k, , , dec] of this._chartSeries()) {
      const valEl = this._r.cSel?.querySelector(`[data-cval="${k}"]`); if (!valEl) continue;
      const v = hoverT !== null && this._cSel.includes(k) ? this._cAt(this._cData[k] || [], hoverT) : this._n(k);
      const unit = this._attr(k, 'unit_of_measurement') || '';
      this._txt(valEl, Number.isFinite(v) ? `${v.toFixed(dec)} ${unit}` : '—');
    }
    const dr = this._cDrag;
    if (dr && !dr.pan && !dr.pinch && Math.abs(dr.f1 - dr.f0) > 0.003) {
      const xa = L + Math.min(dr.f0, dr.f1) * pw, xb = L + Math.max(dr.f0, dr.f1) * pw;
      g += `<rect x="${xa.toFixed(1)}" y="${T}" width="${(xb - xa).toFixed(1)}" height="${ph}" fill="rgba(10,124,255,.12)" stroke="#0a7cff" stroke-dasharray="4 3"/>`;
    }
    if (hoverT !== null) {
      const x = X(hoverT).toFixed(1);
      g = g.replace(/(<circle)/, `<line x1="${x}" x2="${x}" y1="${T}" y2="${T + ph}" stroke="#334155" stroke-width="1" stroke-dasharray="4 3"/>$1`);
      if (!g.includes('stroke="#334155"')) g += `<line x1="${x}" x2="${x}" y1="${T}" y2="${T + ph}" stroke="#334155" stroke-width="1" stroke-dasharray="4 3"/>`;
    }
    if (!sel.length || !drawn) {
      g += `<text x="${W / 2}" y="${H / 2}" text-anchor="middle" fill="#64748b" font-size="15" font-weight="700">${esc(t(sel.length ? (this._cLoading ? 'ch_loading' : 'ch_nodata') : 'ch_none'))}</text>`;
    }
    svg.innerHTML = g;
    /* floating readout */
    const tip = this._r.cTip;
    if (tip) {
      if (hoverT !== null && tipRows.length) {
        const day = new Date(t0).toDateString() !== new Date(t1).toDateString();
        const head = `${day ? `${ddmm(hoverT)} ` : ''}${hhmm(hoverT, span <= 3 * 3600000)}`;
        tip.innerHTML = `<div class="th">${head}</div>${tipRows.join('')}`;
        const px = (L + this._cHover * pw) / W;
        tip.style.left = px > 0.6 ? '' : `calc(${(px * 100).toFixed(2)}% + 14px)`;
        tip.style.right = px > 0.6 ? `calc(${((1 - px) * 100).toFixed(2)}% + 14px)` : '';
        tip.classList.add('show');
      } else tip.classList.remove('show');
    }
    if (this._r.cStats) this._html(this._r.cStats, stats.join(''));
    if (this._r.cRange) {
      const day = new Date(t0).toDateString() !== new Date(t1).toDateString() || new Date(t1).toDateString() !== new Date(now).toDateString();
      const f = ms => `${day ? `${ddmm(ms)} ` : ''}${hhmm(ms)}`;
      const mins = Math.round(span / 60000), dur = mins >= 1440 ? `${Math.floor(mins / 1440)} ${t('days_s')} ${Math.floor((mins % 1440) / 60)} ${t('hours')}` : mins >= 60 ? `${Math.floor(mins / 60)} ${t('hours')} ${mins % 60} ${t('min')}` : `${mins} ${t('min')}`;
      this._html(this._r.cRange, `${f(t0)} — ${rng.live ? `<span class="live">${esc(t('ch_live'))}</span>` : f(t1)} · ${esc(dur)}`);
    }
    if (this._r.cReset) this._r.cReset.classList.toggle('act', !!this._cView);
  }

  /* ---- settings page: every ESPHome entity of the device ---- */
  /* ---- battery (ha-bms-ble-card / BMS_BLE-HA) ---- */
  _batKey() { return `${BAT_STORE_PREFIX}${this._cfg?.name || 'XY6020L'}`; }
  /* Loads the Battery tab choice from Home Assistant user data once per configuration */
  _ensureBatUser() {
    if (this._batUserLoaded || !this._cfg || !this._hass?.callWS) return;
    this._batUserLoaded = true;
    const key = this._batKey(), hass = this._hass;
    batLoadUser(hass, key).then(v => {
      if (key !== this._batKey()) return;
      if (v) { this._batUser = v; this._save('battery', v); }
      else if (this._batUser && this._batUser.device_id) batSaveUser(hass, key, this._batUser).catch(() => {});
      this._batEntsCache = null; this._watch = null; this._batSig = '';
      this._update();
      if (this._page === 'battery') this._renderBattery();
    });
  }
  /* The card configuration (visual editor / YAML) wins over the Battery tab choice */
  _batCfg() {
    const c = this._cfg?.battery;
    const u = this._batUser || {};
    /* the "show on the PSU picture" switch of the Battery tab works for either source */
    if (c && typeof c === 'object' && c.device_id) {
      return { device_id: String(c.device_id), show: c.show !== false && u.show !== false, entities: c.entities || {}, source: 'config' };
    }
    return { device_id: u.device_id ? String(u.device_id) : '', show: u.show !== false, entities: c && typeof c === 'object' ? (c.entities || {}) : {}, source: 'user' };
  }
  _batEnts() {
    const cfg = this._batCfg(), hass = this._hass;
    if (!cfg.device_id || !hass) return {};
    const c = this._batEntsCache;
    /* rebuilt when the registry changes; an incomplete match is retried every ENT_RETRY_MS */
    if (c && c.dev === cfg.device_id && c.reg === hass.entities && (c.full || Date.now() - c.t < ENT_RETRY_MS)) return c.ents;
    const ents = bmsEntities(hass, cfg.device_id, cfg.entities);
    this._batEntsCache = { dev: cfg.device_id, reg: hass.entities, t: Date.now(), full: !!(ents.soc && ents.voltage && ents.current), ents };
    return ents;
  }
  _batInfo() {
    const cfg = this._batCfg();
    const st = batteryState(this._hass, this._batEnts());
    return { ...st, configured: !!cfg.device_id, show: !!cfg.device_id && cfg.show, name: cfg.device_id ? bmsDeviceName(this._hass, cfg.device_id) : '', cfg };
  }
  _batOverlay() {
    const b = this._batInfo();
    return { show: b.show, soc: b.soc, ah: b.ah, ahTotal: b.ahTotal, v: b.v, i: b.i, charging: b.charging, discharging: b.discharging,
      units: { v: this._t('v'), i: this._t('a'), ah: this._t('ahs') } };
  }
  _setBattery(patch) {
    const cfg = this._batCfg();
    if (cfg.source === 'config' && Object.keys(patch).some(k => k !== 'show')) { this._toast(this._t('bat_from_cfg')); return; }
    const next = { ...(this._batUser || {}), ...patch };
    if (!next.device_id) delete next.device_id;
    this._batUser = next; this._save('battery', next);
    this._batEntsCache = null; this._watch = null; this._batSig = '';
    const msg = patch.device_id ? this._t('bat_saved', { x: bmsDeviceName(this._hass, patch.device_id) })
      : ('device_id' in patch ? this._t('bat_cleared') : '');
    batSaveUser(this._hass, this._batKey(), next).then(() => { if (msg) this._toast(msg); })
      .catch(() => this._toast(this._t('bat_save_err')));
    this._update();
    this._renderBattery();
  }
  _renderBattery() {
    const body = this._r.batBody; if (!body || !this._hass) return;
    const t = (k, p) => this._t(k, p);
    const cfg = this._batCfg(), plugin = bmsPluginInstalled();
    const devices = bmsDevices(this._hass);
    if (cfg.device_id && !devices.some(d => d.id === cfg.device_id)) devices.push({ id: cfg.device_id, name: bmsDeviceName(this._hass, cfg.device_id) });
    const locked = cfg.source === 'config';
    const sig = JSON.stringify([plugin, devices, cfg.device_id, cfg.show, cfg.source, this._lang]);
    if (sig !== this._batSig) {
      this._batSig = sig; this._batCellsN = -1;
      const list = devices.length ? `<div class="bat-list">${devices.map(d => {
        const sel = d.id === cfg.device_id;
        return `<button type="button" class="bat-item${sel ? ' act' : ''}" data-action="bat-pick" data-dev="${esc(d.id)}" aria-pressed="${sel}"${locked ? ' disabled' : ''}>` +
          `<span class="bat-item-ico">${ICON.battery}</span><span class="bat-item-name">${esc(d.name)}</span>` +
          `<span class="bat-item-soc" data-bsoc="${esc(d.id)}">—</span><span class="bat-item-chk">${sel ? ICON.check : ''}</span></button>`;
      }).join('')}</div>` : `<p class="sempty">${esc(t('bat_no_devices'))}</p>`;
      const opts = cfg.device_id ? `
        <div class="srow"><span class="sname">${esc(t('bat_show'))}</span><div class="srow-right"><span class="sctl">` +
        `<button type="button" class="tgl${cfg.show ? ' on' : ''}" data-action="bat-show" aria-pressed="${cfg.show}" aria-label="${esc(t('bat_show'))}"><i></i></button></span></div></div>` +
        (locked ? '' : `<div class="srow"><span class="sname">${esc(t('bat_remove_lbl'))}</span><div class="srow-right"><span class="sctl"><button type="button" class="sbtn" data-action="bat-clear">${esc(t('bat_remove'))}</button></span></div></div>`) : '';
      const tile = (k, ico, lbl) => `<div class="bh-tile bh-${k}"><div class="bh-th"><span class="bh-ico">${ico}</span><span class="bh-lbl">${esc(t(lbl))}</span></div>` +
        `<div class="bh-tv"><span data-bv="${k}">—</span><small data-bvu="${k}"></small></div></div>`;
      const hero = cfg.device_id ? `
      <div class="glass bh-card" data-r="batHero">
        <div class="prot-card-head bh-head">
          <div class="prot-card-title-row bh-title"><span class="prot-card-icon">${ICON.battery}</span><span class="prot-card-title">${esc(t('nav_battery_s'))}</span><span class="bh-sub" data-bv="sub">—</span></div>
          <span class="bh-mode" data-bv-mode><span class="bh-mode-ico" data-bv-mode-ico></span><span data-bv="mode">—</span></span>
          <button type="button" class="prot-card-status off bh-pill" data-action="bat-sel" data-bv-pill><i></i><span data-bv="health">—</span></button>
        </div>
        <div class="bh-hero">
          <div class="bh-art">${batteryArtSvg()}</div>
          <div class="gauge g-v bh-gauge">
            <div class="gbox">${gaugeSvg('gbv', '#1b6dff', '#3fa9ff')}
              <div class="gtxt"><span class="gico">${ICON.bolt}</span><span class="gline"><span class="gnum" data-bv="v">—</span><span class="gunit">${esc(t('v'))}</span></span></div>
            </div>
            <div class="gset" data-bv="vrange">—</div>
          </div>
        </div>
        <div class="bh-tiles">
          ${tile('p', BAT_ICON.bolt, 'bat_p')}${tile('i', BAT_ICON.amp, 'bat_i')}${tile('run', BAT_ICON.clock, 'bat_run')}
          ${tile('kwh', BAT_ICON.energy, 'bat_stored')}${tile('temp', BAT_ICON.thermo, 'bat_temp')}${tile('cycles', BAT_ICON.cycle, 'bat_cycles')}
        </div>
        <div class="bh-cells">
          <div class="prot-card-head bh-cells-h"><div class="prot-card-title-row"><span class="prot-card-icon">${BAT_ICON.bars}</span><span class="prot-card-title">${esc(t('bat_cells'))}</span></div><b data-bv="delta">—</b></div>
          <div class="bh-chips" data-bv-chips><span class="bh-chip none">—</span></div>
          <div class="bh-bal"><i data-bv-bal></i></div>
        </div>
      </div>` : '';
      body.innerHTML = hero + `<div class="glass sgrp bat-sel" data-r="batSel"><h3>${esc(t(cfg.device_id ? 'bat_choose' : 'bat_title'))}</h3>` +
        (plugin ? '' : `<div class="bat-note warn"><span>${esc(t('bat_no_plugin'))}</span><a class="bat-link" href="${BMS_REPO_URL}" target="_blank" rel="noopener noreferrer">${ICON.battery}${esc(t('bat_install'))}</a></div>`) +
        (locked ? `<p class="bat-note">${esc(t('bat_from_cfg'))}</p>` : '') +
        list + opts + `<p class="bat-hint">${esc(t('bat_hint'))}</p></div>`;
    }
    /* live values */
    body.querySelectorAll('[data-bsoc]').forEach(el => {
      const soc = bmsNum(this._hass, bmsEntities(this._hass, el.dataset.bsoc).soc);
      this._txt(el, Number.isFinite(soc) ? `${Math.round(soc)}%` : '—');
    });
    if (!cfg.device_id) return;
    const b = this._batInfo(), ok = b.available;
    const chem = batteryChem(b, this._cfg?.battery?.chemistry);
    const n = (x, d) => ok && Number.isFinite(x) ? x.toFixed(d) : '—';
    const has = x => ok && Number.isFinite(x);
    /* voltage arc scale: up to 15 V for a 12 V pack, rounded up for higher-voltage packs */
    const gMax = chem.vmax > 0 ? (chem.vmax <= 15 ? 15 : Math.ceil(chem.vmax)) : 0;
    const run = ok ? batFmtHours(b.runH, t('bat_h'), t('bat_min')) : '—';
    const runM = /^(\S+)\s+(.+)$/.exec(run);
    const vals = {
      sub: [chem.name, b.name].filter(Boolean).join(' · '),
      health: !ok ? t('bat_unavail') : b.problem ? t('bat_problem') : t('bat_ok'),
      mode: !ok ? '—' : b.charging ? t('bat_charging') : b.discharging ? t('bat_discharging') : t('bat_idle'),
      v: n(b.v, 2), vrange: gMax > chem.vmin ? `${chem.vmin.toFixed(1)}–${gMax.toFixed(1)} ${t('v')}` : '—',
      p: n(Number.isFinite(b.p) ? Math.abs(b.p) : NaN, 0),
      i: n(Number.isFinite(b.i) ? Math.abs(b.i) : NaN, 1),
      run: runM ? runM[1] : run,
      kwh: n(b.kwh, 2), temp: n(b.temp, 0),
      cycles: ok && Number.isFinite(b.cycles) ? String(Math.round(b.cycles)) : '—',
      delta: ok && Number.isFinite(b.delta) ? `Δ ${b.delta.toFixed(3)} ${t('v')}` : '—'
    };
    const units = {
      p: has(b.p) ? t('w') : '', i: has(b.i) ? t('a') : '', run: runM ? runM[2] : '',
      kwh: has(b.kwh) ? t('bat_kwh') : '', temp: has(b.temp) ? '°C' : '', cycles: ''
    };
    body.querySelectorAll('[data-bv]').forEach(el => this._txt(el, vals[el.dataset.bv] ?? '—'));
    body.querySelectorAll('[data-bvu]').forEach(el => this._txt(el, units[el.dataset.bvu] ?? ''));
    const hero = body.querySelector('.bh-card');
    if (hero) {
      hero.classList.toggle('off', !ok); hero.classList.toggle('chg', ok && b.charging); hero.classList.toggle('dis', ok && b.discharging);
      hero.classList.toggle('idle', ok && !b.charging && !b.discharging);
      const mode = !ok ? 'na' : b.charging ? 'chg' : b.discharging ? 'dis' : 'idle';
      const modeEl = hero.querySelector('[data-bv-mode]');
      if (modeEl && modeEl.dataset.m !== mode) {
        modeEl.dataset.m = mode; modeEl.className = `bh-mode m-${mode}`;
        const ico = modeEl.querySelector('[data-bv-mode-ico]');
        if (ico) ico.innerHTML = BAT_MODE_ICON[mode] || '';
      }
      const pill = hero.querySelector('[data-bv-pill]');
      if (pill) pill.className = `prot-card-status bh-pill${!ok ? ' off' : b.problem ? ' bad' : ''}`;
      const arc = hero.querySelector('[data-r="gbvArc"]');
      const frac = ok && Number.isFinite(b.v) && gMax > chem.vmin ? clamp((b.v - chem.vmin) / (gMax - chem.vmin), 0, 1)
        : (ok && Number.isFinite(b.soc) ? b.soc / 100 : 0);
      const da = `${(frac * ARC_LEN).toFixed(1)} 1000`;
      if (arc && arc.getAttribute('stroke-dasharray') !== da) arc.setAttribute('stroke-dasharray', da);
      if (arc) arc.style.opacity = frac > 0.005 ? '' : '0';
      const cells = ok ? b.cells : [];
      const chips = hero.querySelector('[data-bv-chips]');
      if (chips) {
        if (cells.length !== this._batCellsN) {
          this._batCellsN = cells.length;
          chips.innerHTML = cells.length ? cells.map((_, n) => `<span class="bh-chip" data-cell="${n}" title="#${n + 1}">—</span>`).join('') : '<span class="bh-chip none">—</span>';
          chips.classList.toggle('many', cells.length > 8);
        }
        if (cells.length) {
          const mx = Math.max(...cells), mn = Math.min(...cells);
          chips.querySelectorAll('[data-cell]').forEach(el => {
            const v = cells[+el.dataset.cell];
            this._txt(el, v.toFixed(3));
            el.classList.toggle('hi', cells.length > 1 && v === mx && mx !== mn);
            el.classList.toggle('lo', cells.length > 1 && v === mn && mx !== mn);
          });
        }
      }
      const bal = hero.querySelector('[data-bv-bal]');
      if (bal) {
        const d = ok && Number.isFinite(b.delta) ? b.delta : NaN;
        const w = Number.isFinite(d) ? `${Math.round(clamp(1 - d / 0.2, 0.04, 1) * 100)}%` : '0%';
        if (bal.style.width !== w) bal.style.width = w;
        bal.className = !Number.isFinite(d) ? '' : d > 0.15 ? 'bad' : d > 0.06 ? 'warn' : '';
      }
      /* nominal voltage and capacity: card config (battery.voltage / battery.capacity), else chemistry x cells and the BMS design capacity */
      const bc = this._cfg?.battery || {}, numOf = x => Number(String(x ?? '').replace(',', '.'));
      const vNom = numOf(bc.voltage) > 0 ? numOf(bc.voltage) : chem.vnom;
      const capAh = numOf(bc.capacity) > 0 ? numOf(bc.capacity) : b.ahTotal;
      const spec = [vNom > 0 ? `${+vNom.toFixed(1)} ${t('v')}` : '', capAh > 0 ? `${+capAh.toFixed(capAh < 10 ? 1 : 0)} ${t('ahs')}` : ''].filter(Boolean).join('  ·  ');
      updateBatteryArt(hero, { ...b, spec }, {
        v: t('v'), a: t('a'), soc: t('bat_soc'), charging: t('bat_charging'), discharging: t('bat_discharging'), idle: t('bat_idle'), na: t('bat_unavail'),
        lv: t('bat_v'), li: t('bat_i'), lt: t('bat_temp')
      });
    }
  }

  _deviceEntities() {
    const states = this._hass?.states || {}, reg = this._hass?.entities;
    const anchor = ['voltage', 'output', 'voltage_set', 'link', 'esp_status'].map(k => this._ent(k)).find(id => id && states[id]);
    const devId = anchor && reg?.[anchor]?.device_id;
    if (devId) return Object.values(reg).filter(e => e.device_id === devId && !e.hidden && states[e.entity_id]).map(e => e.entity_id);
    const dev = String(this._cfg.device || 'xy6020l').toLowerCase();
    return Object.keys(states).filter(id => id.split('.')[1].startsWith(`${dev}_`));
  }
  _entName(id) {
    const fn = String(this._hass.states[id]?.attributes?.friendly_name || id);
    const dev = this._hass.devices?.[this._hass.entities?.[id]?.device_id];
    const prefix = dev ? String(dev.name_by_user || dev.name || '') : (this._cfg.name || 'XY6020L');
    const name = prefix && fn.toLowerCase().startsWith(`${prefix.toLowerCase()} `) ? fn.slice(prefix.length + 1) : fn;
    if (this._lang === 'uk') return name;
    const code = this._code(name);
    return ENTITY_NAMES_EN[code || name.trim().toLowerCase()] || name;
  }
  _stateText(s) {
    const v = String(s ?? '');
    if (this._lang === 'uk') return v;
    const m = /^Код (\d+)$/.exec(v);
    return STATE_TEXT_EN[v] || (m ? `Code ${m[1]}` : v);
  }
  _groupOf(id) {
    const fn = String(this._hass.states[id]?.attributes?.friendly_name || '').toLowerCase();
    const code = this._code(fn);
    if (code && SETTINGS_SKIP.includes(code)) return null;
    for (const [g, codes] of SETTINGS_GROUPS) if (code && codes.includes(code)) return g;
    if (/wi-?fi|esphome|\bip\b|ssid|mac/.test(fn)) return 'grp_esp';
    if (/modbus|uart/.test(fn)) return 'grp_info';
    return 'grp_other';
  }
  _updateSettings() {
    const body = this._r.setBody; if (!body || !this._hass) return;
    const ids = this._deviceEntities();
    const sig = ids.join(',');
    if (sig !== this._setSig) {
      this._setSig = sig;
      const groups = {};
      for (const id of ids) { const g = this._groupOf(id); if (g) (groups[g] = groups[g] || []).push(id); }
      const order = [...SETTINGS_GROUPS.map(x => x[0]), 'grp_other'].filter(g => groups[g]?.length);
      /* rows follow the order of SETTINGS_GROUPS, so a switch stays next to the fields it controls */
      const codeOf = id => this._code(this._hass.states[id]?.attributes?.friendly_name) || '';
      const byCode = {}; ids.forEach(id => { const c = codeOf(id); if (c && !byCode[c]) byCode[c] = id; });
      const rank = (g, id) => { const l = (SETTINGS_GROUPS.find(x => x[0] === g) || [, []])[1], n = l.indexOf(codeOf(id)); return n < 0 ? 100 + this._domRank(id) : n; };
      const head = g => `<h3>${esc(this._t(g))}</h3>`;
      body.innerHTML = order.length ? order.map(g => `<div class="glass sgrp">${head(g)}` +
        groups[g].sort((a, b) => rank(g, a) - rank(g, b)).map(id => this._setRow(id, byCode[SETTINGS_DEPS[codeOf(id)]] || '')).join('') + '</div>').join('')
        : `<div class="glass sgrp"><p class="sempty">${esc(this._t('set_empty'))}</p></div>`;
    }
    const active = this.shadowRoot.activeElement;
    body.querySelectorAll('[data-eid]').forEach(el => {
      const st0 = this._hass.states[el.dataset.eid]; if (!st0) return;
      const st = { ...st0, state: this._eff(el.dataset.eid) };
      const bad = BAD_STATES.includes(String(st.state).toLowerCase());
      if (el.matches('input[type="number"]')) {
        if (el === active) return; // Do not overwrite while typing
        if (this._setPend?.[el.dataset.eid]) return;
        if (!bad && el.value !== String(Number(st.state))) el.value = String(Number(st.state));
        el.disabled = bad;
      }
      else if (el.matches('select')) {
        if (el === active) return;
        if (!bad && el.value !== st.state) el.value = st.state;
        el.disabled = bad;
      }
      else if (el.classList.contains('tgl')) {
        el.classList.toggle('on', st.state === 'on');
        el.disabled = bad;
        el.setAttribute('aria-pressed', String(st.state === 'on'));
      }
      else if (el.classList.contains('sctl-select')) {
        const v = el.querySelector('.c-select-val');
        if (v) this._txt(v, bad ? '—' : String(st.state));
        el.disabled = bad;
      }
      else if (el.classList.contains('sbtn') && el.dataset.action === 'slot-edit') {
        el.disabled = !!this._ro || !this._writeSlotService();
      }
      else if (el.classList.contains('sbtn')) {
        el.disabled = String(st.state).toLowerCase() === 'unavailable';
      }
      else if (el.dataset.prog) {
        const d = this._slotData(el.dataset.eid), bad2 = this._slotIssues(d);
        const html = this._slotChips(d);
        if (el.dataset.h !== html) { el.dataset.h = html; el.innerHTML = html; }
        el.classList.toggle('bad', bad2.length > 0);
        this._prop(el, 'title', bad2.join('; '));
      }
      else if (el.classList.contains('sval')) {
        const u = st.attributes?.unit_of_measurement;
        this._txt(el, bad ? '—' : `${this._stateText(st.state)}${u ? ` ${u}` : ''}`);
      }
    });
    body.querySelectorAll('[data-dep]').forEach(row => {
      const dv = this._eff(row.dataset.dep), hide = !!this._hass.states[row.dataset.dep] && (dv === 'off' || dv === 'Вимкнено');
      if (row.hidden !== hide) row.hidden = hide;
    });
  }
  _domRank(id) { return { number: 0, select: 1, switch: 2, button: 3, sensor: 4, binary_sensor: 5 }[id.split('.')[0]] ?? 6; }
  _setRow(id, dep = '') {
    const st = this._hass.states[id], dom = id.split('.')[0], a = st.attributes || {}, name = esc(this._entName(id));
    const fn = String(a.friendly_name || '').toLowerCase();
    const code = this._code(fn) || id.split('.')[1] || '';
    let ctl;
    if (/^program m\d$/.test(code)) {
      const info = `<button class="sinfo-btn" data-action="param-info" data-code="${esc(code)}" data-eid="${id}" aria-label="Info">i</button>`;
      return `<div class="srow sprog-row"><span class="sname">${name}</span><div class="srow-right"><span class="sctl"><button class="sbtn" data-action="slot-edit" data-eid="${id}">${esc(this._t('sl_edit'))}</button></span>${info}</div>` +
        `<div class="sprog" data-eid="${id}" data-prog="1"></div></div>`;
    } else if (dom === 'number' || dom === 'input_number') {
      ctl = `<span class="sstep"><button class="sstep-b" data-action="set-step" data-dir="-1" data-eid="${id}" aria-label="${esc(this._t('set_minus'))}" title="${esc(this._t('set_minus'))}">${ICON.minus}</button>` +
        `<input type="number" data-set="number" data-eid="${id}" min="${a.min ?? ''}" max="${a.max ?? ''}" step="${a.step ?? 'any'}" inputmode="decimal">` +
        `<button class="sstep-b" data-action="set-step" data-dir="1" data-eid="${id}" aria-label="${esc(this._t('set_plus'))}" title="${esc(this._t('set_plus'))}">${ICON.plus}</button></span>` +
        (a.unit_of_measurement ? `<small class="sunit">${esc(a.unit_of_measurement)}</small>` : '');
    } else if (dom === 'select') {
      ctl = `<button type="button" class="c-select-btn sctl-select" data-action="open-setting-drop" data-eid="${id}"><span class="c-select-val">${esc(st.state || '—')}</span><span class="c-select-arrow">${ICON.chevronDown}</span></button>`;
    } else if (dom === 'switch') {
      ctl = `<button class="tgl" data-action="set-toggle" data-eid="${id}" aria-label="${name}"><i></i></button>`;
    } else if (dom === 'button') {
      ctl = `<button class="sbtn" data-action="set-press" data-eid="${id}">${esc(this._t('set_press'))}</button>`;
    } else {
      ctl = `<b class="sval" data-eid="${id}">—</b>`;
    }
    const infoBtn = `<button class="sinfo-btn" data-action="param-info" data-code="${esc(code)}" data-eid="${id}" aria-label="Info">i</button>`;
    return `<div class="srow${dep ? ' sdep' : ''}"${dep ? ` data-dep="${esc(dep)}"` : ''}><span class="sname">${name}</span><div class="srow-right"><span class="sctl">${ctl}</span>${infoBtn}</div></div>`;
  }

  _paramDesc(code, id) {
    const c = String(code || '').toLowerCase().replace(/_/g, ' ').trim();
    const dict = (typeof PARAM_DESCRIPTIONS !== 'undefined' && (PARAM_DESCRIPTIONS[this._lang] || PARAM_DESCRIPTIONS.uk)) || {};
    if (dict[c]) return dict[c];
    /* entities without a "(Code)" suffix: match a known code as a whole word of the id/name */
    const hay = ` ${c} ${String(this._hass?.states?.[id]?.attributes?.friendly_name || '').toLowerCase()} `;
    const keys = Object.keys(dict).sort((x, y) => y.length - x.length);
    for (const k of keys) if (k.length > 2 && new RegExp(`[^a-z0-9]${k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[^a-z0-9]`).test(hay)) return dict[k];
    if (/wi-?fi/.test(hay)) return dict.wifi;
    if (/\bip\b/.test(hay)) return dict.ip;
    const a = this._hass?.states?.[id]?.attributes || {};
    return a.description || null;
  }

  _showParamInfo(code, id) {
    if (!this._r.modal) return;
    const t = k => this._t(k);
    const st = this._hass?.states?.[id];
    const name = this._entName(id);
    const d = this._paramDesc(code, id);
    const u = st?.attributes?.unit_of_measurement;
    const bad = !st || BAD_STATES.includes(String(st.state).toLowerCase());
    const val = bad ? '—' : `${this._stateText(st.state)}${u ? ` ${u}` : ''}`;
    const a = st?.attributes || {};
    const range = (a.min !== undefined && a.max !== undefined) ? `${a.min} … ${a.max}${u ? ` ${u}` : ''}` : '';
    const step = a.step !== undefined ? `${a.step}${u ? ` ${u}` : ''}` : '';
    const sec = (cls, title, txt) => txt ? `<div class="pi-sec ${cls}"><h5>${esc(title)}</h5><p>${esc(txt)}</p></div>` : '';
    const body = !d ? sec('w', t('pi_what'), name)
      : typeof d === 'string' ? `<p class="param-info-desc">${esc(d)}</p>`
      : sec('w', t('pi_what'), d.w) + sec('h', t('pi_how'), d.h) + sec('t', t('pi_tip'), d.t) + sec('x', t('pi_warn'), d.x);

    this._r.modal.innerHTML = `<div class="mcard" role="document">
      <div class="mhead">
        <h3>ℹ️ ${esc(name)}</h3>
        <button class="x" data-action="modal-close" aria-label="${esc(t('cancel'))}">✕</button>
      </div>
      <div class="param-info-body">
        ${code ? `<div class="param-info-code"><span class="badge-code">${esc(String(code).toUpperCase())}</span></div>` : ''}
        ${body}
        <div class="param-info-meta">
          <div class="prow"><span class="plbl">${esc(t('param_current_val'))}:</span><span class="pval">${esc(val)}</span></div>
          ${range ? `<div class="prow"><span class="plbl">${esc(t('param_range'))}:</span><span class="pval">${esc(range)}</span></div>` : ''}
          ${step ? `<div class="prow"><span class="plbl">${esc(t('param_step'))}:</span><span class="pval">${esc(step)}</span></div>` : ''}
          ${id ? `<div class="prow"><span class="plbl">Entity:</span><span class="pval code-font">${esc(id)}</span></div>` : ''}
        </div>
      </div>
      <div class="mfoot" style="justify-content:flex-end;">
        <button class="primary" data-action="modal-close">${esc(t('close'))}</button>
      </div>
    </div>`;
    this._showModal();
  }

  _showUnlockConfirm(target) {
    if (!this._r.modal) return;
    const isV = target === 'v';
    const isA = target === 'a';
    const title = isV ? this._t('confirm_unlock_v_title') : isA ? this._t('confirm_unlock_a_title') : this._t('confirm_unlock_title');
    const msg = isV ? this._t('confirm_unlock_v_msg') : isA ? this._t('confirm_unlock_a_msg') : this._t('confirm_unlock_msg');
    const btn = this._t('confirm_unlock_btn');
    const cancel = this._t('cancel');

    this._r.modal.innerHTML = `<div class="mcard confirm-card" role="dialog" aria-modal="true">
      <div class="mhead">
        <h3>⚠️ ${esc(title)}</h3>
        <button class="x" data-action="modal-close" aria-label="${esc(cancel)}">✕</button>
      </div>
      <div class="confirm-body">
        <p class="confirm-msg">${esc(msg)}</p>
      </div>
      <div class="mfoot" style="justify-content:flex-end; gap:10px;">
        <button data-action="modal-close">${esc(cancel)}</button>
        <button class="primary danger-btn" data-action="confirm-unlock" data-target="${target}">${esc(btn)}</button>
      </div>
    </div>`;
    this._showModal();
  }
  _setChange(el) {
    if (this._ro) { this._setSig = ''; this._updateSettings(); return undefined; }
    const id = el.dataset.eid, name = this._entName(id);
    const done = () => this._toast(this._t('set_saved', { x: name }));
    const fail = () => { this._toast(this._t('toast_err')); this._setSig = ''; this._updateSettings(); };
    if (el.dataset.set === 'number') {
      const v = Number(String(el.value).replace(',', '.')); if (!Number.isFinite(v)) return fail();
      this._call('number', 'set_value', { entity_id: id, value: v }).then(done, fail);
    } else if (el.dataset.set === 'select') {
      this._call('select', 'select_option', { entity_id: id, option: el.value }).then(done, fail);
    }
    return undefined;
  }
  /* +/- next to a numeric setting: changes the field at once, writes to HA after a short pause
     so several quick taps produce a single service call */
  _setStep(id, dir) {
    const st = this._hass?.states?.[id]; if (!st || !dir) return;
    const input = this.shadowRoot.querySelector(`input[data-set="number"][data-eid="${id}"]`); if (!input || input.disabled) return;
    const a = st.attributes || {}, code = this._code(a.friendly_name) || '';
    let step = Number(a.step) > 0 ? Number(a.step) : 1;
    if (code === 'oah') step = Math.max(step, 0.1);
    if (code === 'owh') step = Math.max(step, 1);
    const dec = Math.min(4, (String(step).split('.')[1] || '').length);
    const curRaw = Number(String(input.value).replace(',', '.'));
    const cur = Number.isFinite(curRaw) && input.value !== '' ? curRaw : Number(st.state);
    if (!Number.isFinite(cur)) return;
    const lo = Number.isFinite(Number(a.min)) ? Number(a.min) : -Infinity, hi = Number.isFinite(Number(a.max)) ? Number(a.max) : Infinity;
    const next = Number(clamp(Math.round((cur + dir * step) / step) * step, lo, hi).toFixed(dec));
    input.value = String(next);
    this._setPend = this._setPend || {};
    clearTimeout(this._setPend[id]);
    this._setPend[id] = setTimeout(() => { delete this._setPend[id]; this._setChange(input); }, 600);
  }
  _setToggle(id) {
    const st = this._hass?.states?.[id]; if (!st) return;
    const btn = this.shadowRoot.querySelector(`button.tgl[data-eid="${id}"]`);
    const nextOn = this._eff(id) !== 'on';
    if (btn) {
      btn.classList.toggle('on', nextOn);
      btn.setAttribute('aria-pressed', String(nextOn));
    }
    this._call('switch', nextOn ? 'turn_on' : 'turn_off', { entity_id: id }).catch(() => {
      if (btn) {
        btn.classList.toggle('on', !nextOn);
        btn.setAttribute('aria-pressed', String(!nextOn));
      }
      this._toast(this._t('toast_err'));
    });
  }
  _toTop() {
    const pg = this.shadowRoot.querySelector('.page.act');
    if (pg && pg.scrollTop > 0) pg.scrollTo({ top: 0, behavior: 'smooth' });
    const el = this._scrollEl || document.scrollingElement || document.documentElement;
    if (el && el !== pg && el.scrollTo) el.scrollTo({ top: 0, behavior: 'smooth' });
    window.scrollTo?.({ top: 0, behavior: 'smooth' });
    this._r.toTop?.classList.remove('show');
  }
  _showXyInfo() {
    const secs = XY_INFO[this._lang] || XY_INFO.uk, t = k => this._t(k);
    this._r.modal.innerHTML = `<div class="mcard" role="document">
      <div class="mhead"><h3>ℹ️ ${esc(t('prot_info'))}</h3><button class="x" data-action="modal-close" aria-label="${esc(t('cancel'))}">✕</button></div>
      <div class="param-info-body">${secs.map(([h, x], n) => `<div class="pi-sec ${n === 2 ? 'x' : 'w'}"><h5>${esc(h)}</h5><p>${esc(x)}</p></div>`).join('')}</div>
      <div class="mfoot" style="justify-content:flex-end;"><button class="primary" data-action="modal-close">${esc(t('close'))}</button></div></div>`;
    this._showModal();
  }
  /* "Save to slot": name and program number, then the current PSU settings are written into that memory slot
     and remembered as a card profile */
  _openSaveSlot() {
    const t = (k, p) => this._t(k, p), slots = this._slots();
    const cur = String(this._raw('mem_slot') || '');
    this._ss = { slot: slots.includes(cur) && cur !== 'M0' ? cur : (slots.find(x => x !== 'M0' && !this._profiles().some(p => p.slot === x)) || slots[1] || slots[0]) };
    const old = this._profiles().find(x => x.slot === this._ss.slot);
    this._r.modal.innerHTML = `<div class="mcard" role="document">
      <div class="mhead"><h3>${esc(t('ss_title'))}</h3><button class="x" data-action="modal-close" aria-label="${esc(t('cancel'))}">✕</button></div>
      <div class="fields">
        <label>${esc(t('ss_name'))}<input type="text" maxlength="40" data-r="ssName" value="${esc(old?.name || '')}" placeholder="${esc(`${t('pf_default')} ${this._ss.slot}`)}"></label>
        <label>${esc(t('ss_slot'))}<button type="button" class="c-select-btn" data-action="ss-slot"><span class="c-select-val" data-r="ssSlot">${esc(this._ss.slot)}</span><span class="c-select-arrow">${ICON.chevronDown}</span></button></label>
      </div>
      <p class="phint" data-r="ssOver"></p>
      <div class="mfoot" style="justify-content:flex-end; gap:10px;"><button data-action="modal-close">${esc(t('cancel'))}</button>
        <button class="primary" data-action="ss-save">${esc(t('ss_save'))}</button></div></div>`;
    this._showModal();
    this._ssRefresh();
  }
  _ssRefresh() {
    const m = this._r.modal; if (!m || !this._ss) return;
    const old = this._profiles().find(x => x.slot === this._ss.slot);
    const v = m.querySelector('[data-r="ssSlot"]'); if (v) v.textContent = this._ss.slot;
    const o = m.querySelector('[data-r="ssOver"]'); if (o) o.textContent = old ? this._t('ss_over', { x: this._ss.slot, n: old.name }) : '';
    const nm = m.querySelector('[data-r="ssName"]'); if (nm) nm.placeholder = `${this._t('pf_default')} ${this._ss.slot}`;
  }
  _ssSlotDrop(btn) {
    const slots = this._slots();
    const items = slots.map(x => { const p = this._profiles().find(y => y.slot === x); return { value: x, label: x, sub: p ? p.name : '' }; });
    this._openCustomDropdown(btn, items, this._ss?.slot || '', val => { if (this._ss) { this._ss.slot = val; this._ssRefresh(); } }, this._t('ss_slot'));
  }
  async _ssSave() {
    const ss = this._ss; if (!ss || ss.busy) return;
    const t = (k, p) => this._t(k, p), s = this._state();
    if (!s.online) return this._toast(t('pm_c_link'));
    if (!this._memOk()) return this._toast(t('pf_no_mem'));
    const nmEl = this._r.modal.querySelector('[data-r="ssName"]');
    const name = String(nmEl?.value || '').trim() || `${t('pf_default')} ${ss.slot}`;
    ss.busy = true;
    try {
      await this._call('select', 'select_option', { entity_id: this._ent('mem_slot'), option: ss.slot });
      await sleep(400);
      await this._call('button', 'press', { entity_id: this._ent('mem_save') });
      const ov = {}; const val = (k, e) => { const n = this._nReal(e); if (Number.isFinite(n)) ov[k] = n; };
      PM_FIELDS.forEach(f => val(f.k, f.e));
      this._profiles().filter(x => x.slot === ss.slot).forEach(x => this._profOp({ op: 'del', id: x.id }));
      const rec = { id: `p${Date.now().toString(36)}`, name, slot: ss.slot, chem: 'life', snap: true, ov, written: true, writtenAt: Date.now() };
      this._profOp({ op: 'put', rec });
      this._profile = { label: name, slot: ss.slot, started: null }; this._save('profile', this._profile);
      this._log(t('ev_slot_saved', { x: `${ss.slot} · ${name}` }));
      this._closeModal(); this._profSig = '';
      this._toast(t('ss_done', { x: `${ss.slot} · ${name}` }));
      this._update();
    } catch (_) { ss.busy = false; this._toast(t('failed')); }
    return undefined;
  }
  _setPress(id) {
    const name = this._entName(id), code = this._code(this._hass?.states?.[id]?.attributes?.friendly_name);
    if (code === 'save to slot') return this._openSaveSlot();
    if (code === 'refresh') {
      this._call('button', 'press', { entity_id: id }).then(() => this._toast(this._t('set_saved', { x: name })), () => this._toast(this._t('toast_err')));
      return;
    }
    this._confirmAsk(this._t('set_confirm', { x: name }), this._t('set_press'), () => {
      this._call('button', 'press', { entity_id: id }).then(() => this._toast(this._t('set_saved', { x: name })), () => this._toast(this._t('toast_err')));
    }, false);
  }
  _drawStats() {
    const el = this._r.stats; if (!el) return;
    const pts = this._series(); const t = k => this._t(k);
    const mx = k => pts.length ? Math.max(...pts.map(x => x[k])) : NaN;
    const avg = pts.length ? pts.reduce((a, x) => a + x.p, 0) / pts.length : NaN;
    let wh = 0; for (let n = 1; n < pts.length; n++) wh += pts[n - 1].p * (pts[n].t - pts[n - 1].t) / 3600000;
    const cell = (l, v) => `<div><small>${esc(l)}</small><b>${esc(v)}</b></div>`;
    this._html(el, cell(t('st_vmax'), `${this._f(mx('v'), 2)} ${t('v')}`) + cell(t('st_imax'), `${this._f(mx('i'), 2)} ${t('a')}`) +
      cell(t('st_pmax'), `${this._f(mx('p'), 1)} ${t('w')}`) + cell(t('st_pavg'), `${this._f(avg, 1)} ${t('w')}`) +
      cell(t('st_wh'), `${this._f(wh, 2)} ${t('wh')}`) + cell(t('st_win'), String(this._minutes)));
  }
  _drawEvents() {
    const el = this._r.events; if (!el) return;
    if (!this._events.length) { this._html(el, `<li class="none">${esc(this._t('no_events'))}</li>`); return; }
    this._html(el, this._events.map(e => {
      const d = new Date(e.t);
      return `<li class="${esc(e.level)}"><time>${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}</time><span>${esc(e.text)}</span></li>`;
    }).join(''));
  }
  async _loadHistory() {
    if (this._histLoaded || !this._hass?.callApi) return;
    const keys = ['voltage', 'current', 'power'], ids = keys.map(k => this._ent(k)).filter(Boolean);
    if (ids.length < 3) return;
    this._histLoaded = true;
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

  /* ---- profiles: one per module program (memory slot), settings written after confirmation ---- */
  _slots() {
    const opts = this._attr('mem_slot', 'options');
    if (Array.isArray(opts) && opts.length) return opts.map(String);
    const n = clamp(Math.round(Number(this._cfg.memory_slots) || 10), 1, 20);
    return Array.from({ length: n }, (_, k) => `M${k}`);
  }
  _profiles() { const l = this._load('profiles', []); return Array.isArray(l) ? l.filter(x => x && x.id && x.slot) : []; }
  _avail(k) { const st = this._st(k); return !!st && String(st.state).toLowerCase() !== 'unavailable'; }
  _memOk() { return this._avail('mem_slot') && this._avail('mem_save'); }
  _chemDef(chem) {
    const d = PROFILES[chem]; if (!d) return null;
    if (d.targets) return d;
    return { ...d, targets: d.subtypes.map(x => ({ id: x.id, key: x.name, cv: x.cv })), defTarget: d.defSubtype };
  }
  _chemName(chem) { return chem === 'lead' ? this._t('pm_chem_lead') : this._t('pm_chem_life'); }
  _profSummary(pr) {
    const t = k => this._t(k), def = this._chemDef(pr.chem); if (!def) return [];
    if (pr.snap) {
      const o = pr.ov || {}, f = (v, d, u) => (Number.isFinite(v) ? `${v.toFixed(d)} ${t(u)}` : '');
      return [t('ss_snap'), f(o.v, 2, 'v'), f(o.i, 2, 'a'), Number.isFinite(o.ovp) ? `OVP ${o.ovp.toFixed(1)}` : '', Number.isFinite(o.ocp) ? `OCP ${o.ocp.toFixed(1)}` : ''].filter(Boolean);
    }
    const cfg = def.configs.find(c => c.id === pr.cfg) || def.configs[0];
    const tgt = def.targets.find(c => c.id === pr.target) || def.targets[0];
    const ah = Number(String(pr.ah ?? '').replace(',', '.'));
    const ov = pr.ov || {}, fin = Number.isFinite;
    const v = fin(ov.v) ? ov.v : cfg.cells * tgt.cv;
    const i = fin(ov.i) ? ov.i : (fin(ah) && ah > 0 ? ah * Number(pr.rate || def.defRate) : NaN);
    const out = [this._chemName(pr.chem), t(cfg.label || cfg.key), `${v.toFixed(2)} ${t('v')}`];
    if (fin(i)) out.push(`${i.toFixed(2)} ${t('a')}`);
    if (fin(ah) && ah > 0) out.push(`${ah} ${t('ah_unit')}`);
    if (Object.keys(ov).length) out.push(t('pf_manual'));
    return out;
  }
  _renderProfiles() {
    const body = this._r.profBody; if (!body) return;
    const t = (k, p) => this._t(k, p), slots = this._slots();
    const list = this._profiles().sort((a, b) => slots.indexOf(a.slot) - slots.indexOf(b.slot));
    const memOk = this._memOk(), canLoad = memOk && this._avail('mem_recall'), outOn = !!this._state().on;
    const sig = JSON.stringify([slots, list, memOk, canLoad, this._ro, outOn]);
    if (sig === this._profSig) return;
    this._profSig = sig;
    const used = new Set(list.map(x => x.slot));
    const full = slots.every(x => used.has(x));
    const chips = slots.map(x => `<i class="${used.has(x) ? 'used' : ''}">${esc(x)}</i>`).join('');
    const cards = list.map(pr => `<div class="glass pcard">
        <div class="pcard-top"><span class="pslot">${esc(pr.slot)}</span><span class="pname">${esc(pr.name)}</span>
          <span class="pstate ${pr.written ? 'ok' : ''}">${esc(t(pr.written ? 'pf_written' : 'pf_not_written', { x: pr.slot }))}</span></div>
        <div class="pmeta">${this._profSummary(pr).map(x => `<span>${esc(x)}</span>`).join('')}</div>
        ${this._ro ? '' : `<div class="pact">${pr.written && canLoad ? `<button class="pbtn primary" data-action="pf-load" data-id="${esc(pr.id)}"${outOn ? ` disabled title="${esc(t('pf_load_off'))}"` : ''}>${ICON.check}${esc(t('pf_load'))}</button>` : ''}
          <button class="pbtn ${pr.written && canLoad ? '' : 'primary'}" data-action="pf-open" data-id="${esc(pr.id)}">${esc(t('pf_edit'))}</button>
          <button class="pbtn danger" data-action="pf-del" data-id="${esc(pr.id)}">${esc(t('pf_del'))}</button></div>`}
      </div>`).join('');
    body.innerHTML = `<div class="glass phead">
        <div><h3>${ICON.profiles}${esc(t('pf_title'))}</h3><p>${esc(t('pf_sub', { n: used.size, m: slots.length }))}</p>
          <div class="pslots">${chips}</div></div>
        ${this._ro ? '' : `<button class="pbtn primary" data-action="pf-new" ${full ? 'disabled' : ''} title="${esc(full ? t('pf_full') : t('pf_new'))}">${ICON.plus}${esc(t('pf_new'))}</button>`}
      </div>
      ${memOk ? '' : `<div class="glass pnote">${esc(t('pf_no_mem'))}</div>`}
      ${list.length ? `<div class="pgrid">${cards}</div>` : `<div class="glass pempty">${esc(t('pf_empty'))}</div>`}`;
  }
  _deleteProfile(id) {
    const pr = this._profiles().find(x => x.id === id); if (!pr) return;
    this._confirmAsk(this._t('pf_del_q', { x: pr.name }), this._t('pf_del'), () => {
      this._profOp({ op: 'del', id });
      this._profSig = ''; this._renderProfiles();
    }, true, this._t('pf_title'));
  }
  /* loads an already written program from the module memory */
  async _loadProfile(id) {
    const pr = this._profiles().find(x => x.id === id), s = this._state();
    if (!pr || !this._memOk()) return;
    if (!s.online) return this._toast(this._t('pm_c_link'));
    if (s.on) return this._toast(this._t('pf_load_off'));
    try {
      await this._call('select', 'select_option', { entity_id: this._ent('mem_slot'), option: pr.slot });
      await sleep(350);
      if (pr.slot !== 'M0' && this._avail('mem_recall')) {
        await this._call('button', 'press', { entity_id: this._ent('mem_recall') });
      } else {
        const prevPm = this._pm;
        this._pm = { ...pr, ov: { ...(pr.ov || {}) } };
        const p = this._calc();
        this._pm = prevPm;
        if (p) {
          if (this._ok('voltage_set')) await this._setNumber('voltage_set', p.v);
          if (this._ok('current_set')) await this._setNumber('current_set', p.i);
          if (this._ok('ovp')) await this._setNumber('ovp', p.ovp);
          if (this._ok('ocp')) await this._setNumber('ocp', p.ocp);
          if (this._ok('otp')) await this._setNumber('otp', p.otp);
          if (this._ok('oah')) await this._setNumber('oah', p.oah);
          if (this._ok('ohp_h')) await this._setNumber('ohp_h', p.ohpH);
          if (this._ok('ohp_m')) await this._setNumber('ohp_m', p.ohpM);
          if (this._ok('cutoff_current')) await this._setNumber('cutoff_current', p.cutI);
          if (this._ok('cutoff_delay')) await this._setNumber('cutoff_delay', p.cutS);
        }
        if (this._avail('refresh')) await this._call('button', 'press', { entity_id: this._ent('refresh') });
      }
      this._profile = { label: pr.name, slot: pr.slot, started: null }; this._save('profile', this._profile);
      this._log(this._t('ev_slot_loaded', { x: `${pr.slot} · ${pr.name}` }));
      this._toggleLock(true);
      this._toast(this._t('pf_load_device', { x: pr.slot }));
    } catch (_) { this._toast(this._t('failed')); }
    return undefined;
  }
  _confirmAsk(msg, btn, cb, danger = true, title) {
    this._confirmCb = cb;
    this._r.modal.innerHTML = `<div class="mcard confirm-card" role="dialog" aria-modal="true">
      <div class="mhead"><h3>${esc(title || this._t('confirm_title'))}</h3><button class="x" data-action="modal-close" aria-label="${esc(this._t('cancel'))}">✕</button></div>
      <div class="confirm-body"><p class="confirm-msg">${esc(msg)}</p></div>
      <div class="mfoot" style="justify-content:flex-end; gap:10px;">
        <button data-action="modal-close">${esc(this._t('cancel'))}</button>
        <button class="primary${danger ? ' danger-btn' : ''}" data-action="confirm-ok">${esc(btn)}</button></div></div>`;
    this._showModal();
  }

  _openProfile(o = {}) {
    const chem = PROFILES[o.chem] ? o.chem : 'life';
    const def = this._chemDef(chem), t = (k, p) => this._t(k, p);
    const has = (list, id) => list.some(x => x.id === id);
    const slots = this._slots();
    const taken = new Set(this._profiles().filter(x => x.id !== o.id).map(x => x.slot));
    const free = slots.filter(x => !taken.has(x));
    const slot = free.includes(o.slot) ? o.slot : free[0];
    if (!slot) return this._toast(t('pf_full'));
    this._pm = {
      id: o.id || null, name: o.name ?? '', slot, chem,
      cfg: has(def.configs, o.cfg) ? o.cfg : (has(def.configs, def.defCfg) ? def.defCfg : def.configs[0].id),
      target: has(def.targets, o.target) ? o.target : def.defTarget,
      rate: def.rates.includes(Number(o.rate)) ? Number(o.rate) : def.defRate,
      ah: o.ah ?? '', writeSlot: o.writeSlot !== false, confirmed: false, busy: false, status: '', kind: '',
      ov: { ...(o.ov || {}) }, ask: null, owOk: false
    };
    const pm = this._pm, memOk = this._memOk();
    const cfgLabel = c => t(c.label || c.key);
    const tgtLabel = c => `${c.key ? `${t(c.key)} · ` : ''}${c.cv.toFixed(2)} ${t('v')} ${t('cell')}`;
    const optsCfg = def.configs.map(c => `<option value="${c.id}" ${c.id === pm.cfg ? 'selected' : ''}>${esc(cfgLabel(c))}</option>`).join('');
    const optsTgt = def.targets.map(c => `<option value="${c.id}" ${c.id === pm.target ? 'selected' : ''}>${esc(tgtLabel(c))}</option>`).join('');
    const optsRate = def.rates.map(c => `<option value="${c}" ${c === pm.rate ? 'selected' : ''}>${c} C</option>`).join('');
    const optsSlot = free.map(x => `<option value="${esc(x)}" ${x === pm.slot ? 'selected' : ''}>${esc(x)}</option>`).join('');
    this._r.modal.innerHTML = `<div class="mcard" role="document">
      <div class="mhead"><h3>${esc(t(pm.id ? 'pf_edit_title' : 'pf_new_title'))}</h3><button class="x" data-action="modal-close" aria-label="${esc(t('cancel'))}">✕</button></div>
      <div class="fields">
        <label>${esc(t('pf_name'))}<input type="text" maxlength="40" data-pm="name" value="${esc(pm.name)}" placeholder="${esc(`${t('pf_default')} ${pm.slot}`)}"></label>
        <label>${esc(t('pf_slot'))}
          <button type="button" class="c-select-btn" data-action="open-pm-drop" data-k="slot">
            <span class="c-select-val">${esc(pm.slot)}</span>
            <span class="c-select-arrow">${ICON.chevronDown}</span>
          </button>
        </label>
      </div>
      <div class="seg"><button class="${chem === 'life' ? 'act' : ''}" data-action="pm-chem" data-chem="life">${esc(t('pm_chem_life'))}</button>
        <button class="${chem === 'lead' ? 'act' : ''}" data-action="pm-chem" data-chem="lead">${esc(t('pm_chem_lead'))}</button></div>
      <div class="fields">
        <label>${esc(t('pm_cfg'))}
          <button type="button" class="c-select-btn" data-action="open-pm-drop" data-k="cfg">
            <span class="c-select-val">${esc(cfgLabel(def.configs.find(c => c.id === pm.cfg) || def.configs[0]))}</span>
            <span class="c-select-arrow">${ICON.chevronDown}</span>
          </button>
        </label>
        <label>${esc(t('pm_target'))}
          <button type="button" class="c-select-btn" data-action="open-pm-drop" data-k="target">
            <span class="c-select-val">${esc(tgtLabel(def.targets.find(c => c.id === pm.target) || def.targets[0]))}</span>
            <span class="c-select-arrow">${ICON.chevronDown}</span>
          </button>
        </label>
        <label>${esc(t('pm_ah'))}<input type="number" inputmode="decimal" min="1" step="0.1" data-pm="ah" value="${esc(pm.ah)}"></label>
        <label>${esc(t('pm_rate'))}
          <button type="button" class="c-select-btn" data-action="open-pm-drop" data-k="rate">
            <span class="c-select-val">${esc(`${pm.rate} C`)}</span>
            <span class="c-select-arrow">${ICON.chevronDown}</span>
          </button>
        </label>
      </div>
      <h4 class="ph4">${esc(t('pm_params'))}<button class="preset-all" data-action="pm-reset-all" data-r="pmResetAll">↺ ${esc(t('pm_reset_all'))}</button></h4>
      <p class="phint">${esc(t('pm_manual_hint'))}</p>
      <div class="ptable pedit" data-r="pmTable">${PM_FIELDS.map(f => `<div class="prow" data-k="${f.k}">
        <span class="plbl">${esc(t(f.l))}</span>
        <span class="pin"><input type="number" inputmode="decimal" step="${f.st}" min="0" data-pm="ov" data-k="${f.k}"><em>${esc(f.u ? t(f.u) : '')}</em></span>
        <button class="preset" data-action="pm-reset" data-k="${f.k}" title="${esc(t('pm_reset'))}">↺</button>
        <span class="skip"></span></div>`).join('')}</div>
      <h4>${esc(t('pm_checks'))}</h4><ul class="checks" data-r="pmChecks"></ul>
      <div class="hw">${esc(t('pm_hw'))}</div>
      ${memOk ? `<label class="confirm"><input type="checkbox" data-pm="writeslot" ${pm.writeSlot ? 'checked' : ''}><span data-r="pmWsLbl">${esc(t('pf_write_slot', { x: pm.slot }))}</span></label>`
        : `<div class="pnote">${esc(t('pf_no_mem'))}</div>`}
      <label class="confirm"><input type="checkbox" data-pm="confirm"><span>${esc(t('pm_confirm'))}</span></label>
      <div class="pask" data-r="pmAsk" hidden><p data-r="pmAskTxt"></p>
        <div><button class="pbtn" data-action="pm-ow-no">${esc(t('cancel'))}</button><button class="pbtn danger" data-action="pm-ow-yes">${esc(t('pf_overwrite'))}</button></div></div>
      <div class="mstatus" data-r="pmStatus"></div>
      <div class="mfoot"><button data-action="modal-close">${esc(t('cancel'))}</button>
        <button data-action="pm-save" data-r="pmSave">${esc(t('pf_save'))}</button>
        <button data-action="pm-apply" data-r="pmApply">${esc(t('apply'))}</button>
        <button class="primary" data-action="pm-apply-on" data-r="pmApplyOn">${esc(t('apply_on'))}</button></div></div>`;
    ['pmTable', 'pmChecks', 'pmStatus', 'pmApply', 'pmApplyOn', 'pmSave', 'pmWsLbl', 'pmAsk', 'pmAskTxt', 'pmResetAll'].forEach(k => { this._r[k] = this._r.modal.querySelector(`[data-r="${k}"]`); });
    this._showModal();
    this._pmRefresh();
    return undefined;
  }
  /* opens the modal over the visible viewport even when a Home Assistant ancestor
     (transform, containment) would otherwise anchor the fixed overlay to the card */
  _showModal() {
    const m = this._r.modal; if (!m) return;
    this.shadowRoot.querySelector('.shell')?.classList.add('modal-open');
    m.classList.add('show');
    this._fitModal();
    if (!this._modalTouchLock) {
      this._modalTouchLock = e => {
        const inside = e.target.closest?.('.mcard') || e.target.closest?.('.c-popover-menu');
        if (!inside) {
          if (e.cancelable) e.preventDefault();
          e.stopPropagation();
          return;
        }
        e.stopPropagation();
      };
    }
    m.addEventListener('touchmove', this._modalTouchLock, { passive: false });
    m.addEventListener('touchstart', this._modalTouchLock, { passive: true });
    m.addEventListener('wheel', this._modalTouchLock, { passive: false });
    m.addEventListener('pointerdown', this._modalTouchLock, { passive: true });
    m.addEventListener('pointermove', this._modalTouchLock, { passive: true });

    if (!this._fitBound) {
      this._fitBound = () => {
        this._fitModal();
        const act = this.shadowRoot?.activeElement;
        if (act && act.matches && act.matches('.mcard input, .mcard button')) {
          act.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      };
      window.addEventListener('resize', this._fitBound);
      window.addEventListener('scroll', this._fitBound, true);
      window.visualViewport?.addEventListener('resize', this._fitBound);
    }
  }
  _fitModal() {
    const m = this._r.modal; if (!m || !m.classList.contains('show')) return;
    m.style.top = m.style.left = m.style.width = m.style.height = ''; m.style.inset = '';
    const r = m.getBoundingClientRect(), vv = window.visualViewport;
    const vw = vv ? vv.width : window.innerWidth;
    const vh = vv ? vv.height : window.innerHeight;
    const top = vv ? vv.offsetTop : 0;
    const left = vv ? vv.offsetLeft : 0;
    m.style.position = 'fixed';
    m.style.top = `${top}px`;
    m.style.left = `${left}px`;
    m.style.width = `${vw}px`;
    m.style.height = `${vh}px`;
    const card = m.querySelector('.mcard');
    if (card) {
      card.style.maxHeight = `${Math.floor(vh - 36)}px`;
    }
  }
  _closeModal() {
    this._pm = null; this._confirmCb = null;
    this.shadowRoot.querySelector('.shell')?.classList.remove('modal-open');
    if (this._modalTouchLock && this._r.modal) {
      this._r.modal.removeEventListener('touchmove', this._modalTouchLock);
      this._r.modal.removeEventListener('touchstart', this._modalTouchLock);
      this._r.modal.removeEventListener('wheel', this._modalTouchLock);
      this._r.modal.removeEventListener('pointerdown', this._modalTouchLock);
      this._r.modal.removeEventListener('pointermove', this._modalTouchLock);
    }
    this._closeCustomDropdown();
    this._r.modal.classList.remove('show');
    this._r.modal.innerHTML = '';
    if (this._fitBound) {
      window.removeEventListener('resize', this._fitBound);
      window.removeEventListener('scroll', this._fitBound, true);
      window.visualViewport?.removeEventListener('resize', this._fitBound);
      this._fitBound = null;
    }
  }
  /* The profile last applied, only while the PSU still holds exactly its values (V, I, OVP, OCP);
     any change from the panel, the card or Home Assistant hides the program number and name */
  _profExpect(pr) {
    if (!pr || !PROFILES[pr.chem]) return null;
    const prev = this._pm;
    try {
      this._pm = { ...pr, ov: { ...(pr.ov || {}) }, rate: pr.rate || this._chemDef(pr.chem).defRate };
      const def = this._chemDef(pr.chem);
      if (!def.configs.some(c => c.id === this._pm.cfg)) this._pm.cfg = def.defCfg || def.configs[0].id;
      if (!def.targets.some(c => c.id === this._pm.target)) this._pm.target = def.defTarget;
      return this._calc();
    } catch (_) { return null; } finally { this._pm = prev; }
  }
  _matchedProfile() {
    const a = this._profile; if (!a) return null;
    const pr = this._profiles().find(x => x.name === a.label && x.slot === a.slot) || this._profiles().find(x => x.name === a.label);
    if (!pr) return null;
    const p = this._profExpect(pr); if (!p) return null;
    const near = (k, v, tol) => !Number.isFinite(v) || !this._ok(k) || Math.abs(this._n(k) - v) <= tol;
    return near('voltage_set', p.v, 0.011) && near('current_set', p.i, 0.011) && near('ovp', p.ovp, 0.051) && near('ocp', p.ocp, 0.051) ? pr : null;
  }
  /* quick settings: pick one of the profiles created on the Profiles page */
  _updateQuickProfiles(s) {
    const btn = this._r.qProfBtn, valEl = this._r.qProfVal; if (!btn || !valEl) return;
    const t = (k, p) => this._t(k, p), slots = this._slots();
    const list = this._profiles().sort((a, b) => slots.indexOf(a.slot) - slots.indexOf(b.slot));
    const cur = this._matchedProfile();
    const label = cur ? `${cur.slot} · ${cur.name}` : (list.length ? t('qp_choose') : t('qp_none'));
    if (valEl.textContent !== label) this._txt(valEl, label);
    btn.classList.toggle('act', !!cur);
    this._prop(btn, 'disabled', !!this._ro || !s.espOnline || !!s.on);
    this._prop(btn, 'title', s.on ? t('pf_load_off') : t('qp_label'));
    if (this._r.psuProfCaption) this._r.psuProfCaption.classList.toggle('dis', !!s.on);
  }
  _openQuickProfileDropdown(btn) {
    const s = this._state();
    if (this._ro || !s.espOnline) return;
    if (s.on) return this._toast(this._t('pf_load_off'));
    const t = (k, p) => this._t(k, p), slots = this._slots();
    const list = this._profiles().sort((a, b) => slots.indexOf(a.slot) - slots.indexOf(b.slot));
    const cur = this._matchedProfile();
    const items = list.map(x => ({
      value: x.id,
      label: `${x.slot} · ${x.name}`,
      sub: x.written ? t('pf_written') : t('pf_not_written')
    }));
    if (!this._ro && list.length < slots.length) {
      items.push({ value: '__new', label: t('qp_new'), sub: '' });
    }
    this._openCustomDropdown(btn, items, cur?.id || '', id => {
      this._quickProfileSelect(id);
    }, t('qp_label'), true);
  }
  _quickProfileSelect(id) {
    if (!id) return;
    if (id === '__new') return this._openProfile({});
    const pr = this._profiles().find(x => x.id === id); if (!pr) return;
    const s = this._state(), canLoad = pr.written && this._memOk();
    if (s.on) return this._toast(this._t('pf_load_off'));
    if (!canLoad) return this._openProfile(pr); /* not in module memory yet */
    return this._confirmAsk(this._t('qp_load_q', { x: `${pr.slot} · ${pr.name}` }), this._t('pf_load'), () => this._loadProfile(pr.id), false, this._t('pf_title'));
  }
  _openPmDropdown(btn, k) {
    const pm = this._pm; if (!pm) return;
    const def = this._chemDef(pm.chem), t = (k, p) => this._t(k, p);
    let items = [], title = '';
    if (k === 'slot') {
      title = t('pf_slot');
      const slots = this._slots();
      const taken = new Set(this._profiles().filter(x => x.id !== pm.id).map(x => x.slot));
      const free = slots.filter(x => !taken.has(x) || x === pm.slot);
      items = free.map(s => ({ value: s, label: s }));
    } else if (k === 'cfg') {
      title = t('pm_cfg');
      items = def.configs.map(c => ({ value: c.id, label: t(c.label || c.key) }));
    } else if (k === 'target') {
      title = t('pm_target');
      items = def.targets.map(c => ({
        value: c.id,
        label: `${c.key ? `${t(c.key)} · ` : ''}${c.cv.toFixed(2)} ${t('v')} ${t('cell')}`
      }));
    } else if (k === 'rate') {
      title = t('pm_rate');
      items = def.rates.map(r => ({ value: String(r), label: `${r} C` }));
    }
    this._openCustomDropdown(btn, items, String(pm[k]), val => {
      if (k === 'rate') pm.rate = Number(val);
      else pm[k] = val;
      if (k === 'slot') {
        if (this._r.pmWsLbl) this._txt(this._r.pmWsLbl, this._t('pf_write_slot', { x: pm.slot }));
        const nm = this._r.modal.querySelector('[data-pm="name"]');
        if (nm) nm.placeholder = `${this._t('pf_default')} ${pm.slot}`;
      }
      this._openProfile(this._pm);
    }, title);
  }
  _openSettingDropdown(btn) {
    const id = btn.dataset.eid; if (!id) return;
    const st = this._hass?.states?.[id]; if (!st) return;
    const opts = st.attributes?.options || [];
    const cur = this._eff(id);
    const name = this._entName(id);
    const items = opts.map(o => ({ value: o, label: o }));
    this._openCustomDropdown(btn, items, cur, val => {
      this._call('select', 'select_option', { entity_id: id, option: val }).catch(() => {
        this._toast(this._t('toast_err'));
      });
    }, name);
  }
  _openCustomDropdown(triggerEl, items, selectedValue, onSelect, headerTitle, centered = false) {
    const pop = this._r.dropPopover; if (!pop) return;
    this._closeCustomDropdown();
    const t = k => this._t(k);
    pop.innerHTML = `<div class="c-popover-backdrop" data-action="close-cpopover"></div>
      <div class="c-popover-menu ${centered ? 'centered' : ''}" data-r="cpopMenu" role="dialog" aria-modal="true">
        <div class="c-popover-head">
          <span class="c-popover-title">${esc(headerTitle || t('choose_opt') || 'Виберіть')}</span>
          <button type="button" class="c-popover-close" data-action="close-cpopover" aria-label="${esc(t('cancel'))}">✕</button>
        </div>
        <div class="c-popover-list">
          ${items.map(it => `
            <button type="button" class="c-popover-item ${it.value === selectedValue ? 'act' : ''}" data-val="${esc(it.value)}" data-action="cpop-item">
              <span class="c-pop-label">${esc(it.label)}</span>
              ${it.sub ? `<span class="c-pop-sub">${esc(it.sub)}</span>` : ''}
              ${it.value === selectedValue ? `<span class="c-pop-check">${ICON.check}</span>` : ''}
            </button>
          `).join('')}
        </div>
      </div>`;
    pop.classList.add('show');

    const menu = pop.querySelector('[data-r="cpopMenu"]');
    if (menu && !centered && triggerEl) {
      const rect = triggerEl.getBoundingClientRect();
      const vw = window.innerWidth, vh = window.innerHeight;
      const width = Math.min(Math.max(rect.width, 240), vw - 24);
      let left = rect.left;
      if (left + width > vw - 12) left = Math.max(12, rect.right - width);
      if (left < 12) left = 12;

      menu.style.width = `${width}px`;
      menu.style.left = `${left}px`;

      const spaceBelow = vh - rect.bottom - 12;
      const spaceAbove = rect.top - 12;

      if (spaceBelow < 200 && spaceAbove > spaceBelow) {
        menu.style.bottom = `${vh - rect.top + 6}px`;
        menu.style.top = 'auto';
        menu.style.maxHeight = `${Math.min(320, spaceAbove)}px`;
      } else {
        menu.style.top = `${rect.bottom + 6}px`;
        menu.style.bottom = 'auto';
        menu.style.maxHeight = `${Math.min(320, Math.max(160, spaceBelow))}px`;
      }
    }

    this._cpopSelectCb = val => {
      this._closeCustomDropdown();
      if (onSelect) onSelect(val);
    };
  }
  _closeCustomDropdown() {
    const pop = this._r.dropPopover; if (!pop) return;
    pop.classList.remove('show');
    pop.innerHTML = '';
    this._cpopSelectCb = null;
  }
  _pmInput(el) {
    const pm = this._pm; if (!pm) return;
    const k = el.dataset.pm;
    if (k === 'confirm') pm.confirmed = el.checked;
    else if (k === 'writeslot') pm.writeSlot = el.checked;
    else if (k === 'rate') pm.rate = Number(el.value);
    else if (k === 'ov') {
      const n = Number(String(el.value).replace(',', '.'));
      if (el.value === '' || !Number.isFinite(n)) delete pm.ov[el.dataset.k]; else pm.ov[el.dataset.k] = n;
    }
    else pm[k] = el.value;
    if (k === 'slot') {
      if (this._r.pmWsLbl) this._txt(this._r.pmWsLbl, this._t('pf_write_slot', { x: pm.slot }));
      const nm = this._r.modal.querySelector('[data-pm="name"]'); if (nm) nm.placeholder = `${this._t('pf_default')} ${pm.slot}`;
    }
    this._pmRefresh();
  }
  /* stores the profile in the card, bound to its module program */
  _pmStore() {
    const pm = this._pm, list = this._profiles();
    if (list.some(x => x.slot === pm.slot && x.id !== pm.id)) { this._toast(this._t('pf_full')); return null; }
    const name = String(pm.name || '').trim() || `${this._t('pf_default')} ${pm.slot}`;
    const n = list.findIndex(x => x.id === (pm.id || ''));
    const old = n >= 0 ? list[n] : null;
    const rec = { id: pm.id || `p${Date.now().toString(36)}`, name, slot: pm.slot, chem: pm.chem, cfg: pm.cfg, target: pm.target, rate: pm.rate, ah: pm.ah,
      ov: { ...pm.ov }, written: !!(old && old.written && old.slot === pm.slot), writtenAt: old && old.slot === pm.slot ? old.writtenAt || null : null };
    this._profOp({ op: 'put', rec });
    pm.id = rec.id; pm.name = name; this._profSig = ''; this._renderProfiles();
    return rec;
  }
  _markWritten(id) {
    if (!this._profiles().some(x => x.id === id)) return;
    this._profOp({ op: 'mark', id, at: Date.now() });
    this._profSig = ''; this._renderProfiles();
  }
  _slotWritten(slot) { return this._profiles().some(x => x.slot === slot && x.written); }
  async _pmSave() {
    const pm = this._pm; if (!pm || pm.busy) return;
    const p = this._calc();
    const s = this._state();
    const rec = this._pmStore(); if (!rec) return;

    if (pm.writeSlot && this._memOk() && s.espOnline) {
      if (s.on) {
        this._toast(this._t('pf_save_off_first'));
        return;
      }
      /* the module program gets only a complete and consistent set of values */
      if (!p.valsOk || !p.limOk || !p.inRange) {
        this._toast(this._t('pf_save_incomplete'));
        return;
      }
      pm.busy = true;
      if (this._r.pmSave) this._r.pmSave.disabled = true;
      if (this._r.pmStatus) {
        this._r.pmStatus.className = 'mstatus';
        this._txt(this._r.pmStatus, this._t('applying'));
      }
      const plan = [];
      const add = (key, value) => { if (this._ok(key) && Number.isFinite(value)) plan.push([key, value]); };
      const oldOvp = this._n('ovp'), oldOcp = this._n('ocp');
      if (!(oldOvp >= p.ovp)) add('ovp', p.ovp);
      add('voltage_set', p.v); add('ovp', p.ovp);
      if (!(oldOcp >= p.ocp)) add('ocp', p.ocp);
      add('current_set', p.i); add('ocp', p.ocp);
      add('otp', p.otp); add('oah', p.oah); add('ohp_h', p.ohpH); add('ohp_m', p.ohpM);
      add('cutoff_current', p.cutI); add('cutoff_delay', p.cutS);

      try {
        for (const [key, value] of plan) { await this._setNumber(key, value); await sleep(150); }
        const cut = this._ent('cutoff_enable');
        if (cut && this._ok('cutoff_enable')) await this._call('switch', 'turn_on', { entity_id: cut });

        await this._call('select', 'select_option', { entity_id: this._ent('mem_slot'), option: rec.slot });
        await sleep(350);
        await this._call('button', 'press', { entity_id: this._ent('mem_save') });
        await sleep(400);

        this._markWritten(rec.id);
        this._log(this._t('ev_slot_saved', { x: rec.slot }));
        this._toast(this._t('pf_saved_mem', { x: rec.slot }));
        this._closeModal();
      } catch (_) {
        this._toast(this._t('failed'));
        pm.busy = false;
        if (this._r.pmSave) this._r.pmSave.disabled = false;
        this._pmRefresh();
      }
    } else {
      this._toast(this._t('pf_saved'));
      this._closeModal();
    }
  }
  _calc() {
    const pm = this._pm, def = this._chemDef(pm.chem);
    const cfg = def.configs.find(c => c.id === pm.cfg), tgt = def.targets.find(c => c.id === pm.target);
    const ah = Number(String(pm.ah).replace(',', '.'));
    const maxV = this._setpointMax('v'), maxI = this._setpointMax('i');
    const maxOvp = Number(this._attr('ovp', 'max')) || 62, maxOcp = Number(this._attr('ocp', 'max')) || 21;
    const rnd = (n, d) => Math.round(n * 10 ** d) / 10 ** d;
    const v = rnd(cfg.cells * tgt.cv, 2);
    const iWanted = Number.isFinite(ah) && ah > 0 ? rnd(ah * pm.rate, 2) : NaN;
    const i = Number.isFinite(iWanted) ? Math.min(iWanted, maxI) : NaN;
    /* OVP margin: 0.05 V/cell, but never below OVP_MIN_MARGIN — XY6020L overshoots the setpoint at output turn-on */
    const ovp = rnd(Math.ceil((v + Math.max(0.05 * cfg.cells, OVP_MIN_MARGIN)) * 10) / 10, 1);
    const ocp = Number.isFinite(i) ? Math.min(maxOcp, Math.max(rnd(i + 0.1, 1), rnd(Math.ceil((i * 1.15 + 0.1) * 10) / 10, 1))) : NaN;
    const totalMin = Number.isFinite(i) && i > 0 ? Math.min(99 * 60 + 59, Math.ceil((ah / i) * def.timeFactor * 60)) : NaN;
    const auto = {
      v, i, ovp, ocp, otp: OTP_LIMIT, ah, clipped: Number.isFinite(iWanted) && iWanted > i,
      oah: Number.isFinite(ah) ? rnd(ah * def.ahLimit, 1) : NaN,
      ohpH: Number.isFinite(totalMin) ? Math.floor(totalMin / 60) : NaN, ohpM: Number.isFinite(totalMin) ? totalMin % 60 : NaN,
      cutI: Number.isFinite(ah) ? Math.max(0.05, rnd(ah * def.cutoffC, 2)) : NaN, cutS: 60,
      label: String(pm.name || '').trim() || `${this._chemName(pm.chem)} ${this._t(cfg.label || cfg.key)}`
    };
    const p = { ...auto, auto };
    PM_FIELDS.forEach(f => { if (Number.isFinite(pm.ov?.[f.k])) p[f.k] = pm.ov[f.k]; });
    if (Number.isFinite(pm.ov?.i)) {        /* values that follow the current are recalculated from the hand-set one */
      p.clipped = false;
      const iv = p.i, au = p.auto = { ...auto };
      if (iv > 0) au.ocp = Math.min(maxOcp, Math.max(rnd(iv + 0.1, 1), rnd(Math.ceil((iv * 1.15 + 0.1) * 10) / 10, 1)));
      const tm = iv > 0 && Number.isFinite(ah) ? Math.min(99 * 60 + 59, Math.ceil((ah / iv) * def.timeFactor * 60)) : NaN;
      au.ohpH = Number.isFinite(tm) ? Math.floor(tm / 60) : NaN; au.ohpM = Number.isFinite(tm) ? tm % 60 : NaN;
      ['ocp', 'ohpH', 'ohpM'].forEach(k => { if (!Number.isFinite(pm.ov?.[k])) p[k] = au[k]; });
    }
    const fin = Number.isFinite;
    p.inRange = p.v <= maxV && p.ovp <= maxOvp && (!fin(p.i) || p.i <= maxI) && (!fin(p.ocp) || p.ocp <= maxOcp);
    p.limOk = fin(p.v) && fin(p.ovp) && p.ovp >= p.v && (!fin(p.i) || !fin(p.ocp) || p.ocp >= p.i);
    p.valsOk = ['i', 'oah', 'ohpH', 'ohpM', 'cutI'].every(k => fin(p[k])) && p.i > 0;
    return p;
  }
  _pmChecks(p) {
    const s = this._state();
    return [
      [s.online, 'pm_c_link'], [!s.on, 'pm_c_off'], [s.protKnown && !s.fault, 'pm_c_fault'],
      [['voltage_set', 'current_set', 'ovp', 'ocp'].every(k => this._ok(k)), 'pm_c_ent'],
      [!Number.isFinite(s.temp) || s.temp < OTP_LIMIT - 10, 'pm_c_temp'], [p.inRange, 'pm_c_range'],
      [p.valsOk, 'pm_c_ah'], [p.limOk, 'pm_c_lim']
    ];
  }
  _pmRefresh() {
    if (!this._pm || !this._r.pmTable) return;
    const t = k => this._t(k), p = this._calc();
    const pm = this._pm, focus = this.shadowRoot.activeElement;
    this._r.pmTable.querySelectorAll('.prow').forEach(row => {
      const k = row.dataset.k, f = PM_FIELDS.find(x => x.k === k), inp = row.querySelector('input');
      const man = Number.isFinite(pm.ov[k]);
      if (inp !== focus) inp.value = Number.isFinite(p[k]) ? String(Number(p[k].toFixed(f.d))) : '';
      inp.placeholder = Number.isFinite(p.auto[k]) ? String(Number(p.auto[k].toFixed(f.d))) : '—';
      row.classList.toggle('man', man);
      const miss = f.e && !this._ok(f.e);
      this._txt(row.querySelector('.skip'), miss ? t('skipped') : man ? t('pm_manual') : (k === 'i' && p.clipped ? t('clipped') : t('pm_auto')));
    });
    if (this._r.pmResetAll) this._r.pmResetAll.hidden = !Object.keys(pm.ov).length;
    if (this._r.pmAsk) { this._r.pmAsk.hidden = !pm.ask; if (pm.ask) this._txt(this._r.pmAskTxt, this._t('pf_overwrite_q', { x: pm.slot })); }
    const checks = this._pmChecks(p);
    this._r.pmChecks.innerHTML = checks.map(([ok, k]) => `<li class="${ok ? 'ok' : 'bad'}">${ok ? ICON.check : ICON.cross}<span>${esc(t(k))}</span></li>`).join('');
    const ready = checks.every(c => c[0]) && this._pm.confirmed && !this._pm.busy && !this._pm.ask;
    this._r.pmApply.disabled = !ready; this._r.pmApplyOn.disabled = !ready;
    if (this._r.pmSave) this._r.pmSave.disabled = this._pm.busy;
    this._r.pmStatus.className = `mstatus ${this._pm.kind}`; this._txt(this._r.pmStatus, this._pm.status);
  }
  async _applyProfile(startAfter) {
    const pm = this._pm; if (!pm || pm.busy) return;
    const p = this._calc();
    if (!this._pmChecks(p).every(c => c[0]) || !pm.confirmed) return;
    if (pm.writeSlot && this._memOk() && !pm.owOk && this._slotWritten(pm.slot)) { pm.ask = startAfter ? 'on' : 'plain'; this._pmRefresh(); return; }
    const rec = this._pmStore(); if (!rec) return;
    this._cancelQueued();
    pm.busy = true; pm.kind = ''; pm.status = this._t('applying'); this._pmRefresh();
    const plan = []; const add = (key, value) => { if (this._ok(key) && Number.isFinite(value)) plan.push([key, value]); };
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
        bad = [...expect].filter(([k, v]) => !(Math.abs(this._nReal(k) - v) <= 0.02)).map(([k]) => k);
        if (!bad.length) break;
      }
      if (bad.length) { pm.kind = 'bad'; pm.status = `${this._t('mismatch')}: ${bad.join(', ')}`; }
      else {
        pm.kind = 'ok'; pm.status = this._t('verified');
        this._profile = { label: rec.name, slot: rec.slot, started: null }; this._save('profile', this._profile);
        this._log(this._t('ev_profile', { x: `${rec.slot} · ${rec.name}` }));
        if (pm.writeSlot && this._memOk()) {
          await this._call('select', 'select_option', { entity_id: this._ent('mem_slot'), option: rec.slot });
          await sleep(400);
          await this._call('button', 'press', { entity_id: this._ent('mem_save') });
          this._log(this._t('ev_slot_saved', { x: rec.slot }));
          this._markWritten(rec.id);
        }
        this._toggleLock(true); /* keep V/A locked after a profile so nothing changes by accident */
        if (startAfter) { await sleep(300); this._turnOn(); this._closeModal(); return; }
      }
    } catch (_) { pm.kind = 'bad'; pm.status = this._t('failed'); }
    pm.busy = false; pm.owOk = false; this._pmRefresh();
  }
}

/* ------------------------------------------------------------------ */
/*  Visual editor                                                      */
/* ------------------------------------------------------------------ */
/* Everything chosen here is written to the card configuration of the dashboard, so it
   survives a reinstall or update of the plugin. */
class HaSmartChargerCardEditor extends HTMLElement {
  constructor() { super(); this.attachShadow({ mode: 'open' }); this._config = null; this._hass = null; this._sig = ''; this._sent = ''; }
  setConfig(config) {
    this._config = { ...(config || {}) };
    if (JSON.stringify(this._config) === this._sent) return; /* our own change coming back */
    this._render();
  }
  set hass(hass) {
    this._hass = hass;
    const sig = JSON.stringify([bmsPluginInstalled(), bmsDevices(hass)]);
    if (sig !== this._sig) this._render();
  }
  connectedCallback() {
    if (typeof customElements !== 'undefined' && customElements.whenDefined) {
      customElements.whenDefined(BMS_CARD_TAG).then(() => this._render()).catch(() => {});
    }
  }
  _t(k) {
    const lang = I18N[this._config?.language] ? this._config.language : 'uk';
    return (I18N[lang] || I18N.uk)[k] ?? I18N.uk[k] ?? k;
  }
  _render() {
    if (!this._config) return;
    const t = k => this._t(k), c = this._config;
    const plugin = bmsPluginInstalled(), devices = bmsDevices(this._hass);
    this._sig = JSON.stringify([plugin, devices]);
    const bat = c.battery && typeof c.battery === 'object' ? c.battery : {};
    const dev = bat.device_id ? String(bat.device_id) : '';
    if (dev && !devices.some(d => d.id === dev)) devices.push({ id: dev, name: bmsDeviceName(this._hass, dev) });
    const lang = I18N[c.language] ? c.language : 'uk';
    this.shadowRoot.innerHTML = `<style>
      :host{display:block}
      .ed{display:flex;flex-direction:column;gap:14px;padding:4px 0}
      label{display:flex;flex-direction:column;gap:6px;font-size:14px;font-weight:500;color:var(--primary-text-color)}
      input[type=text],select{font:inherit;padding:10px 12px;border-radius:8px;border:1px solid var(--divider-color,#c7d2e0);background:var(--card-background-color,#fff);color:var(--primary-text-color)}
      .chk{flex-direction:row;align-items:center;gap:10px}
      .sec{border-top:1px solid var(--divider-color,#e2e8f0);padding-top:12px;display:flex;flex-direction:column;gap:12px}
      .sec h4{margin:0;font-size:15px}
      .warn{padding:10px 12px;border-radius:8px;background:#fff7ed;border:1px solid #fed7aa;color:#9a3412;font-size:13px;line-height:1.45}
      .warn a{color:#0a7cff;font-weight:600}
      .hint{margin:0;font-size:12px;line-height:1.45;color:var(--secondary-text-color,#64748b)}
    </style>
    <div class="ed">
      <label>${esc(t('ed_name'))}<input type="text" data-k="name" value="${esc(c.name ?? 'XY6020L')}"></label>
      <label>${esc(t('ed_lang'))}<select data-k="language">
        <option value="uk"${lang === 'uk' ? ' selected' : ''}>Українська</option><option value="en"${lang === 'en' ? ' selected' : ''}>English</option>
      </select></label>
      <div class="sec">
        <h4>${esc(t('ed_battery'))}</h4>
        ${plugin ? '' : `<div class="warn">${esc(t('bat_no_plugin'))} <a href="${BMS_REPO_URL}" target="_blank" rel="noopener noreferrer">${esc(t('bat_install'))}</a></div>`}
        ${devices.length ? `<select data-k="battery">
          <option value="">${esc(t('ed_bat_none'))}</option>
          ${devices.map(d => `<option value="${esc(d.id)}"${d.id === dev ? ' selected' : ''}>${esc(d.name)}</option>`).join('')}
        </select>` : `<p class="hint">${esc(t('bat_no_devices'))}</p>`}
        ${dev ? `<label class="chk"><input type="checkbox" data-k="battery_show"${bat.show !== false ? ' checked' : ''}>${esc(t('bat_show'))}</label>` : ''}
        <p class="hint">${esc(t('ed_bat_hint'))}</p>
      </div>
    </div>`;
    this.shadowRoot.querySelectorAll('[data-k]').forEach(el => el.addEventListener('change', () => this._change(el)));
  }
  _change(el) {
    const c = { ...this._config }, k = el.dataset.k;
    if (k === 'name') { const v = el.value.trim(); if (v) c.name = v; else delete c.name; }
    else if (k === 'language') c.language = el.value;
    else if (k === 'battery' || k === 'battery_show') {
      const bat = { ...(c.battery && typeof c.battery === 'object' ? c.battery : {}) };
      if (k === 'battery') { if (el.value) bat.device_id = el.value; else { delete bat.device_id; delete bat.show; } }
      else if (el.checked) delete bat.show; else bat.show = false;
      if (Object.keys(bat).length) c.battery = bat; else delete c.battery;
    }
    this._config = c; this._sent = JSON.stringify(c);
    this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: c }, bubbles: true, composed: true }));
    if (k === 'battery' || k === 'language') this._render();
  }
}

if (!customElements.get('ha-smart-charger')) customElements.define('ha-smart-charger', HaSmartChargerCard);
if (!customElements.get('ha-smart-charger-editor')) customElements.define('ha-smart-charger-editor', HaSmartChargerCardEditor);
window.customCards = window.customCards || [];
if (!window.customCards.some(c => c.type === 'ha-smart-charger')) {
  window.customCards.push({ type: 'ha-smart-charger', name: 'XY6020L Smart Charger Card', description: 'Standalone XY6020L power supply and battery charger card', preview: true });
}
console.info(`%c XY6020L Smart Charger Card ${CARD_VERSION} `, 'color:#fff;background:#087eff;border-radius:4px;padding:3px 7px;');
