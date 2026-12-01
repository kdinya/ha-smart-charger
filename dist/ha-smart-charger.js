/*
 * XY6020L Smart Charger Card
 * A dependency-free Home Assistant Lovelace card.
 */
const CARD_VERSION = '1.0.0';

class HaSmartChargerCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._config = {};
    this._hass = null;
    this._bound = false;
  }

  setConfig(config) {
    if (!config || !config.entities) throw new Error('ha-smart-charger: entities are required');
    this._config = config;
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    this._render();
  }

  getCardSize() { return 8; }
  static getConfigElement() { return document.createElement('ha-smart-charger-card-editor'); }
  static getStubConfig() {
    return {
      type: 'custom:ha-smart-charger',
      name: 'XY6020L',
      entities: {
        voltage: 'sensor.xy6020l_vout', current: 'sensor.xy6020l_iout', power: 'sensor.xy6020l_pout',
        energy: 'sensor.xy6020l_energy_total', voltage_set: 'number.xy6020l_v_set', current_set: 'number.xy6020l_i_set',
        output: 'switch.xy6020l_output', protection: 'text_sensor.xy6020l_protection', mode: 'text_sensor.xy6020l_mode',
        temperature: 'sensor.xy6020l_t_in', link: 'binary_sensor.xy6020l_xy6020l_link',
        soft_start: 'button.xy6020l_soft_start', clear_protection: 'button.xy6020l_clear_protection'
      }
    };
  }

  _state(id) { return id && this._hass?.states?.[id]; }
  _value(id, fallback = '—') { const s = this._state(id); return s && s.state !== 'unknown' && s.state !== 'unavailable' ? s.state : fallback; }
  _num(id) { const n = Number(this._value(id, 'NaN')); return Number.isFinite(n) ? n : 0; }
  _unit(id, fallback) { return this._state(id)?.attributes?.unit_of_measurement || fallback; }
  _entity(name) { return this._config.entities?.[name]; }
  _esc(v) { return String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

  _call(domain, service, data) {
    if (!this._hass) return;
    this._hass.callService(domain, service, data);
  }
  _setNumber(entity, value) { if (entity) this._call('number', 'set_value', { entity_id: entity, value: Number(value) }); }
  _press(entity) { if (entity) this._call('button', 'press', { entity_id: entity }); }

  _render() {
    if (!this._hass || !this._config.entities) return;
    const e = this._config.entities;
    const voltage = this._num(e.voltage), current = this._num(e.current), power = this._num(e.power), energy = this._num(e.energy);
    const vset = this._num(e.voltage_set), iset = this._num(e.current_set);
    const online = this._value(e.link, 'off') === 'on';
    const output = this._value(e.output, 'off') === 'on';
    const fault = this._value(e.protection, 'Норма') !== 'Норма';
    const presets = this._config.presets || [
      { name: '5 V / 1 A', voltage: 5, current: 1 }, { name: '12 V / 1 A', voltage: 12, current: 1 },
      { name: '12 V / 2 A', voltage: 12, current: 2 }, { name: '24 V / 1 A', voltage: 24, current: 1 }
    ];
    const fmt = (n, digits = 2) => Number.isFinite(n) ? n.toFixed(digits) : '—';
    const maxV = Number(this._state(e.voltage_set)?.attributes?.max) || 60;
    const maxI = Number(this._state(e.current_set)?.attributes?.max) || 20;

    this.shadowRoot.innerHTML = `
      <style>
        :host { display:block; --blue:#087eff; --green:#16bd68; --ink:#172b49; --muted:#60708c; --panel:#f1f6fd; font-family:var(--paper-font-body1_-_font-family,Roboto,sans-serif); }
        ha-card { overflow:hidden; border:0; border-radius:28px; background:linear-gradient(135deg,#edf5ff,#dceaff); box-shadow:0 12px 30px rgba(55,110,190,.18); }
        .wrap { padding:18px; } .header { display:grid; grid-template-columns:62px 1fr auto auto; gap:14px; align-items:center; padding:4px 4px 18px; }
        .brand { width:58px;height:58px;border-radius:20px;background:#e6f1ff;display:grid;place-items:center;color:var(--blue);font-size:34px;box-shadow:inset 0 0 20px #fff; }
        h1 { margin:0;color:#13284b;font-size:clamp(22px,4vw,30px);font-weight:850; } .sub { color:var(--muted);font-size:13px;margin-top:3px; }
        .badge,.chip { background:rgba(255,255,255,.7);border-radius:18px;padding:9px 12px;color:#34435e;font-size:13px;white-space:nowrap; }
        .dot { display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:6px;background:#e04450; } .dot.ok {background:#16c866;box-shadow:0 0 9px #16c866;}
        .grid2 { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px; } .grid4 { display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px; }
        .panel { background:rgba(255,255,255,.58);border-radius:24px;padding:18px;box-shadow:0 8px 22px rgba(65,110,170,.10); }
        .metric { min-height:166px;display:flex;flex-direction:column;justify-content:space-between; } .metric .title,.stat .title { color:#213653;font-weight:800;font-size:16px; }
        .metric .value { text-align:center;color:var(--ink);font-weight:850;font-size:clamp(34px,7vw,54px);margin:8px 0; } .metric .value b { color:var(--blue);font-size:21px;vertical-align:middle; }
        .metric.green .value b {color:var(--green);} .setpoint {text-align:center;color:var(--muted);font-size:13px;} .stat {min-height:72px;display:grid;grid-template-columns:38px 1fr;gap:8px;align-items:center;} .stat .ico {font-size:25px;color:var(--blue);}
        .stat.green .ico {color:var(--green);} .stat .value {grid-column:2;color:var(--ink);font-weight:850;font-size:26px;}
        .control {background:rgba(255,255,255,.7);border-radius:20px;padding:13px 15px;} .control label {display:flex;justify-content:space-between;color:#304766;font-weight:750;font-size:14px;margin-bottom:8px;} input[type=range] {width:100%;accent-color:var(--blue);}
        button { border:0;border-radius:18px;padding:14px 9px;font:inherit;font-size:13px;font-weight:800;color:#29415f;background:#e6eef9;cursor:pointer;min-height:54px; } button:hover {filter:brightness(.98);transform:translateY(-1px);} button.primary {background:linear-gradient(135deg,#087eff,#35b6ff);color:white;box-shadow:0 8px 18px rgba(8,126,255,.25);} button.green {background:#e6f5ed;color:#176c43;} button.danger {background:#ffe9eb;color:#a52b39;}
        .actions {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;} .section-title {color:#203452;font-size:17px;font-weight:850;margin:16px 2px 9px;} .shield {display:flex;gap:12px;align-items:center;min-height:72px;} .shield .icon {font-size:34px;color:${fault ? '#e04450' : '#18b968'};} .shield strong {color:${fault ? '#e04450' : '#16a75b'};} .small {color:var(--muted);font-size:12px;line-height:1.5;} .error {color:#a52b39;}
        @media(max-width:650px){.header{grid-template-columns:52px 1fr auto;}.header .chip{display:none;}.grid4{grid-template-columns:repeat(2,minmax(0,1fr));}.wrap{padding:12px;}.metric{min-height:145px;}.metric .value{font-size:38px;}}
      </style>
      <ha-card><div class="wrap">
        <div class="header"><div class="brand">⚡</div><div><h1>${this._esc(this._config.name || 'XY6020L')}</h1><div class="sub">Smart Power Supply · ${this._esc(this._value(e.mode,'CV'))}</div></div><div class="badge"><span class="dot ${online?'ok':''}"></span>${online?'Онлайн':'Немає зв’язку'}<small>ESP32</small></div><div class="chip">🌡 ${this._esc(this._value(e.temperature))} °C</div></div>
        <div class="grid2"><div class="panel metric"><div class="title">⚡ Напруга</div><div class="value">${fmt(voltage)} <b>V</b></div><div class="setpoint">Встановлено: <strong>${fmt(vset)} V</strong></div></div><div class="panel metric green"><div class="title">〽 Струм</div><div class="value">${fmt(current)} <b>A</b></div><div class="setpoint">Встановлено: <strong>${fmt(iset)} A</strong></div></div></div>
        <div class="grid2" style="margin-top:12px"><div class="panel stat"><div class="ico">⚡</div><div class="title">Потужність</div><div class="value">${fmt(power,1)} W</div></div><div class="panel stat green"><div class="ico">🔋</div><div class="title">Енергія</div><div class="value">${fmt(energy,3)} kWh</div></div></div>
        <div class="section-title">Керування</div><div class="grid2"><div class="control"><label>Напруга <strong>${fmt(vset)} V</strong></label><input data-action="vset" type="range" min="0" max="${maxV}" step="0.01" value="${vset}"></div><div class="control"><label>Струм <strong>${fmt(iset)} A</strong></label><input data-action="iset" type="range" min="0" max="${maxI}" step="0.01" value="${iset}"></div></div>
        <div class="actions" style="margin-top:12px"><button class="${output?'primary':''}" data-action="output">${output?'⏻ Вимкнути':'⏻ Увімкнути'}</button><button data-action="soft">📈 Плавний старт</button></div>
        <div class="section-title">Швидкі налаштування</div><div class="grid4">${presets.map((p,i)=>`<button data-preset="${i}">${this._esc(p.name)}</button>`).join('')}</div>
        <div class="grid2" style="margin-top:12px"><div class="panel shield"><div class="icon">🛡</div><div><strong>${fault?'Аварія':'Захисти: норма'}</strong><div class="small ${fault?'error':''}">${this._esc(this._value(e.protection))}</div></div></div><div class="panel shield"><div class="icon" style="color:var(--blue)">✣</div><div><strong>Вентилятор / температура</strong><div class="small">Авто · ${this._esc(this._value(e.temperature))} °C</div></div></div></div>
        <div class="section-title">Дії та діагностика</div><div class="actions"><button data-action="clear">↻ Скинути захист</button><button class="danger" data-action="info">ℹ ${this._esc(this._value(e.mode,'CV/CC'))}</button></div>
      </div></ha-card>`;
    this._wire(e, presets);
  }

  _wire(e, presets) {
    this.shadowRoot.querySelector('[data-action="vset"]')?.addEventListener('change', ev => this._setNumber(e.voltage_set, ev.target.value));
    this.shadowRoot.querySelector('[data-action="iset"]')?.addEventListener('change', ev => this._setNumber(e.current_set, ev.target.value));
    this.shadowRoot.querySelector('[data-action="output"]')?.addEventListener('click', () => this._call('switch', this._value(e.output,'off') === 'on' ? 'turn_off' : 'turn_on', {entity_id:e.output}));
    this.shadowRoot.querySelector('[data-action="soft"]')?.addEventListener('click', () => this._press(e.soft_start));
    this.shadowRoot.querySelector('[data-action="clear"]')?.addEventListener('click', () => this._press(e.clear_protection));
    this.shadowRoot.querySelectorAll('[data-preset]').forEach(btn => btn.addEventListener('click', () => {
      const p = presets[Number(btn.dataset.preset)];
      if (!p) return;
      this._setNumber(e.voltage_set, p.voltage); this._setNumber(e.current_set, p.current);
    }));
  }
}

customElements.define('ha-smart-charger', HaSmartChargerCard);
window.customCards = window.customCards || [];
window.customCards.push({
  type: 'ha-smart-charger',
  name: 'XY6020L Smart Charger Card',
  description: 'Modern dashboard card for XY6020L ESPHome power supplies and chargers',
  preview: true
});
console.info(`%c XY6020L Smart Charger Card ${CARD_VERSION} `, 'color:#fff;background:#087eff;border-radius:4px;padding:3px 7px;');
