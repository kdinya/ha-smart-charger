// AI NOTICE: Read AGENTS.md before making any changes.
// === Module: src/battery.js ===
/* ------------------------------------------------------------------ */
/*  Battery from ha-bms-ble-card / BMS_BLE-HA                          */
/* ------------------------------------------------------------------ */
/* Batteries are the devices of the BMS_BLE-HA integration (platform "bms_ble") that the
   ha-bms-ble-card plugin shows. The card only reads their Home Assistant entities. */
const BMS_DOMAIN = 'bms_ble';
const BMS_CARD_TAG = 'ha-bms-ble-card';
const BMS_REPO_URL = 'https://github.com/kdinya/ha-bms-ble-card';
/* server-side storage key (frontend/set_user_data): survives plugin reinstall and browser change */
const BAT_STORE_PREFIX = 'ha-smart-charger:battery:';
const BAT_KEYS = ['soc', 'voltage', 'current', 'power', 'charging', 'stored_ah', 'design_ah', 'temperature', 'cycles'];
/* BMS_BLE-HA sensor key (translation_key / last segment of unique_id) -> card key */
const BMS_TKEY = {
  battery_level: 'soc', voltage: 'voltage', current: 'current', power: 'power', battery_charging: 'charging',
  cycle_charge: 'stored_ah', design_capacity: 'design_ah', temperature: 'temperature', cycles: 'cycles'
};
const BAT_IDLE_A = 0.05;

function bmsPluginInstalled() {
  try {
    if (typeof customElements !== 'undefined' && customElements.get && customElements.get(BMS_CARD_TAG)) return true;
  } catch (_) { /* no custom element registry */ }
  const cc = typeof window !== 'undefined' ? window.customCards : null;
  return Array.isArray(cc) && cc.some(c => c && c.type === BMS_CARD_TAG);
}

function bmsDeviceName(hass, id) {
  const d = hass?.devices?.[id];
  return String(d?.name_by_user || d?.name || id || '');
}

/* All devices that have at least one BMS_BLE-HA entity */
function bmsDevices(hass) {
  const reg = hass?.entities;
  if (!reg) return [];
  const ids = new Set();
  for (const e of Object.values(reg)) if (e && e.platform === BMS_DOMAIN && e.device_id) ids.add(e.device_id);
  return [...ids].map(id => ({ id, name: bmsDeviceName(hass, id) })).sort((a, b) => a.name.localeCompare(b.name));
}

/* Entities of one battery: translation_key first, then entity_id words, then device_class.
   Manual overrides (battery.entities in the card config) always win. */
function bmsEntities(hass, devId, overrides) {
  const out = {};
  const reg = hass?.entities || {}, states = hass?.states || {};
  if (devId) {
    const list = Object.values(reg).filter(e => e && e.device_id === devId && e.entity_id && states[e.entity_id])
      .map(e => {
        const st = states[e.entity_id], a = st.attributes || {};
        return {
          id: e.entity_id, dom: e.entity_id.split('.')[0], obj: e.entity_id.split('.').slice(1).join('.').toLowerCase(),
          tk: e.translation_key, dc: a.device_class || e.device_class, unit: String(a.unit_of_measurement || '')
        };
      })
      .sort((a, b) => a.id.localeCompare(b.id));
    const used = new Set();
    const take = (k, e) => { if (e && !out[k]) { out[k] = e.id; used.add(e.id); } };
    const free = e => !used.has(e.id);
    for (const e of list) { const k = BMS_TKEY[e.tk]; if (k) take(k, e); }
    const cellish = o => /cell|delta|max|min/.test(o);
    const rules = [
      ['stored_ah', 'sensor', e => /(cycle|stored)_charge/.test(e.obj)],
      ['design_ah', 'sensor', e => /design/.test(e.obj) && /cap/.test(e.obj)],
      ['cycles', 'sensor', e => /(^|_)cycles?($|_)/.test(e.obj) && !/cap|charge/.test(e.obj)],
      ['charging', 'binary_sensor', e => /charging/.test(e.obj)],
      ['soc', 'sensor', e => e.dc === 'battery'],
      ['voltage', 'sensor', e => e.dc === 'voltage' && !cellish(e.obj)],
      ['current', 'sensor', e => e.dc === 'current'],
      ['power', 'sensor', e => e.dc === 'power'],
      ['temperature', 'sensor', e => e.dc === 'temperature'],
      ['charging', 'binary_sensor', e => e.dc === 'battery_charging'],
      ['stored_ah', 'sensor', e => /^ah$/i.test(e.unit) && !/design/.test(e.obj)]
    ];
    for (const [k, dom, test] of rules) if (!out[k]) take(k, list.find(e => free(e) && e.dom === dom && test(e)));
  }
  const ov = overrides && typeof overrides === 'object' ? overrides : {};
  for (const k of BAT_KEYS) if (typeof ov[k] === 'string' && ov[k]) out[k] = ov[k];
  return out;
}

function bmsNum(hass, id) {
  const s = id ? hass?.states?.[id] : null;
  if (!s || BAD_STATES.includes(String(s.state).toLowerCase())) return NaN;
  const n = Number(s.state);
  return Number.isFinite(n) ? n : NaN;
}

/* Live battery values; every field may be NaN when the BMS does not publish it */
function batteryState(hass, ents) {
  const e = ents || {};
  const socRaw = bmsNum(hass, e.soc);
  const soc = Number.isFinite(socRaw) ? clamp(socRaw, 0, 100) : NaN;
  const v = bmsNum(hass, e.voltage), i = bmsNum(hass, e.current);
  let p = bmsNum(hass, e.power);
  if (!Number.isFinite(p) && Number.isFinite(v) && Number.isFinite(i)) p = v * i;
  const stored = bmsNum(hass, e.stored_ah), design = bmsNum(hass, e.design_ah);
  const ah = Number.isFinite(stored) ? stored : (Number.isFinite(soc) && Number.isFinite(design) ? soc * design / 100 : NaN);
  const chs = e.charging ? String(hass?.states?.[e.charging]?.state || '').toLowerCase() : '';
  const charging = chs === 'on' || (Number.isFinite(i) && i > BAT_IDLE_A);
  const discharging = !charging && Number.isFinite(i) && i < -BAT_IDLE_A;
  return {
    soc, v, i, p, ah, ahTotal: design, charging, discharging,
    temp: bmsNum(hass, e.temperature), cycles: bmsNum(hass, e.cycles),
    available: Number.isFinite(soc) || Number.isFinite(v)
  };
}

function batteryLevel(soc) {
  if (!Number.isFinite(soc)) return 'na';
  return soc <= 20 ? 'low' : soc <= 50 ? 'mid' : 'ok';
}

async function batLoadUser(hass, key) {
  if (!hass?.callWS) return null;
  try {
    const r = await hass.callWS({ type: 'frontend/get_user_data', key });
    return r && r.value && typeof r.value === 'object' ? r.value : null;
  } catch (_) { return null; }
}

function batSaveUser(hass, key, value) {
  if (!hass?.callWS) return Promise.reject(new Error('no websocket'));
  return hass.callWS({ type: 'frontend/set_user_data', key, value });
}
