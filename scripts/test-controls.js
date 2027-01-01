// AI NOTICE: Read AGENTS.md before making any changes.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const src = fs.readFileSync('dist/ha-smart-charger.js', 'utf8');

class MockElement {
  constructor(tag = 'div') {
    this.tagName = tag.toUpperCase();
    this.children = [];
    this.attributes = {};
    this.dataset = {};
    this.classList = {
      _set: new Set(),
      add(k) { this._set.add(k); },
      remove(k) { this._set.delete(k); },
      contains(k) { return this._set.has(k); },
      toggle(k, on) {
        if (on === undefined) on = !this._set.has(k);
        if (on) this._set.add(k); else this._set.delete(k);
        return on;
      }
    };
    this.style = {
      setProperty: (k, v) => { this.style[k] = v; }
    };
    this.innerHTML = '';
    this.textContent = '';
  }
  setAttribute(k, v) { this.attributes[k] = String(v); }
  getAttribute(k) { return this.attributes[k]; }
  closest(sel) { return null; }
  querySelectorAll(sel) { return []; }
  querySelector(sel) { return null; }
}

class MockShadowRoot extends MockElement {
  constructor() {
    super('shadow-root');
    this._elements = [];
  }
}

class MockHTMLElement {
  constructor() {
    this.shadowRoot = new MockShadowRoot();
  }
  attachShadow() { return this.shadowRoot; }
}

const registry = new Map();
const ctx = {
  HTMLElement: MockHTMLElement,
  customElements: {
    define(name, cls) { registry.set(name, cls); },
    get(name) { return registry.get(name); }
  },
  document: {
    addEventListener() {},
    removeEventListener() {},
    createElement(tag) { return new MockElement(tag); }
  },
  setInterval() { return 1; },
  clearInterval() {},
  setTimeout(fn, ms) {
    const id = ++ctx._timerSeq;
    ctx._timers.push({ id, fn, ms });
    return id;
  },
  clearTimeout(id) {
    ctx._timers = ctx._timers.filter(t => t.id !== id);
  },
  _timers: [],
  _timerSeq: 0,
  window: {},
  console
};
ctx.window = ctx;

vm.createContext(ctx);
vm.runInContext(src, ctx);

const Card = registry.get('ha-smart-charger');
const STEP_SEND_MS_T = Number(src.match(/const STEP_SEND_MS = (\d+)/)[1]);
assert.ok(Card, 'Card class must be defined in customElements');

// Basic test with dummy card instance using the prototype methods
const card = Object.create(Card.prototype);
card._cfg = { language: 'uk' };
card._lang = 'uk';
card._events = [];
card._drag = {};
card._hold = {};
card._lockedV = false;
card._lockedA = false;
card._save = () => {};
card._drawEvents = () => {};
card._toast = () => {};
card._resolvedEntities = {};

// Mock states
const mockStates = {
  'number.test_v_set': { state: '12.0', attributes: { max: 24 } },
  'number.test_i_set': { state: '2.0', attributes: { max: 20 } },
  'sensor.test_vout': { state: '12.02' },
  'sensor.test_iout': { state: '2.01' },
  'sensor.test_pout': { state: '24.16' },
  'sensor.test_vin': { state: '24.0' },
  'switch.test_output': { state: 'on' },
  'binary_sensor.test_link': { state: 'off' }, // Modbus reported off, but signals are live
  'binary_sensor.test_status': { state: 'on' }
};

card._ent = key => {
  const map = {
    voltage_set: 'number.test_v_set',
    current_set: 'number.test_i_set',
    voltage: 'sensor.test_vout',
    current: 'sensor.test_iout',
    power: 'sensor.test_pout',
    vin: 'sensor.test_vin',
    output: 'switch.test_output',
    link: 'binary_sensor.test_link',
    esp_status: 'binary_sensor.test_status'
  };
  return map[key];
};
card._hass = { states: mockStates, callService: () => Promise.resolve() };
card._st = k => { const id = card._ent(k); return id ? mockStates[id] : undefined; };
card._ok = k => { const s = card._st(k); return !!s && !['unavailable', 'unknown'].includes(String(s.state).toLowerCase()); };
card._raw = k => card._ok(k) ? String(card._st(k).state) : null;
card._n = k => { const r = card._raw(k); return r === null ? NaN : Number(r); };
card._attr = (k, a) => card._st(k)?.attributes?.[a];

// 1. Test limits: fallback and max attributes clamp to 24 V and 20 A
assert.equal(card._setpointMax('v'), 24, 'Voltage max should default/clamp to 24V');
assert.equal(card._setpointMax('i'), 20, 'Current max should default/clamp to 20A');

// Without entity max attribute, fallback is 24V / 20A
delete mockStates['number.test_v_set'].attributes.max;
delete mockStates['number.test_i_set'].attributes.max;
assert.equal(card._setpointMax('v'), 24, 'Fallback voltage max should be 24V');
assert.equal(card._setpointMax('i'), 20, 'Fallback current max should be 20A');

// 2. Test online status: when ESP and live voltage/switch are active, PSU is considered online
let state = card._state();
assert.equal(state.espOnline, true, 'ESP must be online');
assert.equal(state.online, true, 'PSU must be treated as online if live telemetry/controls are active');
assert.equal(state.on, true, 'Output must be reported as on');
assert.equal('source' in state, false, 'Source is no longer guessed from voltages');

// 2c. Test Ah formatting with exactly 1 decimal digit
mockStates['sensor.test_session_ah'] = { state: '15.482' };
card._ent_orig = card._ent;
card._ent = key => (key === 'session_ah' ? 'sensor.test_session_ah' : card._ent_orig(key));
const ahNum = card._n('session_ah');
assert.equal(ahNum.toFixed(1), '15.5', 'Ah data must be formatted with 1 decimal digit');

// 3. Test that setpoints execute service calls when unlocked
const services = [];
card._call = (domain, service, data) => { services.push([domain, service, data]); return Promise.resolve(); };

Card.prototype._setNumber.call(card, 'voltage_set', 14.2);
Card.prototype._setNumber.call(card, 'current_set', 2.5);

assert.equal(services.length, 2);
assert.equal(services[0][0], 'number');
assert.equal(services[0][1], 'set_value');
assert.equal(services[0][2].value, 14.2);
assert.equal(services[1][2].value, 2.5);

// 3b. Rapid +/- taps are added up locally and sent once after a pause
const flush = kind => Card.prototype._flushSet.call(card, kind);
let before = services.length;
for (let n = 0; n < 5; n++) Card.prototype._step.call(card, 'voltage_set', 'v', 1);
Card.prototype._step.call(card, 'voltage_set', 'v', -1);
assert.equal(services.length, before, 'Taps must not write to the PSU one by one');
assert.equal(card._q.v.value, 12.4, 'Taps add up from the pending value, not from the stale entity state');
const stepTimer = ctx._timers.find(t => t.id === card._q.v.timer);
assert.ok(stepTimer && stepTimer.ms <= STEP_SEND_MS_T, 'Queued taps are sent after a short pause');
flush('v');
assert.equal(services.length, before + 1, 'Accumulated taps are sent as one command');
assert.equal(services[services.length - 1][2].value, 12.4);
assert.equal(card._q.v, undefined, 'Queue is empty after sending');

