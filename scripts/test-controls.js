const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

let bundle = fs.readFileSync('dist/ha-smart-charger.js', 'utf8');
assert.match(bundle, /\}\)\(\);\s*$/, 'bundle should end with the card IIFE');
bundle = bundle.replace(/\}\)\(\);\s*$/, 'globalThis.__TestCard = HaSmartChargerCard;})();');
const sandbox = {
  HTMLElement: class {},
  customElements: { get: () => false, define: () => {} },
  window: {},
  console: { info: () => {} },
  setTimeout,
  clearTimeout,
  Date,
  Math,
  Number,
  String,
  Promise,
};
vm.runInNewContext(bundle, sandbox);
const Card = sandbox.__TestCard;
const card = Object.create(Card.prototype);
const sent = [];
const toasts = [];
card._cfg = {};
card._lockedV = false;
card._lockedA = false;
card._drag = {};
card._state = () => ({ online: false, espOnline: true });
card._t = key => key;
card._toast = message => toasts.push(message);
card._n = key => key === 'voltage_set' ? 12 : 1;
card._attr = (key, attr) => attr === 'max' ? (key === 'voltage_set' ? 60 : 20) : undefined;
card._setNumber = (key, value) => { sent.push([key, value]); return Promise.resolve(true); };

card._step('voltage_set', 'v', 1);
card._step('current_set', 'i', 1);
assert.equal(sent[0][0], 'voltage_set');
assert.equal(sent[0][1], 12.1);
assert.equal(sent[1][0], 'current_set');
assert.equal(sent[1][1], 1.05);
assert.equal(card._setpointMax('v'), 60, 'voltage should use the device-reported maximum');
const services = [];
card._ent = key => `number.test_${key}`;
card._ok = () => true;
card._call = (domain, service, data) => { services.push([domain, service, data]); return Promise.resolve(); };
Card.prototype._setNumber.call(card, 'voltage_set', 14.2);
Card.prototype._setNumber.call(card, 'current_set', 2.5);
assert.equal(services.length, 2);
assert.equal(services[0][0], 'number');
assert.equal(services[0][1], 'set_value');
assert.equal(services[0][2].value, 14.2);
assert.equal(services[1][2].entity_id, 'number.test_current_set');
assert.equal(services[1][2].value, 2.5);

card._lockedV = true;
assert.equal(card._guard('v'), false, 'locked voltage must remain blocked');
card._lockedV = false;
card._lockedA = true;
assert.equal(card._guard('i'), false, 'locked current must remain blocked');
card._lockedA = false;
card._state = () => ({ online: false, espOnline: false });
assert.equal(card._guard('v'), false, 'commands must remain blocked when ESPHome is unavailable');
assert.equal(toasts.length, 3);

const source = fs.readFileSync('src/card.js', 'utf8');
assert.match(source, /const dis = \(kind === 'v' \? this\._lockedV : this\._lockedA\) \|\| !s\.espOnline;/,
  'both controls should be disabled by lock or ESPHome availability, not Modbus telemetry');
const yaml = fs.readFileSync('xy6020l.yaml', 'utf8');
assert.ok(yaml.includes('- platform: template\n    id: i_set_num'), 'current setpoint must be a template number controlled over ESPHome');
const iSet = yaml.slice(yaml.indexOf('id: i_set_num'));
assert.match(iSet, /create_write_single_command\([\s\S]*?0x0001/);
console.log('Control tests passed: unlocked V/A work while Modbus is offline; locks and ESPHome offline still block.');
