/* XY6020L Smart Charger Card — standalone, dependency-free Lovelace card. */
const CARD_VERSION = '2026.12.2 (beta)';

/* ------------------------------------------------------------------ */
/*  Localization                                                       */
/* ------------------------------------------------------------------ */
const I18N = {
  uk: {
    sub: 'Smart Power Supply', online: 'Онлайн', offline: 'Немає зв’язку', auto: 'Авто',
    lock_on: 'Заблоковано', lock_off: 'Розблоковано',
    lock_title_on: 'Зміна напруги та струму заблокована. Натисни, щоб розблокувати.',
    lock_title_off: 'Зміна напруги та струму дозволена. Натисни, щоб заблокувати.',
    nav_home: 'Головна', nav_charts: 'Графіки', nav_profiles: 'Профілі', nav_settings: 'Налаштування',
    nav_log: 'Журнал', nav_about: 'Про пристрій', nav_soon: 'Розділ у розробці',
    voltage: 'Напруга', current: 'Струм', power: 'Потужність', energy: 'Енергія', set: 'Встановлено',
    v: 'В', a: 'А', w: 'Вт', wh: 'Вт·г', kwh: 'кВт·г',
    on_btn: 'Увімкнути', off_btn: 'Вимкнути', soft: 'Плавний старт',
    quick: 'Швидкі налаштування:', charge_life: 'Зарядка LiFePO4', charge_lead: 'Зарядка свинцевої АКБ',
    tab_chart: 'Графік', tab_stats: 'Статистика', tab_events: 'Події',
    protections: 'Захисти', more_prot: 'Ще захисти', fan: 'Вентилятор',
    prot_ok: 'Усі захисти в нормі', prot_unknown: 'Стан захисту невідомий', reset_prot: 'Скинути захист',
    off_label: 'вимк.', not_set: 'не налаштовано',
    toast_locked: 'Зміни заблоковано — розблокуй замок у шапці',
    toast_offline: 'Немає зв’язку з БЖ', toast_fault: 'Спершу усунь аварію та скинь захист',
    toast_preset: 'Встановлено {v} В / {i} А', toast_nav: 'Розділ у розробці',
    toast_err: 'Не вдалося виконати команду',
    st_vmax: 'Макс. напруга', st_imax: 'Макс. струм', st_pmax: 'Макс. потужність',
    st_pavg: 'Середня потужність', st_wh: 'Енергія у вікні', st_win: 'Вікно, хв',
    no_events: 'Подій ще немає',
    ev_on: 'Вихід увімкнено', ev_off: 'Вихід вимкнено', ev_fault: 'Захист: {x}', ev_clear: 'Захист скинуто',
    ev_link_lost: 'Втрачено зв’язок з БЖ', ev_link_ok: 'Зв’язок з БЖ відновлено',
    ev_profile: 'Профіль записано: {x}', ev_charge_end: 'Заряджання завершено або зупинено',
    ev_lock_on: 'Зміни V/A заблоковано', ev_lock_off: 'Зміни V/A розблоковано',
    alert_offline: 'Немає зв’язку з БЖ. Вихід може залишатися увімкненим — захисти працюють у БЖ та ESPHome.',
    alert_fault: 'Спрацював захист: {x}', alert_hot: 'Висока температура БЖ: {x} °C',
    chg_title: 'Заряджання', stage_cc: 'CC', stage_cv: 'CV', elapsed: 'Час', capacity: 'Ємність',
    pm_title: 'Профіль заряджання', pm_chem_life: 'LiFePO4', pm_chem_lead: 'Свинцева АКБ',
    pm_cfg: 'Конфігурація', pm_target: 'Напруга заряду', pm_ah: 'Ємність АКБ, Ач', pm_rate: 'Струм заряду',
    pm_params: 'Параметри, що будуть записані', pm_checks: 'Перевірки перед запуском',
    pm_c_link: 'Є зв’язок з БЖ', pm_c_off: 'Вихід вимкнений', pm_c_fault: 'Немає активного захисту',
    pm_c_ent: 'Доступні напруга, струм, OVP та OCP', pm_c_temp: 'Температура БЖ у нормі',
    pm_c_range: 'Параметри в межах діапазону БЖ', pm_c_ah: 'Вказана ємність АКБ',
    pm_confirm: 'Підтверджую: полярність, BMS і запобіжник перевірені, заряджання відбувається під наглядом.',
    pm_hw: 'Картка не є апаратним захистом. Покладайся на OVP/OCP/OTP блока живлення, BMS і запобіжник.',
    cancel: 'Скасувати', apply: 'Застосувати', apply_on: 'Застосувати та увімкнути',
    applying: 'Запис параметрів…', verified: 'Параметри записано й перевірено', mismatch: 'Розбіжність після запису',
    failed: 'Помилка запису', skipped: 'Не налаштовано (пропущено)', clipped: 'Струм обмежено діапазоном БЖ',
    p_v: 'Напруга', p_i: 'Струм', p_ovp: 'OVP', p_ocp: 'OCP', p_otp: 'OTP', p_oah: 'OAH', p_ohp: 'OHP',
    p_cut: 'Відсічка', p_cut_val: '{i} А / {s} с', hours: 'год', min: 'хв',
    lead_agm: 'AGM / VRLA', lead_gel: 'Gel', lead_flood: 'Рідкий електроліт',
    lead_12: '12 В · 6 комірок', lead_24: '24 В · 12 комірок', cell: 'на комірку'
  },
  en: {
    sub: 'Smart Power Supply', online: 'Online', offline: 'No link', auto: 'Auto',
    lock_on: 'Locked', lock_off: 'Unlocked',
    lock_title_on: 'Voltage and current changes are locked. Tap to unlock.',
    lock_title_off: 'Voltage and current changes are allowed. Tap to lock.',
    nav_home: 'Home', nav_charts: 'Charts', nav_profiles: 'Profiles', nav_settings: 'Settings',
    nav_log: 'Log', nav_about: 'About', nav_soon: 'Section in progress',
    voltage: 'Voltage', current: 'Current', power: 'Power', energy: 'Energy', set: 'Set',
    v: 'V', a: 'A', w: 'W', wh: 'Wh', kwh: 'kWh',
    on_btn: 'Turn on', off_btn: 'Turn off', soft: 'Soft start',
    quick: 'Quick settings:', charge_life: 'LiFePO4 charge', charge_lead: 'Lead-acid charge',
    tab_chart: 'Chart', tab_stats: 'Statistics', tab_events: 'Events',
    protections: 'Protections', more_prot: 'More protections', fan: 'Fan',
    prot_ok: 'All protections normal', prot_unknown: 'Protection state unknown', reset_prot: 'Reset protection',
    off_label: 'off', not_set: 'not configured',
    toast_locked: 'Changes are locked — unlock with the padlock in the header',
    toast_offline: 'No link to the power supply', toast_fault: 'Clear the fault and reset protection first',
    toast_preset: 'Set {v} V / {i} A', toast_nav: 'Section in progress',
    toast_err: 'Command failed',
    st_vmax: 'Max voltage', st_imax: 'Max current', st_pmax: 'Max power',
    st_pavg: 'Average power', st_wh: 'Energy in window', st_win: 'Window, min',
    no_events: 'No events yet',
    ev_on: 'Output on', ev_off: 'Output off', ev_fault: 'Protection: {x}', ev_clear: 'Protection cleared',
    ev_link_lost: 'Lost link to the power supply', ev_link_ok: 'Link restored',
    ev_profile: 'Profile written: {x}', ev_charge_end: 'Charging finished or stopped',
    ev_lock_on: 'V/A changes locked', ev_lock_off: 'V/A changes unlocked',
    alert_offline: 'No link to the power supply. Output may stay on — protections run in the PSU and ESPHome.',
    alert_fault: 'Protection tripped: {x}', alert_hot: 'High PSU temperature: {x} °C',
    chg_title: 'Charging', stage_cc: 'CC', stage_cv: 'CV', elapsed: 'Time', capacity: 'Capacity',
    pm_title: 'Charging profile', pm_chem_life: 'LiFePO4', pm_chem_lead: 'Lead-acid',
    pm_cfg: 'Configuration', pm_target: 'Charge voltage', pm_ah: 'Battery capacity, Ah', pm_rate: 'Charge current',
    pm_params: 'Parameters to be written', pm_checks: 'Pre-start checks',
    pm_c_link: 'Link to the PSU is up', pm_c_off: 'Output is off', pm_c_fault: 'No active protection',
    pm_c_ent: 'Voltage, current, OVP and OCP are available', pm_c_temp: 'PSU temperature is normal',
    pm_c_range: 'Values are within the PSU range', pm_c_ah: 'Battery capacity entered',
    pm_confirm: 'I confirm polarity, BMS and fuse are checked and charging is supervised.',
    pm_hw: 'This card is not a hardware safety layer. Rely on PSU OVP/OCP/OTP, the BMS and a fuse.',
    cancel: 'Cancel', apply: 'Apply', apply_on: 'Apply and turn on',
    applying: 'Writing parameters…', verified: 'Parameters written and verified', mismatch: 'Mismatch after writing',
    failed: 'Write failed', skipped: 'Not configured (skipped)', clipped: 'Current limited to PSU range',
    p_v: 'Voltage', p_i: 'Current', p_ovp: 'OVP', p_ocp: 'OCP', p_otp: 'OTP', p_oah: 'OAH', p_ohp: 'OHP',
    p_cut: 'Cut-off', p_cut_val: '{i} A / {s} s', hours: 'h', min: 'min',
    lead_agm: 'AGM / VRLA', lead_gel: 'Gel', lead_flood: 'Flooded',
    lead_12: '12 V · 6 cells', lead_24: '24 V · 12 cells', cell: 'per cell'
  }
};