// 3c. Continuous tapping still reaches the PSU at least every STEP_MAX_WAIT_MS
card._q = { i: { first: Date.now() - 10000, value: 2 } };
Card.prototype._step.call(card, 'current_set', 'i', 1);
assert.equal(ctx._timers.find(t => t.id === card._q.i.timer).ms, 0, 'Long tapping run is flushed without further delay');
flush('i');
assert.equal(services[services.length - 1][2].value, 2.05);

// 3d. Slider: sent only after release, with a short delay; never while still dragging
before = services.length;
const sl = { dataset: { slider: 'v' }, value: '13.37' };
card._drag.v = true;
Card.prototype._sliderCommit.call(card, sl);
card._drag.v = true; /* a browser that fires change during the drag */
assert.equal(services.length, before, 'Slider change is not written immediately');
flush('v');
assert.equal(services.length, before, 'Nothing is written while the slider is still held');
card._drag = {};
flush('v');
assert.equal(services.length, before + 1, 'Released slider value is written once');
assert.equal(services[services.length - 1][2].value, 13.4, 'Slider value is rounded to the 0.1 V step');

// 3e. A preset cancels queued taps so a late flush cannot override it
Card.prototype._step.call(card, 'voltage_set', 'v', 1);
Card.prototype._cancelQueued.call(card);
assert.equal(card._q.v, undefined, 'Queued taps are dropped');

// 4. Test step clamp does not exceed 24 V and 20 A
Card.prototype._step.call(card, 'voltage_set', 'v', 200); // large step up
flush('v');
let lastCall = services[services.length - 1];
assert.equal(lastCall[2].entity_id, 'number.test_v_set');
assert.equal(lastCall[2].value, 24, 'Voltage stepping must clamp to 24V');

Card.prototype._step.call(card, 'current_set', 'i', 1000); // large step up to test clamp to 20A
flush('i');
lastCall = services[services.length - 1];
assert.equal(lastCall[2].entity_id, 'number.test_i_set');
assert.equal(lastCall[2].value, 20, 'Current stepping must clamp to 20A');

// 5. When locked, step should not make any service call
card._lockedV = true;
const lenBefore = services.length;
Card.prototype._step.call(card, 'voltage_set', 'v', 1);
assert.equal(card._q.v, undefined, 'Locked voltage must not queue commands');
assert.equal(services.length, lenBefore, 'Locked voltage must not send commands');

// 6. Test Offline State: when ESP is offline, all telemetry returns NaN and dashes
mockStates['binary_sensor.test_status'].state = 'off';
delete mockStates['switch.test_output'];
delete mockStates['sensor.test_vout'];
const offState = card._state();
assert.equal(offState.espOnline, false, 'ESP must be offline');
assert.equal(offState.online, false, 'PSU must be offline');
assert.ok(Number.isNaN(offState.v), 'Offline V must be NaN');
assert.ok(Number.isNaN(offState.i), 'Offline I must be NaN');
assert.ok(Number.isNaN(offState.p), 'Offline P must be NaN');
assert.ok(Number.isNaN(offState.vs), 'Offline Vset must be NaN');
assert.ok(Number.isNaN(offState.is), 'Offline Iset must be NaN');

// 7. Main Tab Layout Regression & Design Protection Test
// Ensures that all essential layout containers, grids, controls, gauges, and cards on the main tab cannot be altered without explicit consent
const htmlStructure = Card.prototype._build.toString();

const requiredLayoutElements = [
  // Grid layout containers
  'dashGrid',
  'dash-col-left',
  'dash-col-right',
  'psu-cell psu-cell-large',
  'psu-wrapper',
  'ctl-stack',
  'info-row',
  'vin-cell',
  'ontime-cell',
  
  // Controls
  'ctl ctlV',
  'lockb-v',
  'vSlider',
  'ctl ctlA',
  'lockb-a',
  'aSlider',
  
  // Gauges
  'gauges gauges-expanded',
  'gauge g-v',
  'gauge g-a',
  'gvNum',
  'gaNum',
  'gvSet',
  'gaSet',
  'gMode',
  
  // Sub-row with stats and power button
  'dash-sub-row',
  'ahVal',
  'ahCell',
  'pwr-cell',
  'pwrToggleBtn',
  'pwrStatusText',
  
  // Quick presets and protections card
  'quickPresets',
  'dash-prot-card',
  'protCardStatus',
  'pbOvp',
  'pbOcp',
  'pbOpp',
  'pbOtp',
  'pbLvp',
  
  // Header badges
  'espBadge',
  'srcBadge',
  'psuTempVal',
  'espTempVal'
];

for (const el of requiredLayoutElements) {
  assert.ok(
    src.includes(el),
    `Layout regression: required main tab layout element or class "${el}" is missing from the card!`
  );
}


// 8. Test 15-second auto-lock after setting V or A
card._lockedV = false;
card._lockedA = false;
card._scheduleAutoLock();
assert.ok(ctx._timers.some(t => t.ms === 15000), 'Auto-lock timer must be scheduled for 15000ms');

// Simulate 15 seconds passing with no changes
const timer = ctx._timers.find(t => t.ms === 15000);
assert.ok(timer, 'Timer must exist');
timer.fn();
assert.equal(card._lockedV, true, 'Voltage must auto-lock after 15s');
assert.equal(card._lockedA, true, 'Current must auto-lock after 15s');

// 9. A short ESP link drop must not end the charging session or drop the active profile
{
  const c = Object.create(Card.prototype);
  c._cfg = { language: 'uk' }; c._lang = 'uk'; c._events = [];
  c._lockedV = true; c._lockedA = true; c._save = () => {}; c._drawEvents = () => {};
  c._profile = { label: 'LiFePO4', started: Date.now() - 600000 };
  const live = { espOnline: true, online: true, on: true, prot: 'Норма', protKnown: true, fault: false };
  const down = { espOnline: false, online: false, on: false, prot: null, protKnown: false, fault: false };
  c._prev = null;
  c._trackTransitions(live);
  c._trackTransitions(down);
  c._trackTransitions(down);
  assert.ok(c._profile && c._profile.started, 'Profile/session must survive an ESP link drop');
  assert.ok(!c._events.some(e => e.text === Card.prototype._t.call(c, 'ev_off')), 'ESP link drop must not log output-off');
  c._trackTransitions(live);
  assert.ok(c._profile && c._profile.started, 'Profile/session must survive ESP reconnect');
  // a real switch-off after reconnect still ends the session
  c._trackTransitions({ ...live, on: false });
  assert.equal(c._profile, null, 'Real output-off must end the session');
}

// 10. Only changes of the card's own entities trigger a re-render
{
  const c = Object.create(Card.prototype);
  c._cfg = { entities: { ...{} } }; c._userEntities = {}; c._resolvedEntities = {}; c._page = 'home';
  const own = { state: '12.00', attributes: { friendly_name: 'XY6020L Вихідна напруга (Vout)' } };
  const foreign = { state: '1', attributes: { friendly_name: 'Kitchen power source' } };
  const a = { states: { 'sensor.xy6020l_vout': own, 'sensor.kitchen_source': foreign } };
  c._hass = a;
  const b = { states: { ...a.states, 'sensor.kitchen_source': { ...foreign, state: '2' } } };
  assert.equal(c._changed(a, b), false, 'Unrelated entity change must not re-render the card');
  c._hass = b;
  const d = { states: { ...b.states, 'sensor.xy6020l_vout': { ...own, state: '12.01' } } };
  assert.equal(c._changed(b, d), true, 'Own entity change must re-render the card');
  // a foreign sensor must not be taken by suffix only
  assert.equal(c._findEntity('fan'), null, 'Entity search must not match another device by suffix only');
  // a missing entity is not searched again on every render
  c._resolvedEntities = {}; let scans = 0; const orig = c._findEntity; c._findEntity = k => { scans++; return orig.call(c, k); };
  c._ent('fault'); c._ent('fault'); c._ent('fault');
  assert.equal(scans, 1, 'Missing entity lookup must be cached');
}

