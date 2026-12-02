const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const src = fs.readFileSync('dist/ha-smart-charger.js', 'utf8');

class MockHTMLElement {}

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
    createElement() { return {}; }
  },
  setInterval() { return 1; },
  clearInterval() {},
  setTimeout() { return 1; },
  clearTimeout() {},
  window: {},
  console
};
ctx.window = ctx;

vm.createContext(ctx);
vm.runInContext(src, ctx);

const Card = registry.get('ha-smart-charger');
assert.ok(Card, 'Card class must be defined in customElements');

// Basic test with dummy card instance using the prototype methods
const card = Object.create(Card.prototype);
card._cfg = {};
card._events = [];
card._drag = {};
card._hold = {};
card._lockedV = false;
card._lockedA = false;
card._save = () => {};
card._drawEvents = () => {};
card._toast = () => {};

// Mock states
const mockStates = {
  'number.test_v_set': { state: '12.0', attributes: { max: 24 } },
  'number.test_i_set': { state: '2.0', attributes: { max: 20 } },
  'sensor.test_vout': { state: '12.02' },
  'switch.test_output': { state: 'on' },
  'binary_sensor.test_link': { state: 'off' }, // Modbus reported off, but signals are live
  'binary_sensor.test_status': { state: 'on' }
};

card._ent = key => {
  const map = {
    voltage_set: 'number.test_v_set',
    current_set: 'number.test_i_set',
    voltage: 'sensor.test_vout',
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
assert.equal(card._setpointMax('v'), 24, 'Fallback voltage max should be 24V');

// 2. Test online status: when ESP and live voltage/switch are active, PSU is considered online
const state = card._state();
assert.equal(state.espOnline, true, 'ESP must be online');
assert.equal(state.online, true, 'PSU must be treated as online if live telemetry/controls are active');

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

// 4. Test step clamp does not exceed 24 V
Card.prototype._step.call(card, 'voltage_set', 'v', 200); // large step up
const lastCall = services[services.length - 1];
assert.equal(lastCall[2].entity_id, 'number.test_v_set');
assert.equal(lastCall[2].value, 24, 'Voltage stepping must clamp to 24V');

// 5. When locked, step should not make any service call
card._lockedV = true;
const lenBefore = services.length;
Card.prototype._step.call(card, 'voltage_set', 'v', 1);
assert.equal(services.length, lenBefore, 'Locked voltage must not send commands');

console.log('All control, limit and state tests passed successfully!');