/* ------------------------------------------------------------------ */
/*  Defaults                                                           */
/* ------------------------------------------------------------------ */
const DEFAULT_ENTITIES = {
  voltage: 'sensor.xy6020l_vout', current: 'sensor.xy6020l_iout', power: 'sensor.xy6020l_pout',
  energy: 'sensor.xy6020l_energy_total', voltage_set: 'number.xy6020l_v_set', current_set: 'number.xy6020l_i_set',
  output: 'switch.xy6020l_output', protection: 'sensor.xy6020l_protection', mode: 'sensor.xy6020l_mode',
  temperature: 'sensor.xy6020l_t_in', link: 'binary_sensor.xy6020l_xy6020l_link',
  soft_start: 'button.xy6020l_soft_start', clear_protection: 'button.xy6020l_clear_protection',
  wifi: 'sensor.xy6020l_wifi_signal', fan: null,
  ovp: 'number.xy6020l_ovp', ocp: 'number.xy6020l_ocp', otp: 'number.xy6020l_otp', opp: 'number.xy6020l_opp',
  oah: 'number.xy6020l_oah', ohp_h: 'number.xy6020l_ohp_h', ohp_m: 'number.xy6020l_ohp_m',
  cutoff_enable: 'switch.xy6020l_cutoff', cutoff_current: 'number.xy6020l_cutoff_current',
  cutoff_delay: 'number.xy6020l_cutoff_delay', session_ah: 'sensor.xy6020l_session_ah',
  session_wh: 'sensor.xy6020l_session_wh'
};

const DEFAULT_PRESETS = [
  { voltage: 5, currentValue: 1 }, { voltage: 12, currentValue: 1 },
  { voltage: 12, currentValue: 2 }, { voltage: 24, currentValue: 1 }
];

/* Charging profiles only describe values to write into ESPHome entities. */
const PROFILES = {
  life: {
    configs: [{ id: '4s', cells: 4, label: '4S · 12.8 V' }, { id: '8s', cells: 8, label: '8S · 25.6 V' },
              { id: '16s', cells: 16, label: '16S · 51.2 V' }],
    targets: [{ id: '350', cv: 3.50 }, { id: '360', cv: 3.60 }, { id: '365', cv: 3.65 }],
    defTarget: '360', rates: [0.1, 0.2, 0.3], defRate: 0.2,
    ahLimit: 1.1, timeFactor: 1.3, cutoffC: 0.05
  },
  lead: {
    configs: [{ id: '12', cells: 6, key: 'lead_12' }, { id: '24', cells: 12, key: 'lead_24' }],
    targets: [{ id: 'agm', cv: 2.40, key: 'lead_agm' }, { id: 'gel', cv: 2.35, key: 'lead_gel' },
              { id: 'flood', cv: 2.45, key: 'lead_flood' }],
    defTarget: 'agm', rates: [0.05, 0.1, 0.15], defRate: 0.1,
    ahLimit: 1.3, timeFactor: 1.5, cutoffC: 0.03
  }
};
const OTP_LIMIT = 60;
const ARC_LEN = 106 * (Math.PI * 4 / 3); /* gauge radius × 240° */