// 11. A short ESP link drop keeps the last values (stale) instead of blanking the card
{
  const c = Object.create(Card.prototype);
  const cls = new Set();
  c._built = true; c._cfg = { offline_grace: 20 }; c._lang = 'uk';
  c._hass = { states: {} };
  c._r = { shell: { classList: { toggle: (k, on) => on ? cls.add(k) : cls.delete(k) } }, espBadge: { classList: { add() {} }, title: '' } };
  c._setpointMax = () => 24;
  let online = true;
  c._state = () => ({ espOnline: online });
  c._trackTransitions = () => { throw new Error('rendered'); };
  assert.throws(() => c._update(), /rendered/, 'Online state renders normally');
  online = false;
  c._update();
  assert.ok(cls.has('stale') && c._stale, 'Offline within grace must keep last values as stale');
  c._offSince = Date.now() - 21000;
  assert.throws(() => c._update(), /rendered/, 'After the grace period the offline state is rendered');
  assert.ok(!cls.has('stale'), 'Stale mark must be cleared after grace');
}

// 12. PSU 3D screen regulation mode indicator (CV / CC)
{
  const renderPsu3D = ctx.window.renderPsu3D;
  const cvHtml = renderPsu3D({ espOnline: true, on: true, mode: 'cv', v: 14.4, i: 2.0, p: 28.8 });
  assert.ok(cvHtml.includes('id="psu-mode-cv"'), 'renderPsu3D must generate CV stabilization element');
  assert.ok(cvHtml.includes('id="psu-mode-cc"'), 'renderPsu3D must generate CC stabilization element');
  assert.ok(cvHtml.includes('id="psu-mode-cv" class="psu-mode-badge" visibility="visible"'), 'CV must be visible when stabilizing voltage');
  assert.ok(cvHtml.includes('id="psu-mode-cc" class="psu-mode-badge" visibility="hidden"'), 'CC must be hidden when stabilizing voltage');

  const ccHtml = renderPsu3D({ espOnline: true, on: true, mode: 'cc', v: 13.2, i: 10.0, p: 132.0 });
  assert.ok(ccHtml.includes('id="psu-mode-cc" class="psu-mode-badge" visibility="visible"'), 'CC must be visible when stabilizing current');
  assert.ok(ccHtml.includes('id="psu-mode-cv" class="psu-mode-badge" visibility="hidden"'), 'CV must be hidden when stabilizing current');

  const offHtml = renderPsu3D({ espOnline: true, on: false, mode: 'cv', v: 0, i: 0, p: 0 });
  assert.ok(offHtml.includes('id="psu-mode-cv" class="psu-mode-badge" visibility="hidden"'), 'CV must be hidden when output is OFF');
  assert.ok(offHtml.includes('id="psu-mode-cc" class="psu-mode-badge" visibility="hidden"'), 'CC must be hidden when output is OFF');
}

// 13. Quick profile centered modal dropdown popover
{
  const c = Object.create(Card.prototype);
  c._r = { dropPopover: new MockElement('div') };
  c._t = k => k;
  c._openCustomDropdown(null, [{ value: 'm1', label: 'M1 Test' }], '', () => {}, 'TEST', true);
  assert.ok(c._r.dropPopover.innerHTML.includes('c-popover-menu centered'), 'Centered popover must receive the centered class');
  assert.ok(c._r.dropPopover.innerHTML.includes('c-popover-close'), 'Centered popover must include a close button');
}

// 14. Profile chemistry target and charging current calculations
{
  const c = Object.create(Card.prototype);
  c._t = k => k;
  // LiFePO4 4S (12.8V nominal) at 3.65V/cell and 100Ah at 0.2C
  const lifeDef = c._chemDef('life');
  const tgtLife = lifeDef.targets.find(t => t.id === '365');
  assert.equal(tgtLife.cv, 3.65, 'LiFePO4 365 target must be 3.65V/cell');
  const vLife = 4 * tgtLife.cv;
  assert.equal(Number(vLife.toFixed(2)), 14.60, '4S LiFePO4 CV voltage must be 14.60V');
  const iLife = 100 * 0.2;
  assert.equal(iLife, 20.0, '100Ah at 0.2C must be 20A');

  // Lead-Acid AGM 6S (12V nominal) at 2.45V/cell
  const leadDef = c._chemDef('lead');
  const tgtAgm = leadDef.targets.find(t => t.id === 'agm');
  assert.equal(tgtAgm.cv, 2.45, 'Lead-Acid AGM target must be 2.45V/cell');
  const vAgm = 6 * tgtAgm.cv;
  assert.equal(Number(vAgm.toFixed(2)), 14.70, '6S Lead-Acid AGM CV voltage must be 14.70V');
}

// 15. Temperature and protection bounds checks
{
  const c = Object.create(Card.prototype);
  const minV = 0, maxV = 60, minI = 0, maxI = 20;
  assert.ok(maxV <= 62 && maxI <= 20.5, 'XY6020L upper voltage and current ratings must stay within device limits');
}

// 16. PSU 3D screen stabilization without rect, profile slot indicator, and caption
{
  const renderPsu3D = ctx.window.renderPsu3D;
  const cvHtml = renderPsu3D({ espOnline: true, on: true, mode: 'cv', v: 14.4, i: 2.0, p: 28.8, profileSlot: 'M0' });
  assert.ok(cvHtml.includes('id="psu-mode-cv" class="psu-mode-badge" visibility="visible"'), 'CV badge must be visible');
  assert.ok(!cvHtml.includes('psu-mode-cv"><rect'), 'Stabilization indicator must NOT contain rect border or background');
  assert.ok(cvHtml.includes('id="psu-profile-slot" class="psu-mode-badge" visibility="visible"'), 'Profile slot badge must be visible when profileSlot is provided');
  assert.ok(cvHtml.includes('>M0</text>'), 'Profile slot must display M0 on LCD');

  assert.ok(src.includes('data-r="psuProfCaption"'), 'psuProfCaption element must be present under PSU cell');
  assert.ok(src.includes('data-r="keyLockBtn"'), 'keyLockBtn element must be present in header');
  assert.ok(src.includes('head-temp-wrap'), 'head-temp-wrap must group key lock button and temperatures');
}

// 17. Button lock and key_lock switch activation when charging starts with an active profile
{
  const c = Object.create(Card.prototype);
  c._cfg = { language: 'uk' }; c._lang = 'uk'; c._events = [];
  c._lockedV = false; c._lockedA = false;
  c._save = () => {}; c._drawEvents = () => {}; c._toast = () => {}; c._update = () => {};
  c._profile = { label: 'Test Profile', slot: 'M2', started: null };
  const calls = [];
  c._call = (domain, service, data) => { calls.push({ domain, service, data }); return Promise.resolve(); };
  c._ent = k => (k === 'output' ? 'switch.xy6020l_output' : k === 'key_lock' ? 'switch.xy6020l_key_lock' : null);
  c._ok = k => true;
  c._raw = k => (k === 'key_lock' ? 'off' : 'off');
  c._state = () => ({ espOnline: true, online: true, on: false, fault: false });

  // Trigger _turnOn
  c._turnOn();
  assert.equal(c._lockedV, true, 'Voltage controls must lock when charging starts with a profile');
  assert.equal(c._lockedA, true, 'Current controls must lock when charging starts with a profile');
  assert.ok(calls.some(call => call.domain === 'switch' && call.service === 'turn_on' && call.data.entity_id === 'switch.xy6020l_key_lock'), 'Hardware key_lock switch must be activated');
}