/* ------------------------------------------------------------------ */
/*  Icons (inline SVG, stroke = currentColor)                          */
/* ------------------------------------------------------------------ */
const ICON = {
  bolt: '<svg viewBox="0 0 24 24"><path d="M13.5 2 5 13.5h6L10 22l9-12h-6z" fill="currentColor"/></svg>',
  home: '<svg viewBox="0 0 24 24"><path d="M3.5 11.2 12 3.6l8.5 7.6V20a1 1 0 0 1-1 1H15v-6H9v6H4.5a1 1 0 0 1-1-1z" fill="currentColor"/></svg>',
  chart: '<svg viewBox="0 0 24 24"><path d="M4 4v16h16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 17v-5M12 17V8M16 17v-8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
  profiles: '<svg viewBox="0 0 24 24"><rect x="3.5" y="4" width="17" height="16" rx="3" fill="currentColor"/><path d="M7 9h10M7 12.5h10M7 16h6" stroke="#2b3556" stroke-width="1.6" stroke-linecap="round"/></svg>',
  gear: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7.2" fill="none" stroke="currentColor" stroke-width="3.2" stroke-dasharray="3.1 2.9"/><circle cx="12" cy="12" r="6.2" fill="currentColor"/><circle cx="12" cy="12" r="2.6" fill="#2b3556"/></svg>',
  log: '<svg viewBox="0 0 24 24"><rect x="4" y="3.5" width="16" height="17" rx="3" fill="currentColor"/><path d="M8 8.5h8M8 12h8M8 15.5h5" stroke="#2b3556" stroke-width="1.6" stroke-linecap="round"/></svg>',
  info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" fill="currentColor"/><path d="M12 11v6" stroke="#2b3556" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="7.6" r="1.4" fill="#2b3556"/></svg>',
  pulse: '<svg viewBox="0 0 24 24"><path d="M2 12h4l2.5-6 4 12 3-9 1.5 3H22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  battery: '<svg viewBox="0 0 24 24"><rect x="5" y="4.5" width="14" height="17" rx="2.6" fill="none" stroke="currentColor" stroke-width="2"/><rect x="9" y="2" width="6" height="3" rx="1" fill="currentColor"/><path d="m8.6 13 2.4 2.6 4.4-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  calendar: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M8 15h3M13 15h3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="m12 2.8 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.6 6.2 20.7l1.1-6.5L2.6 9.6l6.5-.9z" fill="#ffb21a"/></svg>',
  shield: '<svg viewBox="0 0 24 24"><path d="M12 2.8 4.5 5.6v5.7c0 4.6 3.1 8.5 7.5 9.9 4.4-1.4 7.5-5.3 7.5-9.9V5.6z" fill="currentColor"/><path d="m8.6 12 2.5 2.6 4.4-5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  thermo: '<svg viewBox="0 0 24 24"><path d="M10 14.2V5a2 2 0 0 1 4 0v9.2a4 4 0 1 1-4 0z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="16.5" r="2" fill="currentColor"/><path d="M12 7v9" stroke="currentColor" stroke-width="2"/></svg>',
  fanmini: '<svg viewBox="-12 -12 24 24"><g fill="currentColor"><path id="b" d="M0-1.5C1.5-8 6-10 8-7 8.5-4 4-2 1.2-1z"/><use href="#b" transform="rotate(120)"/><use href="#b" transform="rotate(240)"/></g><circle r="1.9" fill="#fff"/></svg>',
  lock: '<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2.6" fill="currentColor"/><path d="M8.2 10.5V8a3.8 3.8 0 0 1 7.6 0v2.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  unlock: '<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2.6" fill="currentColor"/><path d="M8.2 10.5V8a3.8 3.8 0 0 1 7.2-1.7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  power: '<svg viewBox="0 0 24 24"><path d="M12 3v8.5" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/><path d="M6.6 7.4a8 8 0 1 0 10.8 0" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/></svg>',
  stop: '<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2.6" fill="currentColor"/></svg>',
  check: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="m7 12.4 3.4 3.4L17 8.8" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  cross: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="m8 8 8 8M16 8l-8 8" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>',
  dash: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="M7.5 12h9" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>',
  minus: '<svg viewBox="0 0 24 24"><path d="M6 12h12" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M6 12h12M12 6v12" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>'
};

const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const BAD_STATES = ['unknown', 'unavailable', 'none', ''];

/* ------------------------------------------------------------------ */
/*  PSU illustration (inline SVG). Display shows live values.          */
/* ------------------------------------------------------------------ */
function psuSvg() {
  const top = x => 82 - (36 / 106) * (x - 6);
  const bot = x => 244 + (44 / 106) * (x - 6);
  let vents = '';
  for (let k = 0; k < 13; k++) {
    const f = 0.12 + k * 0.064;
    const y1 = top(58) + f * (bot(58) - top(58));
    const y2 = top(102) + f * (bot(102) - top(102));
    vents += `<line x1="58" y1="${y1.toFixed(1)}" x2="102" y2="${y2.toFixed(1)}"/>`;
  }
  return `
<svg class="psu" viewBox="0 0 450 312" role="img" aria-label="XY6020L">
  <defs>
    <linearGradient id="gFront" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#e3e6eb"/><stop offset=".05" stop-color="#c4c9d1"/>
      <stop offset=".55" stop-color="#a6acb6"/><stop offset="1" stop-color="#8b919b"/>
    </linearGradient>
    <linearGradient id="gBrush" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/>
      <stop offset="1" stop-color="#fff" stop-opacity=".12"/>
    </linearGradient>
    <linearGradient id="gSide" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#5d636d"/><stop offset="1" stop-color="#8c929c"/>
    </linearGradient>
    <linearGradient id="gBezel" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2a2d34"/><stop offset="1" stop-color="#0d0f13"/>
    </linearGradient>
    <linearGradient id="gGlass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="gKnobRing" cx=".35" cy=".3" r=".95">
      <stop offset="0" stop-color="#cfd3da"/><stop offset="1" stop-color="#5b616b"/>
    </radialGradient>
    <radialGradient id="gKnob" cx=".32" cy=".26" r=".95">
      <stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#c3c8d0"/><stop offset="1" stop-color="#737984"/>
    </radialGradient>
    <radialGradient id="gBtn" cx=".5" cy=".4" r=".7">
      <stop offset="0" stop-color="#48b8ff"/><stop offset="1" stop-color="#0a56e8"/>
    </radialGradient>
    <radialGradient id="gBlack" cx=".4" cy=".35" r=".8">
      <stop offset="0" stop-color="#4a4d54"/><stop offset="1" stop-color="#0a0b0d"/>
    </radialGradient>
    <radialGradient id="gRed" cx=".4" cy=".35" r=".8">
      <stop offset="0" stop-color="#ff6a5c"/><stop offset=".6" stop-color="#d4180c"/><stop offset="1" stop-color="#7d0a03"/>
    </radialGradient>
    <radialGradient id="gChrome" cx=".4" cy=".3" r=".9">
      <stop offset="0" stop-color="#f4f5f7"/><stop offset="1" stop-color="#7c828c"/>
    </radialGradient>
    <filter id="fBlur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter>
    <filter id="fGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="1.6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  <ellipse cx="236" cy="298" rx="205" ry="9" fill="#1a2a55" opacity=".22" filter="url(#fBlur)"/>
  <polygon points="6,82 112,46 112,288 6,244" fill="url(#gSide)"/>
  <polygon points="6,82 112,46 112,52 6,90" fill="#fff" opacity=".18"/>
  <ellipse cx="30" cy="165" rx="14" ry="26" fill="#1c1f25"/>
  <ellipse cx="30" cy="165" rx="11" ry="22" fill="none" stroke="#5b616b" stroke-width="1.4"/>
  <ellipse cx="30" cy="165" rx="7" ry="14" fill="none" stroke="#5b616b" stroke-width="1.4"/>
  <ellipse cx="30" cy="165" rx="3" ry="6" fill="#0c0d10"/>
  <g stroke="#1b1e24" stroke-width="5" stroke-linecap="round" opacity=".92">${vents}</g>
  <rect x="112" y="46" width="328" height="242" rx="12" fill="url(#gFront)"/>
  <rect x="112" y="46" width="328" height="242" rx="12" fill="url(#gBrush)"/>
  <rect x="112.5" y="46.5" width="327" height="241" rx="12" fill="none" stroke="#fff" stroke-opacity=".5"/>
  <rect x="112" y="282" width="328" height="6" rx="3" fill="#5f656f" opacity=".5"/>
  <rect x="131" y="65" width="174" height="152" rx="9" fill="url(#gBezel)"/>
  <rect x="136" y="70" width="164" height="142" rx="5" fill="#04060a"/>
  <g filter="url(#fGlow)" font-family="'Segoe UI','Roboto','Helvetica Neue',Arial,sans-serif" font-weight="700">
    <text x="148" y="117" font-size="45" fill="#ffd60a"><tspan data-r="psuV">--.--</tspan><tspan font-size="21" dx="7">v</tspan></text>
    <text x="148" y="163" font-size="45" fill="#2fd8ff"><tspan data-r="psuA">-.---</tspan><tspan font-size="21" dx="7">A</tspan></text>
    <text x="148" y="206" font-size="45" fill="#38e266"><tspan data-r="psuW">--.--</tspan><tspan font-size="21" dx="7">w</tspan></text>
  </g>
  <rect x="136" y="70" width="164" height="142" rx="5" fill="url(#gGlass)"/>
  <circle cx="378" cy="118" r="41" fill="#14161a" opacity=".35"/>
  <circle cx="378" cy="116" r="39" fill="url(#gKnobRing)"/>
  <circle cx="378" cy="116" r="33" fill="url(#gKnob)"/>
  <circle cx="378" cy="116" r="27" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1"/>
  <circle cx="378" cy="116" r="21" fill="none" stroke="#6b717b" stroke-opacity=".5" stroke-width="1"/>
  <path d="M352 104a29 29 0 0 1 22-13" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>
  <circle data-r="psuGlow" class="psu-glow" cx="378" cy="206" r="34" fill="#1d7bff" filter="url(#fBlur)"/>
  <circle cx="378" cy="206" r="29" fill="#0b1d4a"/>
  <circle cx="378" cy="206" r="26" fill="url(#gBtn)" stroke="#8fd3ff" stroke-width="2"/>
  <path d="M367.6 197.6a13.2 13.2 0 1 0 20.8 0" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>
  <path d="M378 193v11" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>
  <g font-family="Arial,sans-serif" font-weight="700" fill="#2a2e36" font-size="17">
    <text x="128" y="244">−</text><text x="326" y="243">+</text>
  </g>
  <circle cx="168" cy="256" r="26" fill="url(#gChrome)"/>
  <circle cx="168" cy="256" r="20" fill="url(#gBlack)"/>
  <circle cx="168" cy="256" r="8" fill="#16171b" stroke="#6a6e76" stroke-width="1.5"/>
  <circle cx="288" cy="257" r="26" fill="url(#gChrome)"/>
  <circle cx="288" cy="257" r="20" fill="url(#gRed)"/>
  <circle cx="288" cy="257" r="8" fill="#2a0905" stroke="#a52418" stroke-width="1.5"/>
  <circle cx="161" cy="248" r="4" fill="#fff" opacity=".35"/><circle cx="281" cy="249" r="4" fill="#fff" opacity=".4"/>
  <g font-family="Arial,sans-serif" font-weight="700" fill="#2a2e36" font-size="15">
    <text x="204" y="263">−</text><text x="322" y="264">+</text>
  </g>
</svg>`;
}