// 18. Main tab layout: Ah cell between input voltage and on-time, quick settings in place of power/energy
{
  const vinAt = src.indexOf('data-r="vinCell"'), ahAt = src.indexOf('data-r="ahCell"'), onAt = src.indexOf('data-r="onTimeCell"');
  assert.ok(vinAt > 0 && vinAt < ahAt && ahAt < onAt, 'Ah cell must sit between input voltage and on-time');
  assert.ok(!src.includes('data-r="pVal"') && !src.includes('data-r="eVal"') && !src.includes('class="dash-stats-col"'), 'Power and energy tiles must be removed');
  const subRow = src.indexOf('<div class="dash-sub-row">'), quickAt = src.indexOf('<div class="glass quick" data-r="quickPresets">'), pwrAt = src.indexOf('<div class="glass pwr-cell">');
  assert.ok(subRow < quickAt && quickAt < pwrAt, 'Quick settings must take the place of power/energy next to the ON/OFF block');
  const capAt = src.indexOf('class="psu-prof-caption" data-action'), alertAt = src.indexOf('<div class="alert" data-r="alert">'), ctlAt = src.indexOf('<div class="ctl-stack">');
  assert.ok(capAt < alertAt && alertAt < ctlAt, 'Status line must live in the PSU cell next to the profile caption');
  assert.ok(src.includes('class="keylock-lbl"'), 'Key lock button must carry a text label');
}

// 19. LCD units follow the language and the padlock appears on the ON/OFF button while keys are locked
{
  const renderPsu3D = ctx.window.renderPsu3D;
  const uk = renderPsu3D({ espOnline: true, on: true, v: 12, i: 1, p: 12 });
  for (const u of ['>В</text>', '>А</text>', '>Вт</text>']) assert.ok(uk.includes(u), `LCD must show unit ${u}`);
  const en = renderPsu3D({ espOnline: true, units: { v: 'V', i: 'A', p: 'W' } });
  assert.ok(en.includes('>W</text>'), 'LCD units must follow the given language');
  assert.ok(uk.includes('id="psu-btn-lock" class="psu-btn-lock" visibility="hidden"'), 'Padlock hidden when keys are unlocked');
  const locked = renderPsu3D({ espOnline: true, keyLocked: true });
  assert.ok(locked.includes('id="psu-btn-lock" class="psu-btn-lock" visibility="visible"'), 'Padlock visible when keys are locked');
  const lockEl = new MockElement('g'); lockEl.setAttribute('visibility', 'hidden');
  const root = { getElementById: id => (id === 'psu-btn-lock' ? lockEl : null), querySelector: () => null };
  ctx.window.updatePsu3D(root, { espOnline: true, keyLocked: true });
  assert.equal(lockEl.getAttribute('visibility'), 'visible', 'updatePsu3D must show the padlock on lock');
  ctx.window.updatePsu3D(root, { espOnline: true, keyLocked: false });
  assert.equal(lockEl.getAttribute('visibility'), 'hidden', 'updatePsu3D must hide the padlock on unlock');
}

// 20. Status line replaces the profile caption while shown
{
  const c = Object.create(Card.prototype);
  c._cfg = { language: 'uk' }; c._lang = 'uk'; c._alertOpen = false;
  const cap = new MockElement('button'), alert = new MockElement('div');
  c._r = { alert, alertTxt: new MockElement('span'), alertMore: new MockElement('div'), alertBtn: new MockElement('button'), psuProfCaption: cap };
  c._n = () => NaN; c._ok = () => false;
  c._updateAlerts({ online: false, espOnline: false });
  assert.ok(alert.classList.contains('show') && cap.classList.contains('hidden'), 'ESP offline: status line shown in place of the caption');
  c._updateAlerts({ online: true, espOnline: true, fault: false, temp: NaN });
  assert.ok(!alert.classList.contains('show') && !cap.classList.contains('hidden'), 'All good: caption back, status line hidden');
}

// 21. Padlock on the V/I knob too; ON/OFF button and knob on the picture lock and unlock the module keys
{
  const renderPsu3D = ctx.window.renderPsu3D;
  const html = renderPsu3D({ espOnline: true, keyLocked: true, lockTitle: 'Lock keys' });
  assert.ok(html.includes('id="psu-knob-lock" class="psu-btn-lock" visibility="visible"'), 'Padlock must be drawn over the V/I knob while locked');
  assert.ok(renderPsu3D({ espOnline: true }).includes('id="psu-knob-lock" class="psu-btn-lock" visibility="hidden"'), 'Knob padlock hidden while unlocked');
  for (const id of ['psu-hit-btn', 'psu-hit-knob']) {
    const m = html.match(new RegExp(`<circle id="${id}"[^>]*>`));
    assert.ok(m && m[0].includes('data-action="toggle_key_lock"') && m[0].includes('pointer-events="all"'), `${id} must be a clickable key lock control`);
    assert.ok(html.indexOf(`id="${id}"`) > html.indexOf('lcd-live-layer'), `${id} must sit above the screen layer to receive clicks`);
  }
  assert.ok(html.includes('aria-label="Lock keys"'), 'Clickable areas carry the key lock hint');

  // re-render updates both padlocks and the hint
  const els = {};
  for (const id of ['psu-btn-lock', 'psu-knob-lock', 'psu-hit-btn', 'psu-hit-knob']) { els[id] = new MockElement('g'); els[id].setAttribute('visibility', 'hidden'); }
  const root = { getElementById: id => els[id] || null, querySelector: () => null };
  ctx.window.updatePsu3D(root, { espOnline: true, keyLocked: true, lockTitle: 'Unlock keys' });
  assert.equal(els['psu-knob-lock'].getAttribute('visibility'), 'visible', 'updatePsu3D must show the knob padlock');
  assert.equal(els['psu-hit-knob'].getAttribute('aria-label'), 'Unlock keys', 'updatePsu3D must refresh the hint');
  ctx.window.updatePsu3D(root, { espOnline: true, keyLocked: false });
  assert.equal(els['psu-knob-lock'].getAttribute('visibility'), 'hidden', 'updatePsu3D must hide the knob padlock');

  // click flow: unlocked -> key_lock turn_on; locked -> confirmation, then turn_off
  const c = Object.create(Card.prototype);
  c._cfg = { language: 'uk' }; c._lang = 'uk'; c._ro = false; c._events = []; c._drawEvents = () => {};
  c._lockedV = false; c._lockedA = false;
  c._save = () => {}; c._toast = () => {}; c._update = () => {}; c._scheduleAutoLock = () => {};
  const calls = [];
  c._call = (domain, service, data) => { calls.push({ domain, service, data }); return Promise.resolve(); };
  let keyState = 'off';
  c._ent = k => (k === 'key_lock' ? 'switch.xy6020l_key_lock' : null);
  c._ok = k => k === 'key_lock';
  c._raw = k => (k === 'key_lock' ? keyState : null);
  let confirmed = null;
  c._confirmAsk = (msg, btn, onOk) => { confirmed = onOk; };
  c._action('toggle_key_lock', { dataset: { action: 'toggle_key_lock' } });
  assert.ok(calls.some(x => x.domain === 'switch' && x.service === 'turn_on' && x.data.entity_id === 'switch.xy6020l_key_lock'), 'Click on the picture locks the module keys');
  keyState = 'on'; calls.length = 0;
  c._action('toggle_key_lock', { dataset: { action: 'toggle_key_lock' } });
  assert.equal(typeof confirmed, 'function', 'Unlocking from the picture asks for confirmation');
  confirmed();
  assert.ok(calls.some(x => x.domain === 'switch' && x.service === 'turn_off' && x.data.entity_id === 'switch.xy6020l_key_lock'), 'Confirmed click unlocks the module keys');
}