function gaugeSvg(id, c1, c2) {
  /* 240° arc, open at the bottom; dash length is a fraction of ARC_LEN. */
  const cx = 140, cy = 128, r = 106;
  const sx = (cx - r * 0.8660254).toFixed(2), sy = (cy + r * 0.5).toFixed(2);
  const ex = (cx + r * 0.8660254).toFixed(2);
  const d = `M${sx} ${sy} A${r} ${r} 0 1 1 ${ex} ${sy}`;
  return `
<svg viewBox="0 0 280 222" class="gsvg" aria-hidden="true">
  <defs><linearGradient id="${id}" x1="0" y1="1" x2="1" y2="0">
    <stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
  <path d="${d}" fill="none" stroke="#c9d3e6" stroke-opacity=".75" stroke-width="25" stroke-linecap="round"/>
  <path data-r="${id}Arc" d="${d}" fill="none" stroke="url(#${id})" stroke-width="25" stroke-linecap="round" stroke-dasharray="0 1000"/>
</svg>`;
}

function fanSvg() {
  const blade = '<path d="M0-5C3-26 24-30 32-18 33-6 16-4 6-1z"/>';
  const blades = [0, 1, 2, 3, 4].map(n => `<g transform="rotate(${n * 72})">${blade}</g>`).join('');
  return `<svg viewBox="-50 -50 100 100" class="fansvg" aria-hidden="true">
    <circle r="46" fill="#0f2c63"/><circle r="46" fill="none" stroke="#38a0ff" stroke-width="3.5" opacity=".9"/>
    <g class="fanrot" data-r="fanRot" fill="#3ea1ff">${blades}<circle r="6.5" fill="#cfe6ff"/></g></svg>`;
}