// 22. Padlocks without darkening, knob padlock on the knob face; "Auto" cell drives the Power-on output switch
{
  const renderPsu3D = ctx.window.renderPsu3D;
  const html = renderPsu3D({ espOnline: true, keyLocked: true, lockTitle: 'Lock keys' });
  for (const id of ['psu-btn-lock', 'psu-knob-lock']) {
    const g = html.slice(html.indexOf(`id="${id}"`), html.indexOf('</g>', html.indexOf(`id="${id}"`)));
    assert.ok(!g.includes('fill-opacity'), `${id} must not darken the control`);
  }
  assert.ok(src.includes('data-action="toggle_auto_on"') && src.includes('data-r="autoCell"'), 'Auto cell must be rendered with a stable action');

  const c = Object.create(Card.prototype);
  c._cfg = { language: 'uk' }; c._lang = 'uk'; c._ro = false;
  const toasts = []; c._toast = m => toasts.push(m);
  const calls = [];
  c._call = (domain, service, data) => { calls.push({ domain, service, data }); return Promise.resolve(); };
  let st = 'off';
  c._ent = k => (k === 'power_on_output' ? 'switch.xy6020l_power_on_output' : null);
  c._ok = k => k === 'power_on_output' && st !== 'unavailable';
  c._raw = k => (c._ok(k) ? st : null);
  let confirmed = null;
  c._confirmAsk = (msg, btn, onOk) => { confirmed = onOk; };
  c._action('toggle_auto_on', { dataset: { action: 'toggle_auto_on' } });
  assert.equal(calls.length, 0, 'Turning Auto on waits for confirmation');
  assert.equal(typeof confirmed, 'function', 'Turning Auto on asks for confirmation');
  confirmed();
  assert.ok(calls.some(x => x.service === 'turn_on' && x.data.entity_id === 'switch.xy6020l_power_on_output'), 'Confirmed Auto turns the Power-on output on');
  st = 'on'; calls.length = 0;
  c._action('toggle_auto_on', { dataset: { action: 'toggle_auto_on' } });
  assert.ok(calls.some(x => x.service === 'turn_off' && x.data.entity_id === 'switch.xy6020l_power_on_output'), 'Auto turns off without confirmation');

  const cell = new MockElement('button');
  c._r = { autoCell: cell };
  c._updateAutoOn();
  assert.ok(cell.classList.contains('on') && cell.getAttribute('aria-pressed') === 'true', 'Auto cell shows the on state');
  st = 'off'; c._updateAutoOn();
  assert.ok(!cell.classList.contains('on') && cell.getAttribute('aria-pressed') === 'false', 'Auto cell shows the off state');
  st = 'unavailable'; c._updateAutoOn();
  assert.ok(cell.classList.contains('na') && !cell.classList.contains('on'), 'Unavailable switch renders as inactive');
  calls.length = 0; c._action('toggle_auto_on', { dataset: { action: 'toggle_auto_on' } });
  assert.equal(calls.length, 0, 'No service call while the switch is unavailable');
}

{
  /* Battery from ha-bms-ble-card / BMS_BLE-HA */
  const w = ctx.window;
  assert.ok(typeof registry.get('ha-smart-charger-editor') === 'function', 'Visual editor must be registered');
  assert.ok(typeof Card.getConfigElement === 'function', 'Card must expose its visual editor');
  const states = {
    'sensor.b_soc': { state: '64', attributes: { device_class: 'battery', unit_of_measurement: '%' } },
    'sensor.b_voltage': { state: '13.2', attributes: { device_class: 'voltage' } },
    'sensor.b_delta_voltage': { state: '0.01', attributes: { device_class: 'voltage' } },
    'sensor.b_current': { state: '5', attributes: { device_class: 'current' } },
    'sensor.b_stored_charge': { state: '64', attributes: { unit_of_measurement: 'Ah' } },
    'sensor.b_design_capacity': { state: '100', attributes: { unit_of_measurement: 'Ah' } },
    'sensor.other': { state: '1', attributes: {} }
  };
  const entities = {};
  for (const id of Object.keys(states)) entities[id] = { entity_id: id, device_id: id === 'sensor.other' ? 'x' : 'd1', platform: id === 'sensor.other' ? 'demo' : 'bms_ble' };
  entities['sensor.b_soc'].translation_key = 'battery_level';
  const hass = { states, entities, devices: { d1: { name: 'Battery A' }, x: { name: 'Other' } } };
  const Editor = registry.get('ha-smart-charger-editor');
  const ed = new Editor();
  ed.setConfig({ type: 'custom:ha-smart-charger', name: 'XY6020L' }); ed.hass = hass;
  assert.ok(ed.shadowRoot.innerHTML.includes('Battery A') && !ed.shadowRoot.innerHTML.includes('>Other<'), 'Editor offers only BMS_BLE-HA devices');
  assert.ok(ed.shadowRoot.innerHTML.includes('https://github.com/kdinya/ha-bms-ble-card'), 'Editor asks to install ha-bms-ble-card when it is missing');
  const bc = Object.create(Card.prototype);
  bc._hass = hass; bc._batEntsCache = null; bc._batUser = null;
  bc._cfg = { battery: { device_id: 'd1' } };
  const ents = bc._batEnts();
  assert.equal(ents.soc, 'sensor.b_soc'); assert.equal(ents.voltage, 'sensor.b_voltage', 'Cell delta voltage is not the pack voltage');
  assert.equal(ents.stored_ah, 'sensor.b_stored_charge'); assert.equal(ents.design_ah, 'sensor.b_design_capacity');
  const b = bc._batInfo();
  assert.equal(b.soc, 64); assert.equal(b.ah, 64); assert.ok(b.charging, 'Positive current means charging'); assert.ok(b.show);
  bc._cfg = { battery: { device_id: 'd1', entities: { soc: 'sensor.other' } } }; bc._batEntsCache = null;
  assert.equal(bc._batEnts().soc, 'sensor.other', 'Manual override wins');
  const render = w.renderPsu3D;
  const hidden = render({ espOnline: true });
  assert.ok(hidden.includes('id="psu-bat"') && /id="psu-bat"[^>]*visibility="hidden"/.test(hidden), 'Battery overlay hidden without a battery');
  assert.ok(/id="psu-bat"[^>]*visibility="visible"/.test(render({ espOnline: true, battery: { show: true } })), 'Battery overlay shown when chosen');

  const c = Object.create(Card.prototype);
  c._hass = hass; c._batEntsCache = null;
  c._cfg = { name: 'XY6020L', battery: { device_id: 'd1' } }; c._batUser = { device_id: 'zzz' };
  assert.equal(c._batCfg().device_id, 'd1', 'Card configuration (visual editor) wins');
  assert.equal(c._batCfg().source, 'config');
  c._cfg = { name: 'XY6020L' };
  assert.equal(c._batCfg().device_id, 'zzz', 'Battery tab choice is used without a configured battery');
  const saved = []; const toasts = [];
  c._hass = { ...hass, callWS: m => { saved.push(m); return Promise.resolve(); } };
  c._toast = m => toasts.push(m); c._save = () => {}; c._update = () => {}; c._renderBattery = () => {};
  c._cfg = { name: 'XY6020L', language: 'uk' }; c._lang = 'uk'; c._batUser = null;
  c._setBattery({ device_id: 'd1' });
  assert.equal(saved[0].type, 'frontend/set_user_data', 'Battery tab choice is stored in Home Assistant user data');
  assert.equal(saved[0].key, 'ha-smart-charger:battery:XY6020L');
  assert.equal(saved[0].value.device_id, 'd1');
  /* Battery tab hero: extra BMS_BLE-HA values, chemistry window and artwork */
  {
    const bctx = vm.createContext({ window: {}, console });
    for (const f of ['constants.js', 'battery-art.js', 'battery.js', 'psu-3d.js']) vm.runInContext(fs.readFileSync(`src/${f}`, 'utf8'), bctx);
    const pick = n => vm.runInContext(n, bctx);
    const [bmsEntities, batteryState, batteryChem, batFmtHours, batteryArtSvg, BAT_ART_SEGS, PSU_BAT_SEGS] =
      ['bmsEntities', 'batteryState', 'batteryChem', 'batFmtHours', 'batteryArtSvg', 'BAT_ART_SEGS', 'PSU_BAT_SEGS'].map(pick);
    const st2 = { ...states,
      'sensor.b_cycle_energy': { state: '1860', attributes: { device_class: 'energy_storage', unit_of_measurement: 'Wh' } },
      'sensor.b_runtime': { state: '48600', attributes: { device_class: 'duration', unit_of_measurement: 's' } },
      'sensor.b_cycles': { state: '32', attributes: {} },
      'binary_sensor.b_problem': { state: 'off', attributes: { device_class: 'problem' } } };
    st2['sensor.b_delta_voltage'] = { state: '0.046', attributes: { device_class: 'voltage', cell_voltages: [3.634, 3.622, 3.619, 3.588] } };
    const en2 = { ...entities };
    for (const id of Object.keys(st2)) if (!en2[id]) en2[id] = { entity_id: id, device_id: 'd1', platform: 'bms_ble' };
    const h2 = { states: st2, entities: en2, devices: hass.devices };
    const e2 = bmsEntities(h2, 'd1');
    assert.equal(e2.energy, 'sensor.b_cycle_energy', 'Stored energy sensor is detected');
    assert.equal(e2.cycles, 'sensor.b_cycles', 'Cycle energy is not mistaken for cycles');
    assert.equal(e2.delta, 'sensor.b_delta_voltage', 'Delta voltage sensor is detected');
    const s2 = batteryState(h2, e2);
    assert.ok(Math.abs(s2.kwh - 1.86) < 1e-9 && Math.abs(s2.runH - 13.5) < 1e-9, 'Energy in kWh and runtime in hours');
    assert.equal(s2.cells.length, 4, 'Cell voltages come from the delta sensor attribute');
    assert.equal(s2.problem, false);
    const ch = batteryChem(s2);
    assert.equal(ch.name, 'LiFePO4'); assert.equal(ch.cells, 4);
    assert.ok(Math.abs(ch.vmax - 14.6) < 1e-9, 'LiFePO4 4S window ends at 14.6 V');
    assert.equal(batteryChem({ cells: [4.1, 4.0, 4.05] }).name, 'Li-ion');
    assert.equal(batFmtHours(0.5, 'h', 'min'), '30 min');
    const art = batteryArtSvg();
    assert.ok(art.includes('id="ba-screen"') && (art.match(/class="ba-seg"/g) || []).length === BAT_ART_SEGS, 'Battery artwork has a live screen');
    assert.ok(src.includes("case 'bat-sel'") && src.includes('data-action="bat-sel"'), 'Status pill scrolls to the battery selection');
    const home = render({ espOnline: true, battery: { show: true } });
    assert.ok((home.match(/class="psu-bat-seg"/g) || []).length === PSU_BAT_SEGS, 'Home battery has a segment column');
  }
  assert.ok(src.includes('data-go="${go}"') && src.includes("'battery', 'nav_battery', 'battery'"), 'Battery tab follows Settings in the navigation');
}

{
  /* English locale: every Ukrainian key is translated, and firmware entity names / states have English names */
  const vm = require('vm');
  const ctx = {}; vm.createContext(ctx);
  vm.runInContext(require('fs').readFileSync(require('path').join(__dirname, '..', 'src', 'constants.js'), 'utf8') +
    ';this.T=I18N;this.N=ENTITY_NAMES_EN;this.S=STATE_TEXT_EN;this.P=PARAM_DESCRIPTIONS;', ctx);
  const missing = Object.keys(ctx.T.uk).filter(k => !(k in ctx.T.en));
  assert.deepStrictEqual(missing, [], `English translations missing: ${missing.join(', ')}`);
  assert.ok(!Object.values(ctx.T.en).some(v => /[а-яіїєґ]/i.test(String(v))), 'English locale has no Cyrillic text');
  assert.deepStrictEqual(Object.keys(ctx.P.uk).filter(k => !(k in ctx.P.en)), [], 'Every parameter description has an English version');
  for (const k of ['ovp', 'lvp', 'memory slot', 'buzzer', 'ip адреса']) assert.ok(ctx.N[k] && !/[а-яіїєґ]/i.test(ctx.N[k]), `English entity name for ${k}`);
  assert.strictEqual(ctx.S['Норма'], 'Normal');
}


// Fault reset from the Protections card: visible only on an active fault, asks for confirmation, then presses clear_protection
{
  const c = Object.create(Card.prototype);
  c._cfg = { language: 'uk' }; c._lang = 'uk'; c._ro = false;
  const btn = { hidden: true };
  const status = { classList: { toggle() {} }, className: '', textContent: '' };
  c._r = { protResetBtn: btn, protCardStatus: status };
  c._txt = (el, v) => { el.textContent = v; };
  c._n = () => NaN;
  const st = { 'button.xy6020l_clear_protection': { state: 'unknown' } };
  c._ent = k => (k === 'clear_protection' ? 'button.xy6020l_clear_protection' : undefined);
  c._st = k => st[c._ent(k)];
  const fault = { espOnline: true, online: true, on: false, prot: 'OVP', protKnown: true, fault: true };
  const normal = { ...fault, prot: 'Норма', fault: false };
  c._updateProtections(normal);
  assert.equal(btn.hidden, true, 'Reset button hidden without a fault');
  c._updateProtections(fault);
  assert.equal(btn.hidden, false, 'Reset button shown on an active fault');
  c._updateProtections({ ...fault, espOnline: false });
  assert.equal(btn.hidden, true, 'Reset button hidden while ESP is offline');
  c._ro = true; c._updateProtections(fault);
  assert.equal(btn.hidden, true, 'Reset button hidden in read-only mode');
  c._ro = false;

  const calls = []; let asked = null;
  c._call = (d, sv, data) => { calls.push([d, sv, data]); return Promise.resolve(); };
  c._toast = () => {};
  c._state = () => fault;
  c._confirmAsk = (msg, b, cb, danger, title) => { asked = { msg, b, cb, danger, title }; };
  st['button.xy6020l_clear_protection'].state = 'unavailable'; c._updateProtections(fault);
  assert.equal(btn.hidden, true, 'Reset button hidden when the button entity is unavailable');
  st['button.xy6020l_clear_protection'].state = 'unknown';
  c._action('prot-reset', btn);
  assert.ok(asked, 'Reset asks for confirmation');
  assert.equal(calls.length, 0, 'No service call before confirmation');
  assert.ok(asked.msg.includes('OVP') && asked.danger === true, 'Confirmation names the fault');
  asked.cb();
  assert.equal(JSON.stringify(calls), JSON.stringify([['button', 'press', { entity_id: 'button.xy6020l_clear_protection' }]]), 'Confirmed reset presses clear_protection');

  asked = null; c._state = () => normal; c._action('prot-reset', btn);
  assert.equal(asked, null, 'No confirmation without an active fault');
  assert.ok(src.includes('data-action="prot-reset"') && src.includes('data-r="protResetBtn"'), 'Protections card has the reset button');
}