/* ------------------------------------------------------------------ */
/*  Styles                                                             */
/* ------------------------------------------------------------------ */
const STYLE = `
:host{display:block;--ink:#1d2742;--muted:#5b6985;--blue:#1b78ff;--blue2:#46b0ff;--green:#18c25c;--amber:#ff9d1c;--red:#e5484d;
  --glass:rgba(255,255,255,.58);--glass-line:rgba(255,255,255,.75);
  font-family:var(--ha-font-family-body,Inter,Roboto,'Segoe UI','Helvetica Neue',Arial,sans-serif);color:var(--ink)}
*{box-sizing:border-box}
button{font:inherit;color:inherit;cursor:pointer;border:0;background:none;padding:0}
button:disabled{cursor:not-allowed}
svg{display:block}
ha-card{display:block;position:relative;overflow:hidden;border:0;border-radius:34px;
  background:radial-gradient(1200px 600px at 70% -10%,#eef2fb 0%,transparent 60%),linear-gradient(135deg,#e6ebf7 0%,#d9e1f2 100%);
  box-shadow:0 18px 44px rgba(40,70,130,.22)}
.wrap{container-type:inline-size}
.shell{display:grid;grid-template-columns:172px minmax(0,1fr);padding:14px;gap:6px}
.glass{background:var(--glass);border:1px solid var(--glass-line);border-radius:26px;
  box-shadow:0 10px 28px rgba(52,80,140,.13),inset 0 1px 0 rgba(255,255,255,.8);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}

/* sidebar */
.side{border-radius:30px;padding:14px 10px 12px;display:flex;flex-direction:column;color:#dfe7fb;
  background:linear-gradient(180deg,#46506f 0%,#2b3452 38%,#1b2544 100%);box-shadow:0 14px 30px rgba(26,36,66,.4),inset 0 1px 0 rgba(255,255,255,.18)}
.nav{display:flex;flex-direction:column;gap:2px}
.nav button{display:flex;flex-direction:column;align-items:center;gap:4px;padding:12px 6px;border-radius:20px;color:#cdd7f0;font-size:13.5px;font-weight:500;
  border-bottom:1px solid rgba(255,255,255,.06)}
.nav button:last-child{border-bottom:0}
.nav .ni{width:30px;height:30px}
.nav .ni svg{width:100%;height:100%}
.nav button.active{color:#fff;background:linear-gradient(180deg,#2d8bff,#1259d6);box-shadow:0 0 22px rgba(30,120,255,.65),inset 0 1px 0 rgba(255,255,255,.4);border-bottom-color:transparent}
.nav button.active .ni{width:44px;height:44px;padding:6px;border-radius:50%;background:#fff;color:#1f6bff}
.nav button[aria-disabled=true]{opacity:.55}
.nav button:not(.active):not([aria-disabled=true]):hover{background:rgba(255,255,255,.08)}
.sfoot{margin-top:auto;text-align:center;padding-top:12px;font-size:11px;color:#b7c6ec;border-top:1px solid rgba(255,255,255,.1)}
.sfoot .bolt{width:42px;height:42px;margin:0 auto 4px;color:#3b9bff;filter:drop-shadow(0 0 10px #1e7bff)}
.sfoot b{display:block;font-size:17px;letter-spacing:.3px;color:#e8eefc}
.mnav{display:none}

/* layout */
.main{padding:2px 4px 2px 14px;display:grid;gap:14px;min-width:0;align-content:start}
.head{display:grid;grid-template-columns:auto auto 1fr;align-items:center;gap:16px;padding:0 4px}
.title h1{margin:0;font-size:38px;line-height:1;font-weight:700;letter-spacing:-.5px;color:#1c2540}
.title p{margin:4px 0 0;color:#4d5a77;font-size:18px;font-weight:500}
.chip{display:inline-flex;align-items:center;gap:9px;padding:10px 16px;border-radius:18px;background:var(--glass);border:1px solid var(--glass-line);
  box-shadow:0 6px 16px rgba(52,80,140,.12);font-weight:600;font-size:17px;white-space:nowrap}
.chip svg{width:24px;height:24px}
.online{flex-direction:column;align-items:flex-start;gap:0;padding:10px 22px;min-width:150px}
.online .row{display:flex;align-items:center;gap:9px;color:#12a64f;font-weight:700;font-size:20px}
.online.off .row{color:var(--red)}
.online small{margin-left:26px;color:#51607c;font-size:15px;font-weight:500}
.dot{width:17px;height:17px;border-radius:50%;background:#18c25c;box-shadow:0 0 0 3px rgba(24,194,92,.2),0 0 12px rgba(24,194,92,.7)}
.off .dot{background:var(--red);box-shadow:0 0 0 3px rgba(229,72,77,.2)}
.chips{display:flex;gap:12px;justify-content:flex-end;align-items:center;flex-wrap:wrap}
.chip.lock{color:#1b4fb8}
.chip.lock.unlocked{color:#b45d00}
.chip.lock.unlocked svg{color:#e08a00}
.wifi{color:#1d78ff}
.wifi i{display:inline-block;width:4px;border-radius:2px;background:#9fb8e4;margin-left:2px}
.wifi i.on{background:#1d78ff}
.wifi .bars{display:flex;align-items:flex-end;gap:1px;height:16px}
.alert{display:none;gap:12px;align-items:center;padding:12px 18px;border-radius:20px;font-weight:600;font-size:15px;color:#7a1217;background:rgba(255,226,226,.85);border:1px solid #f3a9ab}
.alert.show{display:flex}
.alert.warn{color:#6b4300;background:rgba(255,238,209,.9);border-color:#f2c477}
.alert .ai{width:24px;height:24px;flex:none}.alert .ai svg{width:100%;height:100%}
.alert button{margin-left:auto;padding:8px 14px;border-radius:14px;background:#fff;border:1px solid #f0b6b8;font-weight:700}
.banner{display:none;grid-template-columns:auto 1fr auto;align-items:center;gap:16px;padding:12px 20px}
.banner.show{display:grid}
.banner h3{margin:0;font-size:18px;color:#0e7a3a}
.banner .bm{display:flex;gap:22px;flex-wrap:wrap;font-weight:600;font-size:15px;color:#33415f}
.banner .bm b{font-size:17px;color:#1d2742}
.banner .bi{width:34px;height:34px;color:#18a655}

.row1{display:grid;grid-template-columns:minmax(0,1.9fr) minmax(0,2.55fr) minmax(0,1fr);gap:14px;align-items:stretch}
.psu-cell{display:grid;align-items:center}
.psu{width:100%;height:auto;max-height:330px;filter:drop-shadow(0 18px 18px rgba(26,40,86,.22))}
.psu-glow{opacity:.35;transition:opacity .3s}
.is-on .psu-glow{opacity:.95}
.gauges{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:16px 14px 14px;border-radius:44px}
.gauge{display:flex;flex-direction:column;align-items:center;min-width:0}
.gbox{position:relative;width:100%;max-width:290px}
.gsvg{width:100%;height:auto}
.gtxt{position:absolute;left:0;right:0;top:57%;transform:translateY(-50%);display:flex;flex-direction:column;align-items:center;pointer-events:none}
.gico{width:30px;height:30px;margin-bottom:-2px}
.gnum{font-size:clamp(38px,5.4cqw,64px);font-weight:700;line-height:1;letter-spacing:-1px;color:#1b2238}
.gunit{font-size:clamp(32px,4.2cqw,54px);font-weight:700;line-height:1;margin-top:4px;color:#1b2238}
.gset{margin-top:-4px;font-size:clamp(13px,1.5cqw,19px);font-weight:500;color:#2a3553;text-align:center}
.g-v .gico{color:#1b78ff}.g-a .gico{color:#18c25c}

.col3{display:grid;gap:14px;grid-template-rows:1fr 1fr}
.stat{padding:14px 16px 12px;display:flex;flex-direction:column;justify-content:space-between;min-height:128px;position:relative;overflow:hidden}
.stat .sh{display:flex;align-items:center;gap:8px;font-size:18px;font-weight:600}
.stat .sh svg{width:24px;height:24px}
.stat .sv{font-size:clamp(34px,3.6cqw,48px);font-weight:700;letter-spacing:-.5px;line-height:1.05}
.stat .sv small{font-size:.5em;font-weight:600;margin-left:4px;letter-spacing:0}
.stat.p .sh svg{color:#1b78ff}.stat.e .sh svg{color:#18a655}
.spark{position:absolute;right:0;bottom:0;width:62%;height:48%}
.ebars{position:absolute;right:14px;bottom:12px;display:flex;align-items:flex-end;gap:4px;height:42px}
.ebars i{width:9px;border-radius:3px;background:#bfe9cf}
.ebars i.on{background:#18c25c}

.row2{display:grid;grid-template-columns:minmax(0,1.16fr) minmax(0,1fr) minmax(0,.94fr);gap:14px}
.ctl{padding:14px 18px 16px;border-radius:28px}
.ch{display:flex;align-items:center;gap:10px;font-size:20px;font-weight:600;margin-bottom:14px}
.ch .i{width:28px;height:28px;display:block}.ch .i svg{width:100%;height:100%}
.ch .ib{color:#1b78ff}.ch .ig{color:#18c25c}
.ch .val{margin-left:auto;background:rgba(255,255,255,.85);border-radius:14px;padding:6px 18px;font-size:19px;font-weight:600;box-shadow:inset 0 1px 3px rgba(60,90,150,.12)}
.lockb{display:none;width:18px;height:18px;color:#6a7aa0}
.locked .lockb{display:inline-block}
.sl{display:grid;grid-template-columns:auto 1fr auto;gap:12px;align-items:center}
.rb{width:46px;height:46px;border-radius:50%;background:linear-gradient(180deg,#fff,#e6ecf7);box-shadow:0 3px 8px rgba(52,80,140,.22),inset 0 1px 0 #fff;display:grid;place-items:center;color:#1e2a46}
.rb svg{width:22px;height:22px}
.rb:active:not(:disabled){transform:scale(.94)}
.rb:disabled,.locked input[type=range]{opacity:.5}
input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:14px;margin:0;border-radius:9px;outline:none;cursor:pointer;
  background:linear-gradient(90deg,var(--c) var(--p,0%),#d5ddee var(--p,0%))}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:30px;height:30px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#eef2fa);border:0;box-shadow:0 3px 10px rgba(30,50,100,.38)}
input[type=range]::-moz-range-thumb{width:30px;height:30px;border-radius:50%;background:#fff;border:0;box-shadow:0 3px 10px rgba(30,50,100,.38)}
input[type=range]:disabled{cursor:not-allowed}
input[data-slider=v]{background:linear-gradient(90deg,#1b6dff 0,#3aa7ff var(--p,0%),#d5ddee var(--p,0%))}
input[data-slider=i]{background:linear-gradient(90deg,#10b455 0,#38d070 var(--p,0%),#d5ddee var(--p,0%))}
.outp{padding:16px;display:grid;gap:10px;align-content:center;border-radius:30px}
.obtns{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.ob{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-height:112px;border-radius:26px;font-size:20px;font-weight:600;color:#fff}
.ob svg{width:46px;height:46px}
.ob.on{background:linear-gradient(180deg,#2f95ff,#0b5be6);box-shadow:0 0 28px rgba(27,120,255,.7),inset 0 2px 0 rgba(255,255,255,.45)}
.ob.on:disabled{filter:saturate(.7) brightness(.93)}
.is-on .ob.on{box-shadow:0 0 0 3px rgba(255,255,255,.7),0 0 30px rgba(27,120,255,.9),inset 0 2px 0 rgba(255,255,255,.45)}
.ob.offb{background:linear-gradient(180deg,#566179,#37415b);color:#e7ecf8;box-shadow:inset 0 2px 0 rgba(255,255,255,.18)}
.ob.offb:disabled{opacity:.7}
.ob.offb svg{width:34px;height:34px}
.softrow{display:flex;justify-content:center}
.softrow label{display:inline-flex;align-items:center;gap:8px;font-size:14px;font-weight:600;color:#44527a;cursor:pointer}

.quick{display:flex;align-items:center;gap:12px;padding:10px 14px;border-radius:28px;flex-wrap:wrap}
.qt{display:flex;align-items:center;gap:8px;font-size:19px;font-weight:700;white-space:nowrap}
.qt svg{width:26px;height:26px}
.pre{min-width:86px;padding:8px 16px;border-radius:20px;background:linear-gradient(180deg,#f4f6fc,#dde4f3);box-shadow:0 4px 10px rgba(52,80,140,.16),inset 0 1px 0 #fff;
  text-align:center;font-size:20px;font-weight:500;line-height:1.28;color:#2f3b5c}
.pre.act{background:linear-gradient(180deg,#2f95ff,#0a5ae6);color:#fff;box-shadow:0 0 20px rgba(27,120,255,.6),inset 0 2px 0 rgba(255,255,255,.4)}
.pre:disabled{opacity:.6}
.qsep{width:1px;align-self:stretch;margin:4px 6px;background:rgba(80,100,150,.25)}
.cb{display:inline-flex;align-items:center;gap:10px;padding:14px 22px;border-radius:22px;background:linear-gradient(180deg,#f4f6fc,#dde4f3);
  box-shadow:0 4px 10px rgba(52,80,140,.16),inset 0 1px 0 #fff;font-size:18px;font-weight:600;color:#26324f}
.cb svg{width:34px;height:34px}.cb.life svg{color:#18b45a}.cb.lead svg{color:#26324f}
.cb:disabled{opacity:.6}

.row4{display:grid;grid-template-columns:minmax(0,3.5fr) minmax(0,1fr) minmax(0,1fr);gap:14px}
.chartc{padding:12px 16px 10px;border-radius:30px;min-width:0}
.tabs{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:6px}
.tab{display:inline-flex;align-items:center;gap:8px;padding:9px 20px;border-radius:20px;background:linear-gradient(180deg,#f2f5fb,#dfe6f4);font-size:18px;font-weight:600;color:#46547a;box-shadow:inset 0 1px 0 #fff}
.tab svg{width:22px;height:22px}
.tab.act{background:linear-gradient(180deg,#2f95ff,#0a5ae6);color:#fff;box-shadow:0 0 18px rgba(27,120,255,.5)}
.legend{display:flex;gap:18px;justify-content:flex-end;font-size:15px;font-weight:500;margin:2px 6px 0}
.legend span{display:inline-flex;align-items:center;gap:6px}
.legend i{width:13px;height:13px;border-radius:50%}
.pane{display:none}.pane.act{display:block}
.chart{width:100%;height:auto;min-height:150px}
.chart text{font-size:13px;fill:#2a3553;font-family:inherit}
.sg{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:10px 4px}
.sg div{background:rgba(255,255,255,.6);border-radius:16px;padding:10px 12px}
.sg small{display:block;color:var(--muted);font-size:13px;font-weight:600}
.sg b{font-size:22px}
.evl{list-style:none;margin:6px 0 0;padding:0;max-height:210px;overflow:auto;display:grid;gap:6px}
.evl li{display:grid;grid-template-columns:64px 1fr;gap:10px;font-size:15px;padding:7px 12px;border-radius:12px;background:rgba(255,255,255,.55)}
.evl li time{color:var(--muted);font-variant-numeric:tabular-nums;font-weight:600}
.evl li.bad{background:rgba(255,222,222,.8)}
.evl li.warn{background:rgba(255,239,207,.85)}
.evl .none{display:block;color:var(--muted);text-align:center}

.prot{padding:16px 16px 14px;border-radius:28px;min-width:0}
.prot h3,.fanc h3{display:flex;align-items:center;gap:10px;margin:0 0 12px;font-size:20px;font-weight:700}
.prot h3 svg,.fanc h3 svg{width:30px;height:30px;color:#26324f}
.pl{display:grid;gap:10px}
.pl .it{display:flex;align-items:center;gap:10px;font-size:17px;font-weight:500;white-space:nowrap}
.pl .it svg{width:28px;height:28px;flex:none}
.it.ok svg{color:#18c25c}.it.bad svg{color:var(--red)}.it.na svg{color:#9aa7c2}
.it.bad{color:#a8181d;font-weight:700}
.pmore{margin-top:10px;font-size:14px}
.pmore summary{cursor:pointer;font-weight:600;color:#3a4a78}
.pmore .pl{margin-top:8px;gap:6px}.pmore .it{font-size:14px}.pmore .it svg{width:20px;height:20px}
.pstat{margin-top:10px;font-size:14px;font-weight:600;color:#12894a}
.pstat.bad{color:var(--red)}
.pstat button{margin-top:6px;padding:7px 12px;border-radius:12px;background:#fff;border:1px solid #f0b6b8;font-weight:700;color:#7a1217}
.fanc{padding:16px 14px 14px;border-radius:28px;display:flex;flex-direction:column;align-items:center;min-width:0}
.fanc h3{align-self:flex-start}
.fansvg{width:min(130px,70%);height:auto;filter:drop-shadow(0 0 14px rgba(40,140,255,.55))}
.fanrot{transform-origin:0 0;animation:spin var(--fs,3s) linear infinite}
.fanlbl{margin-top:8px;color:#1b78ff;font-size:20px;font-weight:700}
@keyframes spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.fanrot{animation:none}}

.toast{position:absolute;left:50%;bottom:18px;transform:translate(-50%,30px);opacity:0;pointer-events:none;background:#1d2742;color:#fff;padding:11px 20px;border-radius:18px;font-size:15px;font-weight:600;transition:.25s;z-index:30;max-width:88%;text-align:center}
.toast.show{opacity:1;transform:translate(-50%,0)}

/* modal */
.modal{position:absolute;inset:0;z-index:20;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(22,32,60,.55);backdrop-filter:blur(3px)}
.modal.show{display:flex}
.mcard{width:min(560px,100%);max-height:100%;overflow:auto;background:#f1f4fb;border-radius:28px;padding:20px 22px;box-shadow:0 24px 60px rgba(10,20,50,.5)}
.mhead{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
.mhead h3{margin:0;font-size:22px}
.x{width:38px;height:38px;border-radius:50%;background:#e1e7f4;font-size:18px;font-weight:700}
.seg{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px}
.seg button{padding:11px;border-radius:16px;background:#e1e7f4;font-weight:700;font-size:16px}
.seg button.act{background:linear-gradient(180deg,#2f95ff,#0a5ae6);color:#fff}
.fields{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.fields label{display:grid;gap:5px;font-size:13px;font-weight:700;color:#46547a}
.fields select,.fields input{font:inherit;font-size:16px;font-weight:600;padding:10px 12px;border-radius:14px;border:1px solid #c9d3e8;background:#fff;color:#1d2742;width:100%}
.mcard h4{margin:14px 0 6px;font-size:14px;color:#46547a;text-transform:uppercase;letter-spacing:.4px}
.ptable{display:grid;gap:4px}
.ptable div{display:grid;grid-template-columns:90px 1fr auto;gap:8px;padding:7px 12px;border-radius:12px;background:#fff;font-size:15px}
.ptable b{font-variant-numeric:tabular-nums}
.ptable .skip{color:#8a96b2;font-size:13px}
.checks{list-style:none;margin:0;padding:0;display:grid;gap:5px}
.checks li{display:flex;align-items:center;gap:9px;font-size:14.5px;font-weight:500}
.checks svg{width:20px;height:20px;flex:none}
.checks .ok svg{color:#18c25c}.checks .bad svg{color:var(--red)}
.hw{margin:12px 0 4px;padding:10px 12px;border-radius:14px;background:#fff3d9;color:#6b4300;font-size:13.5px;font-weight:600}
.confirm{display:flex;gap:10px;align-items:flex-start;margin:10px 0;font-size:14.5px;font-weight:600}
.confirm input{width:22px;height:22px;margin-top:1px;flex:none}
.mstatus{min-height:20px;font-size:14.5px;font-weight:700}
.mstatus.ok{color:#12894a}.mstatus.bad{color:var(--red)}
.mfoot{display:flex;gap:10px;justify-content:flex-end;margin-top:10px;flex-wrap:wrap}
.mfoot button{padding:12px 18px;border-radius:16px;background:#e1e7f4;font-weight:700;font-size:15px}
.mfoot button.primary{background:linear-gradient(180deg,#2f95ff,#0a5ae6);color:#fff}
.mfoot button:disabled{opacity:.45}

/* responsive (container based) */
@container (max-width:1020px){
  .shell{grid-template-columns:1fr}
  .side{display:none}
  .mnav{display:flex;gap:8px;overflow:auto;padding:2px 2px 8px}
  .mnav button{padding:9px 14px;border-radius:16px;background:var(--glass);border:1px solid var(--glass-line);font-weight:600;font-size:14px;white-space:nowrap}
  .mnav button.active{background:linear-gradient(180deg,#2f95ff,#0a5ae6);color:#fff}
  .main{padding:2px 2px}
  .head{grid-template-columns:auto 1fr}
  .head .chips{grid-column:1/-1;justify-content:flex-start}
  .row1{grid-template-columns:1fr 1fr}
  .psu-cell{grid-column:1/-1;max-width:460px;margin:0 auto}
  .gauges{grid-column:1/-1}
  .col3{grid-column:1/-1;grid-template-columns:1fr 1fr;grid-template-rows:auto}
  .row2{grid-template-columns:1fr 1fr}
  .outp{grid-column:1/-1}
  .row4{grid-template-columns:1fr 1fr}
  .chartc{grid-column:1/-1}
}
@container (max-width:600px){
  .shell{padding:10px}
  .title h1{font-size:30px}.title p{font-size:15px}
  .chip{font-size:14px;padding:8px 12px}.online .row{font-size:17px}
  .gauges{padding:12px 8px;border-radius:32px}
  .gnum{font-size:34px}.gunit{font-size:28px}.gset{font-size:12px}
  .gico{width:22px;height:22px}
  .row2{grid-template-columns:1fr}
  .ctl .ch{font-size:17px}
  .rb{width:42px;height:42px}
  .qt{width:100%}
  .pre{min-width:70px;font-size:17px;flex:1}
  .qsep{display:none}
  .cb{flex:1 1 100%;justify-content:center;font-size:16px}
  .row4{grid-template-columns:1fr}
  .sg{grid-template-columns:1fr 1fr}
  .fields{grid-template-columns:1fr}
  .banner{grid-template-columns:auto 1fr}
  .banner button{grid-column:1/-1}
}
`;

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
    this._pm = null; this._profile = null; this._soft = false; this._toastTimer = null;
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
  _ent(k) { const id = this._cfg?.entities?.[k]; return id ? String(id).replace(/^text_sensor\./, 'sensor.') : null; }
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
        <button class="chip lock" data-r="lockBtn" data-action="lock">${ICON.lock}<span data-r="lockTxt"></span></button>
      </div>
    </header>
    <div class="alert" data-r="alert"><span class="ai">${ICON.cross}</span><span data-r="alertTxt"></span><button data-action="clear" data-r="alertBtn">${esc(t('reset_prot'))}</button></div>
    <div class="glass banner" data-r="banner"><span class="bi">${ICON.battery}</span>
      <div><h3 data-r="bnTitle"></h3><div class="bm" data-r="bnMeta"></div></div>
      <button class="chip" data-action="off">${esc(t('off_btn'))}</button></div>

    <section class="row1" data-r="row1">
      <div class="psu-cell">${psuSvg()}</div>
      <div class="glass gauges">
        <div class="gauge g-v"><div class="gbox">${gaugeSvg('gv', '#1b6dff', '#3fa9ff')}
          <div class="gtxt"><span class="gico">${ICON.bolt}</span><span class="gnum" data-r="gvNum">—</span><span class="gunit">V</span></div></div>
          <div class="gset" data-r="gvSet"></div></div>
        <div class="gauge g-a"><div class="gbox">${gaugeSvg('ga', '#12b455', '#5fdc8c')}
          <div class="gtxt"><span class="gico">${ICON.pulse}</span><span class="gnum" data-r="gaNum">—</span><span class="gunit">A</span></div></div>
          <div class="gset" data-r="gaSet"></div></div>
      </div>
      <div class="col3">
        <div class="glass stat p"><div class="sh">${ICON.bolt}${esc(t('power'))}</div>
          <div class="sv"><span data-r="pVal">—</span><small data-r="pUnit">${esc(t('w'))}</small></div>
          <svg class="spark" viewBox="0 0 120 40" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="sp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b78ff" stop-opacity=".55"/><stop offset="1" stop-color="#1b78ff" stop-opacity=".05"/></linearGradient></defs>
            <path data-r="spArea" fill="url(#sp)" d=""/><path data-r="spLine" fill="none" stroke="#1b78ff" stroke-width="1.6" stroke-linejoin="round" vector-effect="non-scaling-stroke" d=""/></svg></div>
        <div class="glass stat e"><div class="sh">${ICON.battery}${esc(t('energy'))}</div>
          <div class="sv"><span data-r="eVal">—</span><small data-r="eUnit">${esc(t('wh'))}</small></div>
          <div class="ebars" data-r="ebars"><i style="height:10px"></i><i style="height:18px"></i><i style="height:28px"></i><i style="height:40px"></i></div></div>
      </div>
    </section>

    <section class="row2" data-r="row2">
      <div class="glass ctl" data-r="ctlV"><div class="ch"><span class="i ib">${ICON.bolt}</span>${esc(t('voltage'))}<span class="lockb">${ICON.lock}</span><span class="val" data-r="vVal">—</span></div>
        <div class="sl"><button class="rb" data-action="vminus" data-r="vm" aria-label="−">${ICON.minus}</button>
          <input type="range" data-slider="v" data-r="vSlider" min="0" max="60" step="0.01" value="0" aria-label="${esc(t('voltage'))}">
          <button class="rb" data-action="vplus" data-r="vp" aria-label="+">${ICON.plus}</button></div></div>
      <div class="glass ctl" data-r="ctlA"><div class="ch"><span class="i ig">${ICON.pulse}</span>${esc(t('current'))}<span class="lockb">${ICON.lock}</span><span class="val" data-r="aVal">—</span></div>
        <div class="sl"><button class="rb" data-action="iminus" data-r="im" aria-label="−">${ICON.minus}</button>
          <input type="range" data-slider="i" data-r="aSlider" min="0" max="20" step="0.01" value="0" aria-label="${esc(t('current'))}">
          <button class="rb" data-action="iplus" data-r="ip" aria-label="+">${ICON.plus}</button></div></div>
      <div class="glass outp"><div class="obtns">
          <button class="ob on" data-action="on" data-r="onBtn">${ICON.power}${esc(t('on_btn'))}</button>
          <button class="ob offb" data-action="off" data-r="offBtn">${ICON.stop}${esc(t('off_btn'))}</button></div>
        <div class="softrow"><label><input type="checkbox" data-r="softChk" data-action="soft"> ${esc(t('soft'))}</label></div></div>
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
      <div class="glass prot"><h3>${ICON.shield}${esc(t('protections'))}</h3><div class="pl" data-r="pl"></div>
        <details class="pmore"><summary>${esc(t('more_prot'))}</summary><div class="pl" data-r="plMore"></div></details>
        <div class="pstat" data-r="pstat"></div></div>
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
    r.lockBtn.classList.toggle('unlocked', !this._locked);
    r.lockBtn.innerHTML = `${this._locked ? ICON.lock : ICON.unlock}<span>${esc(t(this._locked ? 'lock_on' : 'lock_off'))}</span>`;
    r.lockBtn.title = t(this._locked ? 'lock_title_on' : 'lock_title_off');
    const spd = !Number.isFinite(s.temp) || s.temp < 35 ? 4 : s.temp < 50 ? 2 : 1;
    r.fanRot.style.setProperty('--fs', `${spd}s`);

    /* PSU display + gauges */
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
    r.onBtn.disabled = s.on || !s.online || s.fault;
    r.offBtn.disabled = !s.on;
    r.softChk.checked = this._soft; r.softChk.disabled = !this._ok('soft_start');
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
    if (this._protSig !== sig) { this._protSig = sig; r.pl.innerHTML = main; r.plMore.innerHTML = rows; }
    r.pstat.classList.toggle('bad', s.fault || !s.protKnown);
    r.pstat.innerHTML = s.fault ? `${esc(s.prot)}${this._ok('clear_protection') ? `<br><button data-action="clear">${esc(this._t('reset_prot'))}</button>` : ''}`
      : esc(this._t(s.protKnown ? 'prot_ok' : 'prot_unknown'));
  }

  /* ---- charts ---- */
  _series() {
    const from = Date.now() - this._minutes * 60000;
    return this._samples.filter(x => x.t >= from);
  }
  _drawSpark() {
    const r = this._r, pts = this._series().slice(-40);
    if (pts.length < 2) { r.spLine.setAttribute('d', ''); r.spArea.setAttribute('d', ''); return; }
    const max = Math.max(...pts.map(x => x.p), 1), min = Math.min(...pts.map(x => x.p), 0);
    const span = Math.max(max - min, 1);
    const xy = pts.map((x, n) => [(n / (pts.length - 1)) * 120, 36 - ((x.p - min) / span) * 30]);
    const line = xy.map((p, n) => `${n ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
    r.spLine.setAttribute('d', line); r.spArea.setAttribute('d', `${line} L120 40 L0 40Z`);
  }
  _drawChart(force) {
    if (!this._built || this._tab !== 'chart') return;
    const now = Date.now();
    if (!force && now - this._lastChart < 4000) return;
    this._lastChart = now;
    const W = 640, H = 200, L = 34, R = 8, T = 8, B = 26, pw = W - L - R, ph = H - T - B;
    const pts = this._series();
    const max = Math.max(1, ...pts.flatMap(x => [x.v, x.i, x.p]));
    const steps = [1, 2, 5, 10, 20, 25, 50, 100, 200, 500, 1000];
    const step = steps.find(x => max / x <= 3.01) || 1000, top = Math.ceil(max / step) * step;
    const t0 = now - this._minutes * 60000;
    const X = ms => L + ((ms - t0) / (this._minutes * 60000)) * pw, Y = v => T + ph - (v / top) * ph;
    let g = '';
    for (let v = 0; v <= top + 1e-6; v += step) {
      g += `<line x1="${L}" x2="${W - R}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}" stroke="#aab6d0" stroke-opacity=".5" stroke-dasharray="3 4"/>` +
           `<text x="${L - 8}" y="${(Y(v) + 4).toFixed(1)}" text-anchor="end">${v}</text>`;
    }
    for (let n = 0; n <= 4; n++) {
      const ms = t0 + (n / 4) * this._minutes * 60000, d = new Date(ms);
      g += `<text x="${X(ms).toFixed(1)}" y="${H - 6}" text-anchor="${n === 0 ? 'start' : n === 4 ? 'end' : 'middle'}">${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}</text>`;
    }
    const plot = (key, color) => {
      if (pts.length < 2) return '';
      const xy = pts.map(x => `${X(x.t).toFixed(1)} ${Y(x[key]).toFixed(1)}`);
      const line = 'M' + xy.join(' L');
      return `<path d="${line} L${X(pts[pts.length - 1].t).toFixed(1)} ${Y(0)} L${X(pts[0].t).toFixed(1)} ${Y(0)}Z" fill="${color}" fill-opacity=".2"/>` +
             `<path d="${line}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>`;
    };
    this._r.chart.innerHTML = g + plot('p', '#ff9d1c') + plot('i', '#18c25c') + plot('v', '#1b78ff');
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