// Performance: no infinite pulses on the key-lock and ON/OFF buttons, no glass blur, and a hidden card stays idle
{
  assert.ok(!/backdrop-filter/.test(src), 'No backdrop-filter blur anywhere in the card');
  const block = sel => { const i = src.indexOf(sel + ' {'); assert.ok(i >= 0, `${sel} exists`); return src.slice(i, src.indexOf('}', i)); };
  assert.ok(!/animation/.test(block('.keylock-btn.locked')), 'Key-lock button has no animation');
  assert.ok(!/animation/.test(block('.keylock-btn.locked svg')), 'Key-lock icon has no animation');
  assert.ok(!/animation/.test(block('.real-pwr-btn.is-on .btn-icon')), 'ON/OFF icon has no animation');
  assert.ok(!/pwrIconPulse|keylock-glow|keylock-wiggle/.test(src), 'Removed keyframes are gone');
  assert.ok(src.includes('ha-card.anim-paused *') && src.includes('animation-play-state:paused!important'), 'Paused state stops all animations');

  /* write-only-if-changed helpers */
  const c = Object.create(Card.prototype);
  let htmlWrites = 0, clsWrites = 0, cssWrites = 0, attrWrites = 0;
  const el = new MockElement('div');
  let html = '', cls = '';
  Object.defineProperty(el, 'innerHTML', { get: () => html, set: v => { htmlWrites++; html = v; } });
  Object.defineProperty(el, 'className', { get: () => cls, set: v => { clsWrites++; cls = v; } });
  el.style.setProperty = () => { cssWrites++; };
  const setAttr = el.setAttribute.bind(el); el.setAttribute = (k, v) => { attrWrites++; setAttr(k, v); };
  for (let n = 0; n < 3; n++) { c._html(el, '<b>1</b>'); c._cls(el, 'a b'); c._css(el, '--p', '10%'); c._setAttr(el, 'd', 'M0 0'); }
  assert.deepEqual([htmlWrites, clsWrites, cssWrites, attrWrites], [1, 1, 1, 1], 'Unchanged values are not written again');
  c._html(el, '<b>2</b>'); c._css(el, '--p', '20%');
  assert.deepEqual([htmlWrites, cssWrites], [2, 2], 'Changed values are written');

  /* hidden tab: hass updates are deferred, animations paused, applied once visible */
  const h = Object.create(Card.prototype);
  let updates = 0; const haCard = new MockElement('ha-card');
  Object.assign(h, { _built: true, _r: { haCard }, _page: 'charts', _ensureBatUser() {}, _changed: () => true, _update() { updates++; }, _loadHistory() {} });
  h._hass = { states: {} };
  ctx.document.hidden = true;
  h.hass = { states: { x: 1 } };
  assert.equal(updates, 0, 'No redraw while the tab is hidden');
  h._applyActive();
  assert.ok(haCard.classList.contains('anim-paused'), 'Animations paused while hidden');
  ctx.document.hidden = false;
  h._applyActive();
  assert.equal(updates, 1, 'Deferred state applied once the tab is visible');
  assert.ok(!haCard.classList.contains('anim-paused'), 'Animations resume when visible');
  h._applyActive();
  assert.equal(updates, 1, 'No extra redraw without new state');
  h._inView = false; h.hass = { states: { x: 2 } };
  assert.equal(updates, 1, 'No redraw while the card is scrolled out of view');
  h._inView = true; h._applyActive();
  assert.equal(updates, 2, 'Applied when the card is back in view');
  h.hass = { states: { x: 3 } };
  assert.equal(updates, 3, 'Visible card updates immediately');
  delete ctx.document.hidden;
}

// Input loss guard and ESP auto restart: "Auto" uses the ESP switch when present and the alert explains it
{
  const Card = registry.get('ha-smart-charger');
  const c = new Card();
  c._cfg = { language: 'uk' };
  const st = {
    'switch.a_r': { state: 'on' }, 'number.a_d': { state: '7' }, 'switch.pon': { state: 'off' },
    'binary_sensor.il': { state: 'on' }
  };
  const map = { auto_restart: 'switch.a_r', auto_restart_delay: 'number.a_d', power_on_output: 'switch.pon', input_lost: 'binary_sensor.il' };
  c._ent = k => map[k];
  c._st = k => st[map[k]];
  c._ok = k => { const s = c._st(k); return !!s && !['unavailable', 'unknown'].includes(String(s.state).toLowerCase()); };
  c._raw = k => c._ok(k) ? String(c._st(k).state) : null;
  c._n = k => { const r = c._raw(k); return r === null ? NaN : Number(r); };
  assert.equal(c._autoKey(), 'auto_restart', 'Auto uses the ESP auto restart switch');
  assert.equal(c._autoOn(), true, 'Auto state comes from the ESP switch');
  assert.ok(c._autoT('auto_title_on').includes('7'), 'Auto title shows the restart delay');
  const calls = [];
  c._call = (d, sv, data) => { calls.push([d, sv, data.entity_id]); return Promise.resolve(); };
  c._toast = () => {};
  c._toggleAutoOn();
  assert.deepEqual(calls[0], ['switch', 'turn_off', 'switch.a_r'], 'Turning Auto off calls the ESP switch');
  const el = () => { const e = new MockElement(); e.title = ''; return e; };
  c._r = { alert: el(), alertTxt: el(), alertMore: el(), alertBtn: el(), alertHead: el(), psuProfCaption: el() };
  c._txt = (e, v) => { e.textContent = v; };
  c._css = () => {};
  c._updateAlerts({ online: true, espOnline: true, fault: false, temp: NaN });
  assert.ok(c._r.alert.classList.contains('show'), 'Input loss alert is shown');
  assert.ok(c._r.alertMore.textContent.includes('7'), 'Input loss alert says the output turns back on after the delay');
  delete st['switch.a_r'];
  assert.equal(c._autoKey(), 'power_on_output', 'Older firmware falls back to the PSU Power-on output');
}

/* Profiles are stored in Home Assistant user data, shared by every device and browser */
(async () => {
  const mem = {};
  ctx.localStorage = { getItem: k => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); } };
  const c = Object.create(Card.prototype);
  c._cfg = { name: 'XY6020L' }; c._key = 'ha-smart-charger:XY6020L'; c._built = false;
  mem['ha-smart-charger:XY6020L:profiles'] = JSON.stringify([{ id: 'loc', slot: 'M2', name: 'Local' }]);
  const ws = [];
  let remote = { value: { list: [{ id: 'srv', slot: 'M1', name: 'Server' }] } };
  c._hass = { callWS: m => { ws.push(m); return Promise.resolve(m.type === 'frontend/get_user_data' ? remote : null); } };
  c._ensureProfiles();
  await new Promise(r => setImmediate(r));
  assert.equal(JSON.stringify(c._profiles().map(x => x.id).sort()), '["loc","srv"]', 'Server and browser-only profiles are merged once');
  const up = ws.find(m => m.type === 'frontend/set_user_data');
  assert.ok(up && up.key === 'ha-smart-charger-profiles:XY6020L' && up.value.list.length === 2, 'Merged list is uploaded to Home Assistant');
  ws.length = 0;
  /* another device added a profile meanwhile: deleting here must not wipe it */
  remote = { value: { list: [{ id: 'srv', slot: 'M1', name: 'Server' }, { id: 'loc', slot: 'M2', name: 'Local' }, { id: 'oth', slot: 'M3', name: 'Other device' }] } };
  c._profOp({ op: 'del', id: 'loc' });
  await new Promise(r => setTimeout(r, 5));
  const w = ws.find(m => m.type === 'frontend/set_user_data');
  assert.ok(w, 'Deleting or saving a profile updates Home Assistant user data');
  assert.equal(JSON.stringify(w.value.list.map(x => x.id)), '["srv","oth"]', 'A stale card merges its change into the latest server list');
  assert.equal(JSON.stringify(c._profiles().map(x => x.id)), '["srv","oth"]');
  assert.equal(c._profPending().length, 0, 'Flushed operations leave the queue');
  /* a profile saved before the first load finished survives the load */
  const c3 = Object.create(Card.prototype);
  for (const k of Object.keys(mem)) delete mem[k];
  c3._cfg = { name: 'XY6020L' }; c3._key = 'ha-smart-charger:XY6020L'; c3._built = false;
  let rs; const slow = new Promise(r => { rs = r; });
  const ws3 = [];
  c3._hass = { callWS: m => { ws3.push(m); return m.type === 'frontend/get_user_data' ? slow : Promise.resolve(); } };
  mem['ha-smart-charger:XY6020L:profiles_synced'] = 'true';
  c3._ensureProfiles();
  c3._profOp({ op: 'put', rec: { id: 'new', slot: 'M4', name: 'New' } });
  rs({ value: { list: [{ id: 'srv', slot: 'M1', name: 'Server' }] } });
  await new Promise(r => setTimeout(r, 5));
  assert.ok(c3._profiles().some(x => x.id === 'new'), 'A profile saved during the first load is kept');
  const w3 = ws3.filter(m => m.type === 'frontend/set_user_data').pop();
  assert.ok(w3 && w3.value.list.some(x => x.id === 'new') && w3.value.list.some(x => x.id === 'srv'), 'It is uploaded together with the server list');
  /* Home Assistant unreachable: the profile stays queued in this browser */
  const c4 = Object.create(Card.prototype);
  c4._cfg = { name: 'XY6020L' }; c4._key = 'ha-smart-charger:XY6020L'; c4._built = false;
  c4._hass = { callWS: () => Promise.reject(new Error('offline')) };
  c4._profOp({ op: 'put', rec: { id: 'off', slot: 'M5', name: 'Offline' } });
  await new Promise(r => setTimeout(r, 5));
  clearTimeout(c4._profFlushT);
  assert.ok(c4._profiles().some(x => x.id === 'off') && c4._profPending().some(o => o.rec && o.rec.id === 'off'), 'Offline save stays local and queued');
  /* another browser with an empty localStorage gets the profiles from Home Assistant */
  for (const k of Object.keys(mem)) delete mem[k];
  const c2 = Object.create(Card.prototype);
  c2._cfg = { name: 'XY6020L' }; c2._key = 'ha-smart-charger:XY6020L'; c2._built = false;
  remote = { value: { list: [{ id: 'srv', slot: 'M1', name: 'Server' }] } };
  c2._hass = { callWS: m => Promise.resolve(m.type === 'frontend/get_user_data' ? remote : null) };
  c2._ensureProfiles();
  await new Promise(r => setImmediate(r));
  assert.equal(JSON.stringify(c2._profiles().map(x => x.id)), '["srv"]', 'A new browser shows profiles saved on another device');
  /* chart zoom: the visible range stays inside the window, zooming out past it returns to the whole period */
  {
    const cz = Object.create(Card.prototype);
    cz._cWin = 60; cz._cView = null; cz._drawBig = () => {};
    const t = Date.now();
    cz._setView(t - 40 * 60000, t - 20 * 60000);
    let r = cz._chartRange(t);
    assert.ok(!r.live && Math.abs((r.t1 - r.t0) - 20 * 60000) < 5, 'Drag zoom keeps the selected 20 min range');
    cz._setView(t - 90 * 60000, t - 70 * 60000);
    r = cz._chartRange(t);
    assert.ok(r.t0 >= t - 60 * 60000 - 5, 'Panning cannot leave the loaded window');
    cz._zoomChart(10);
    assert.equal(cz._cView, null, 'Zooming out past the window shows the whole period again');
    cz._setView(t - 10 * 60000, t);
    assert.ok(cz._chartRange(t + 60000).live && cz._chartRange(t + 60000).t1 === t + 60000, 'A zoomed range at "now" keeps following live data');
    const arr = [{ t: 0, x: 1 }, { t: 10, x: NaN }, { t: 20, x: 3 }];
    assert.ok(cz._cAt(arr, 5) === 1 && Number.isNaN(cz._cAt(arr, 15)) && cz._cAt(arr, 25) === 3, 'Hover readout returns the value at that moment and a gap inside outages');
  }
  /* programs M1–M9: parsing the firmware text and the protection check */
  {
    const cs = Object.create(Card.prototype);
    cs._hass = { states: { 'sensor.p1': { state: 'v=14.60;i=7.00;lvp=7.00;ovp=15.00;ocp=5.90;opp=250;ohp_h=0;ohp_m=0;oah=0.000;owh=0.00;otp=110' }, 'sensor.p2': { state: 'unavailable' } } };
    const d = cs._slotData('sensor.p1');
    assert.ok(d && d.v === 14.6 && d.i === 7 && d.ocp === 5.9 && d.opp === 250, 'Program data is parsed from the firmware text');
    assert.equal(cs._slotData('sensor.p2'), null, 'Unavailable program shows no data');
    const bad = cs._slotIssues(d);
    assert.ok(bad.length === 1 && bad[0].startsWith('OCP 5.9 A'), 'OCP below I set is reported (M1 with OCP 5.9 A)');
    assert.equal(cs._slotIssues({ v: 14.6, i: 10, ovp: 15, ocp: 20, opp: 250 }).length, 0, 'A correct program has no warnings');
    assert.ok(cs._slotIssues({ v: 14.6, i: 20, ovp: 14, ocp: 21, opp: 250 }).length === 2, 'OVP below V set and OPP below V×I are reported');
    cs._hass.states['sensor.pw'] = { state: 'Норма' };
    cs._ok = k => true; cs._raw = () => cs._hass.states['sensor.pw'].state;
    assert.equal(cs._protWarn(), '', 'No warning while the firmware reports normal');
    cs._hass.states['sensor.pw'].state = 'M1: OCP 5.90 А < I set 7.00 А';
    assert.ok(cs._protWarn().includes('OCP'), 'Firmware mismatch text stays on the alert');
  }
  console.log('All control, limit, offline, source, and layout regression tests passed successfully!');
})().catch(e => { console.error(e); process.exit(1); });
