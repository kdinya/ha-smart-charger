/* XY6020L Smart Charger Card — standalone, dependency-free Lovelace card. */
const CARD_VERSION = '2026.12.1-beta';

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
const ARC_LEN = 96 * (Math.PI * 220 / 180); /* gauge radius 96, 220 deg arc = 368.61 */ /* gauge radius × 240° */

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
  return `
<svg class="psu" viewBox="0 0 460 320" role="img" aria-label="XY6020L Smart Power Supply" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Soft shadows and glows -->
    <filter id="pContactShadow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="8"/>
      <feOffset dx="0" dy="10" result="offsetblur"/>
      <feComponentTransfer><feFuncA type="linear" slope="0.35"/></feComponentTransfer>
      <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="pSoftShadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="4"/>
    </filter>
    <filter id="pLcdGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="1.5" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="pBtnGlow" x="-60%" y="-60%" width="220%" height="220%">
      <feGaussianBlur stdDeviation="10"/>
    </filter>

    <!-- Metal gradients -->
    <linearGradient id="pBody" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ebedf2"/>
      <stop offset="3%" stop-color="#dde1e9"/>
      <stop offset="40%" stop-color="#c5cbd6"/>
      <stop offset="85%" stop-color="#b2b9c6"/>
      <stop offset="100%" stop-color="#9ea6b5"/>
    </linearGradient>
    <linearGradient id="pChassisTop" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#555c69"/>
      <stop offset="100%" stop-color="#3b414c"/>
    </linearGradient>
    <linearGradient id="pBevelHighlight" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0.1"/>
    </linearGradient>
    <linearGradient id="pDarkBevel" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1e2229"/>
      <stop offset="100%" stop-color="#0c0e12"/>
    </linearGradient>
    <linearGradient id="pScreenGlass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.22"/>
      <stop offset="25%" stop-color="#ffffff" stop-opacity="0.05"/>
      <stop offset="45%" stop-color="#ffffff" stop-opacity="0"/>
      <stop offset="70%" stop-color="#ffffff" stop-opacity="0.03"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0.12"/>
    </linearGradient>

    <!-- Knob radial gradients -->
    <radialGradient id="pKnobRim" cx="36%" cy="32%" r="70%">
      <stop offset="0%" stop-color="#e2e6ee"/>
      <stop offset="60%" stop-color="#8d94a2"/>
      <stop offset="100%" stop-color="#515764"/>
    </radialGradient>
    <radialGradient id="pKnobFace" cx="38%" cy="35%" r="68%">
      <stop offset="0%" stop-color="#f8fafc"/>
      <stop offset="25%" stop-color="#dce1ea"/>
      <stop offset="65%" stop-color="#a6afbf"/>
      <stop offset="90%" stop-color="#7e8796"/>
      <stop offset="100%" stop-color="#606875"/>
    </radialGradient>
    <radialGradient id="pKnobDimple" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#333842"/>
      <stop offset="60%" stop-color="#727987"/>
      <stop offset="100%" stop-color="#cbd1dc"/>
    </radialGradient>

    <!-- Binding Posts -->
    <radialGradient id="pChromeBase" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="45%" stop-color="#d6dae2"/>
      <stop offset="85%" stop-color="#8b92a0"/>
      <stop offset="100%" stop-color="#525864"/>
    </radialGradient>
    <radialGradient id="pGoldCore" cx="40%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#ffe89e"/>
      <stop offset="50%" stop-color="#c99732"/>
      <stop offset="100%" stop-color="#6e4f10"/>
    </radialGradient>
    <radialGradient id="pTermRed" cx="36%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#ff695e"/>
      <stop offset="45%" stop-color="#e01b10"/>
      <stop offset="85%" stop-color="#8c0d06"/>
      <stop offset="100%" stop-color="#4a0401"/>
    </radialGradient>
    <radialGradient id="pTermBlack" cx="36%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#535966"/>
      <stop offset="50%" stop-color="#232730"/>
      <stop offset="85%" stop-color="#111317"/>
      <stop offset="100%" stop-color="#040507"/>
    </radialGradient>

    <!-- Screws -->
    <radialGradient id="pScrew" cx="35%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="50%" stop-color="#a0a7b4"/>
      <stop offset="90%" stop-color="#4f5460"/>
      <stop offset="100%" stop-color="#2c3038"/>
    </radialGradient>
  </defs>

  <!-- Ground Tabletop Shadow -->
  <ellipse cx="230" cy="292" rx="215" ry="14" fill="#0d1527" opacity="0.25" filter="url(#pContactShadow)"/>
  <ellipse cx="230" cy="289" rx="195" ry="7" fill="#020611" opacity="0.45" filter="url(#pSoftShadow)"/>

  <!-- Rubber Feet -->
  <rect x="42" y="274" width="34" height="9" rx="4" fill="#181b22" stroke="#0a0c10" stroke-width="1"/>
  <rect x="384" y="274" width="34" height="9" rx="4" fill="#181b22" stroke="#0a0c10" stroke-width="1"/>

  <!-- Main Enclosure Outer Chamfer/Bevel (3D border) -->
  <rect x="18" y="22" width="424" height="258" rx="16" fill="#808794"/>
  <rect x="19" y="23" width="422" height="256" rx="15" fill="#3a404c"/>
  <path d="M22 25 L438 25 A13 13 0 0 1 438 30 L22 30 Z" fill="#ffffff" opacity="0.6"/>

  <!-- Main Faceplate (Anodized Aluminum) -->
  <rect x="22" y="26" width="416" height="250" rx="13" fill="url(#pBody)"/>

  <!-- Top and Left Subtle Light Catch Lines -->
  <path d="M35 27 L425 27" stroke="#ffffff" stroke-width="1.2" stroke-linecap="round" opacity="0.85"/>
  <path d="M23 37 L23 265" stroke="#ffffff" stroke-width="1" opacity="0.5"/>
  <path d="M23 275 L437 275" stroke="#484f5c" stroke-width="1.2" opacity="0.7"/>

  <!-- Corner Hex Socket Screws -->
  <!-- Top Left -->
  <circle cx="36" cy="40" r="4.5" fill="url(#pScrew)"/>
  <circle cx="36" cy="40" r="2.2" fill="#1e2229"/>
  <!-- Top Right -->
  <circle cx="424" cy="40" r="4.5" fill="url(#pScrew)"/>
  <circle cx="424" cy="40" r="2.2" fill="#1e2229"/>
  <!-- Bottom Left -->
  <circle cx="36" cy="262" r="4.5" fill="url(#pScrew)"/>
  <circle cx="36" cy="262" r="2.2" fill="#1e2229"/>
  <!-- Bottom Right -->
  <circle cx="424" cy="262" r="4.5" fill="url(#pScrew)"/>
  <circle cx="424" cy="262" r="2.2" fill="#1e2229"/>

  <!-- Branding Badge -->
  <g transform="translate(48, 44)">
    <text x="0" y="0" font-family="'SF Pro Display', -apple-system, Roboto, 'Segoe UI', sans-serif" font-size="12" font-weight="900" fill="#202b3d" letter-spacing="0.8">XY6020L</text>
    <text x="64" y="0" font-family="'SF Pro Display', -apple-system, Roboto, 'Segoe UI', sans-serif" font-size="8.5" font-weight="700" fill="#606c80" letter-spacing="0.4">PROGRAMMABLE CNC DC SUPPLY</text>
  </g>

  <!-- ==================== LCD DISPLAY ==================== -->
  <!-- Bezel Outer Frame (Recessed stepped frame) -->
  <rect x="46" y="56" width="268" height="152" rx="10" fill="#141820" stroke="#2a303d" stroke-width="1.5"/>
  <rect x="48" y="58" width="264" height="148" rx="8" fill="#090c12"/>
  <path d="M49 205 L311 205" stroke="#3d4657" stroke-width="0.8" opacity="0.6"/>

  <!-- Inner Display Screen (Deep OLED/TFT black) -->
  <rect x="52" y="62" width="256" height="140" rx="5" fill="#020409"/>

  <!-- Screen Top Bar -->
  <g transform="translate(58, 76)">
    <!-- CV / CC Mode Badge -->
    <rect data-r="psuModeBox" x="0" y="-10" width="30" height="13" rx="2.5" fill="#052e16" stroke="#16a34a" stroke-width="0.8"/>
    <text data-r="psuModeTxt" x="15" y="-1" font-family="monospace, sans-serif" font-size="9" font-weight="900" fill="#22c55e" text-anchor="middle">CV</text>

    <!-- Out ON/OFF Badge -->
    <rect data-r="psuOutBox" x="35" y="-10" width="38" height="13" rx="2.5" fill="#082f49" stroke="#0284c7" stroke-width="0.8"/>
    <text data-r="psuOutTxt" x="54" y="-1" font-family="monospace, sans-serif" font-size="9" font-weight="800" fill="#38bdf8" text-anchor="middle">OUT:ON</text>

    <!-- Lock Icon / Badge -->
    <rect data-r="psuLockBox" x="78" y="-10" width="22" height="13" rx="2.5" fill="#27272a" stroke="#52525b" stroke-width="0.8"/>
    <text data-r="psuLockTxt" x="89" y="-1" font-family="monospace, sans-serif" font-size="8.5" font-weight="800" fill="#d4d4d8" text-anchor="middle">🔒</text>

    <!-- Setpoints in Screen Header -->
    <text x="242" y="-1" font-family="'SF Mono', 'Courier New', monospace" font-size="9.5" font-weight="700" fill="#94a3b8" text-anchor="end">
      SET: <tspan data-r="psuSetV" fill="#facc15">14.40V</tspan> <tspan data-r="psuSetI" fill="#38bdf8">5.000A</tspan>
    </text>
  </g>

  <!-- Screen Divider Line -->
  <line x1="56" y1="82" x2="304" y2="82" stroke="#1e293b" stroke-width="0.8"/>

  <!-- Main Digital Readouts (V, A, W) -->
  <g filter="url(#pLcdGlow)" font-family="'SF Pro Display', -apple-system, Roboto, 'Segoe UI', monospace, sans-serif" font-weight="800">
    <!-- Voltage -->
    <text x="64" y="118" font-size="34" fill="#ffd215" letter-spacing="-0.5">
      <tspan data-r="psuV">--.--</tspan><tspan font-size="16" font-weight="700" dx="5" fill="#ffe266">V</tspan>
    </text>

    <!-- Current -->
    <text x="64" y="154" font-size="34" fill="#00e5ff" letter-spacing="-0.5">
      <tspan data-r="psuA">-.---</tspan><tspan font-size="16" font-weight="700" dx="5" fill="#67f2ff">A</tspan>
    </text>

    <!-- Power -->
    <text x="64" y="190" font-size="34" fill="#00ff88" letter-spacing="-0.5">
      <tspan data-r="psuW">--.--</tspan><tspan font-size="16" font-weight="700" dx="5" fill="#6effbd">W</tspan>
    </text>
  </g>

  <!-- Glass Sheen / Reflection on LCD -->
  <path d="M52 62 L180 62 L80 202 L52 202 Z" fill="url(#pScreenGlass)" pointer-events="none"/>
  <rect x="52" y="62" width="256" height="140" rx="5" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1" pointer-events="none"/>

  <!-- ==================== ROTARY ENCODER KNOB ==================== -->
  <g transform="translate(378, 108)" class="psu-knob-group">
    <!-- Knob Drop Shadow -->
    <circle cx="0" cy="5" r="42" fill="#0e131d" opacity="0.32" filter="url(#pSoftShadow)"/>

    <!-- Outer Knurled Ring -->
    <circle cx="0" cy="0" r="40" fill="url(#pKnobRim)"/>
    <!-- Fine knurling texture teeth -->
    <circle cx="0" cy="0" r="38" fill="none" stroke="#252a34" stroke-width="4" stroke-dasharray="2 1.6"/>

    <!-- Stepped Bevel Ring -->
    <circle cx="0" cy="0" r="36" fill="url(#pKnobFace)"/>
    <circle cx="0" cy="0" r="35.5" fill="none" stroke="#ffffff" stroke-width="0.8" opacity="0.8"/>
    <circle cx="0" cy="0" r="28" fill="none" stroke="#5a6272" stroke-width="0.8" opacity="0.4"/>
    <circle cx="0" cy="0" r="21" fill="none" stroke="#ffffff" stroke-width="0.8" opacity="0.5"/>

    <!-- Finger Dimple / Indentation -->
    <circle cx="-14" cy="-14" r="8" fill="url(#pKnobDimple)"/>
    <circle cx="-14" cy="-14" r="7.5" fill="none" stroke="#1c2027" stroke-width="0.7"/>

    <!-- Specular Highlight Arc -->
    <path d="M-26 -16 A32 32 0 0 1 12 -30" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" opacity="0.85"/>
  </g>

  <!-- Rotary Knob Label -->
  <text x="378" y="162" font-family="'SF Pro Text', -apple-system, sans-serif" font-size="9" font-weight="700" fill="#64748b" text-anchor="middle" letter-spacing="0.5">ADJUST / PUSH</text>

  <!-- ==================== POWER PUSH-BUTTON ==================== -->
  <g transform="translate(378, 218)" class="psu-btn-group" data-action="toggle" style="cursor:pointer">
    <!-- Active LED Glow (Controlled by output state) -->
    <circle data-r="psuGlow" class="psu-glow" cx="0" cy="0" r="32" fill="#00e5ff" opacity="0.7" filter="url(#pBtnGlow)"/>

    <!-- Button Recessed Well -->
    <circle cx="0" cy="2" r="27" fill="#111620" stroke="#232936" stroke-width="1.2"/>

    <!-- Button Chrome Bezel -->
    <circle cx="0" cy="0" r="24" fill="url(#pChromeBase)"/>

    <!-- Button Center Cap -->
    <circle data-r="psuBtnCap" cx="0" cy="0" r="20" fill="#0077e6" stroke="#38bdf8" stroke-width="1.2"/>
    <circle cx="0" cy="0" r="17" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="0.8"/>

    <!-- Power Symbol -->
    <path d="M-7 -4 A9 9 0 1 0 7 -4" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/>
    <line x1="0" y1="-9" x2="0" y2="0" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/>
  </g>
  <text x="378" y="258" font-family="'SF Pro Text', -apple-system, sans-serif" font-size="9" font-weight="800" fill="#475569" text-anchor="middle" letter-spacing="0.5">OUTPUT</text>

  <!-- ==================== BINDING POSTS ==================== -->
  <!-- Left: Negative Output (Black) -->
  <g transform="translate(130, 240)">
    <!-- Label -->
    <text x="0" y="-18" font-family="'SF Pro Display', sans-serif" font-size="16" font-weight="900" fill="#1e293b" text-anchor="middle">−</text>
    <text x="0" y="-6" font-family="'SF Pro Text', sans-serif" font-size="8.5" font-weight="800" fill="#64748b" text-anchor="middle">GND / −</text>

    <!-- Post Shadow -->
    <circle cx="0" cy="4" r="22" fill="#0d131f" opacity="0.3" filter="url(#pSoftShadow)"/>

    <!-- Chrome Flanged Collar -->
    <circle cx="0" cy="0" r="20" fill="url(#pChromeBase)"/>
    <circle cx="0" cy="0" r="17" fill="none" stroke="#ffffff" stroke-width="0.8" opacity="0.7"/>

    <!-- Black Ribbed Cap -->
    <circle cx="0" cy="0" r="15" fill="url(#pTermBlack)"/>
    <!-- Knurl grooves -->
    <circle cx="0" cy="0" r="13" fill="none" stroke="#3b4252" stroke-width="2.2" stroke-dasharray="2.8 1.8"/>

    <!-- Banana Plug Center Core (Gold/Brass Plated Receptacle) -->
    <circle cx="0" cy="0" r="7" fill="url(#pGoldCore)"/>
    <circle cx="0" cy="0" r="4.5" fill="#080a0f" stroke="#251a02" stroke-width="0.8"/>

    <!-- Top Highlight -->
    <circle cx="-5" cy="-5" r="2.5" fill="#ffffff" opacity="0.4"/>
  </g>

  <!-- Right: Positive Output (Red) -->
  <g transform="translate(230, 240)">
    <!-- Label -->
    <text x="0" y="-18" font-family="'SF Pro Display', sans-serif" font-size="16" font-weight="900" fill="#dc2626" text-anchor="middle">+</text>
    <text x="0" y="-6" font-family="'SF Pro Text', sans-serif" font-size="8.5" font-weight="800" fill="#dc2626" text-anchor="middle">OUT / +</text>

    <!-- Post Shadow -->
    <circle cx="0" cy="4" r="22" fill="#0d131f" opacity="0.3" filter="url(#pSoftShadow)"/>

    <!-- Chrome Flanged Collar -->
    <circle cx="0" cy="0" r="20" fill="url(#pChromeBase)"/>
    <circle cx="0" cy="0" r="17" fill="none" stroke="#ffffff" stroke-width="0.8" opacity="0.7"/>

    <!-- Red Ribbed Cap -->
    <circle cx="0" cy="0" r="15" fill="url(#pTermRed)"/>
    <!-- Knurl grooves -->
    <circle cx="0" cy="0" r="13" fill="none" stroke="#ff786e" stroke-width="2.2" stroke-dasharray="2.8 1.8" opacity="0.7"/>

    <!-- Banana Plug Center Core (Gold/Brass Plated Receptacle) -->
    <circle cx="0" cy="0" r="7" fill="url(#pGoldCore)"/>
    <circle cx="0" cy="0" r="4.5" fill="#200502" stroke="#400b05" stroke-width="0.8"/>

    <!-- Top Highlight -->
    <circle cx="-5" cy="-5" r="2.5" fill="#ffffff" opacity="0.5"/>
  </g>

  <!-- Chassis Ventilation Slots (Bottom Right under screen) -->
  <g opacity="0.45">
    <rect x="290" y="246" width="3" height="12" rx="1.5" fill="#1e2532"/>
    <rect x="296" y="246" width="3" height="12" rx="1.5" fill="#1e2532"/>
    <rect x="302" y="246" width="3" height="12" rx="1.5" fill="#1e2532"/>
    <rect x="308" y="246" width="3" height="12" rx="1.5" fill="#1e2532"/>
  </g>
</svg>`;
}

function gaugeSvg(id, c1, c2) {
  /* 220° arc, open at the bottom; dash length is a fraction of ARC_LEN (368.61). */
  const d = 'M49.79 152.83 A96 96 0 1 1 230.21 152.83';
  return `
<svg viewBox="0 0 280 200" class="gsvg" aria-hidden="true">
  <defs><linearGradient id="${id}" x1="0" y1="1" x2="1" y2="0">
    <stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs>
  <path d="${d}" fill="none" stroke="#dbe3f0" stroke-width="22" stroke-linecap="round"/>
  <path data-r="${id}Arc" d="${d}" fill="none" stroke="url(#${id})" stroke-width="22" stroke-linecap="round" stroke-dasharray="0 1000"/>
</svg>`;
}

function fanSvg() {
  const blade = '<path d="M0 -4 C 4 -24, 22 -28, 30 -16 C 31 -6, 15 -3, 6 -1 Z"/>';
  const blades = [0, 1, 2, 3, 4].map(n => `<g transform="rotate(${n * 72})">${blade}</g>`).join('');
  return `
<svg viewBox="-55 -55 110 110" class="fansvg" aria-hidden="true">
  <defs>
    <radialGradient id="gFanWell" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#122a54"/>
      <stop offset="75%" stop-color="#08142a"/>
      <stop offset="100%" stop-color="#030814"/>
    </radialGradient>
    <filter id="fFanGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="3" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  <circle r="50" fill="url(#gFanWell)"/>
  <circle r="50" fill="none" stroke="rgba(0,0,0,0.5)" stroke-width="2"/>
  <circle r="46" fill="none" stroke="#0091ff" stroke-width="3" opacity="0.85" filter="url(#fFanGlow)"/>
  <circle r="41" fill="none" stroke="#00d4ff" stroke-width="1.8" stroke-dasharray="4 6" opacity="0.5"/>
  <g class="fanrot" data-r="fanRot" fill="#3ea1ff">
    ${blades}
    <circle r="7" fill="#cfe6ff" stroke="#1d78ff" stroke-width="1"/>
    <circle r="2.5" fill="#0f2c63"/>
  </g>
</svg>`;
}

/* ------------------------------------------------------------------ */
/*  Styles                                                             */
/* ------------------------------------------------------------------ */
const STYLE = `ha-card{display:block;position:relative;overflow:hidden;border:0;border-radius:32px;width:100%;
  background:#d4e0f0;
  box-shadow:0 16px 40px rgba(40,60,100,.22);
  font-family:system-ui,-apple-system,"SF Pro Display","Segoe UI",Roboto,sans-serif;
  color:#1e293b;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}
*,*:before,*:after{box-sizing:border-box}
button{font:inherit;border:0;background:none;padding:0;cursor:pointer}
svg{display:inline-block;vertical-align:middle}

.wrap{display:flex;min-height:100%;width:100%}
.shell{display:flex;flex-direction:row;align-items:stretch;width:100%;min-height:100%}

/* ---- Sidebar ---- */
.side{width:72px;background:linear-gradient(180deg,#101726 0%,#0d131f 100%);display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:22px 0;flex-shrink:0}
.nav{display:flex;flex-direction:column;gap:14px;width:100%;align-items:center}
.nav button{width:46px;height:46px;border-radius:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#64748b;background:transparent;border:0;cursor:pointer;transition:.2s;font-size:10px;font-weight:600;padding:2px}
.nav button .ni{display:flex;align-items:center;justify-content:center}
.nav button .ni svg{width:22px;height:22px}
.nav button:hover{color:#cbd5e1;background:rgba(255,255,255,.05)}
.nav button.active{background:linear-gradient(135deg,#0084ff,#0050c8);color:#fff;box-shadow:0 0 16px rgba(0,132,255,.55),inset 0 1px 0 rgba(255,255,255,.4)}
.nav button span:not(.ni){display:none}

.sfoot{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:10px;color:#64748b;text-align:center}
.sfoot .bolt{width:36px;height:36px;border-radius:12px;background:rgba(0,132,255,.15);display:flex;align-items:center;justify-content:center;color:#0084ff;box-shadow:0 0 14px rgba(0,132,255,.35)}
.sfoot .bolt svg{width:20px;height:20px}
.sfoot b{color:#94a3b8;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.06em}

.mnav{display:none}

/* ---- Main Shell ---- */
.main{flex:1;padding:18px 22px;display:flex;flex-direction:column;gap:14px;min-width:0;
  background:radial-gradient(circle at 50% 10%,rgba(255,255,255,.35) 0%,transparent 70%)}

/* ---- Glassmorphism card base ---- */
.glass{background:rgba(255,255,255,.52);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);
  border:1px solid rgba(255,255,255,.85);border-radius:24px;
  box-shadow:0 6px 20px rgba(50,70,110,.08),inset 0 1px 1px rgba(255,255,255,.95)}

/* ---- Header ---- */
.head{display:flex;align-items:center;justify-content:space-between;gap:12px}
.head .title h1{font-size:24px;font-weight:800;color:#0f172a;margin:0;letter-spacing:-.02em}
.head .title p{font-size:13px;font-weight:500;color:#64748b;margin:1px 0 0}
.chips{display:flex;align-items:center;gap:8px}
.chip{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:18px;
  background:rgba(255,255,255,.55);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.85);
  box-shadow:0 2px 8px rgba(50,70,110,.06);font-size:12.5px;font-weight:600;color:#334155}
.chip svg{width:16px;height:16px;color:#64748b}
.chip.online .dot{width:8px;height:8px;border-radius:50%;background:#00c853;box-shadow:0 0 8px #00c853}
.chip.online.off .dot{background:#ef4444;box-shadow:0 0 8px #ef4444}
.chip.online .row{display:inline-flex;align-items:center;gap:6px}
.chip.online small{display:none}
.chip.wifi .bars{display:inline-flex;align-items:flex-end;gap:1.5px;height:12px}
.chip.wifi .bars i{width:2.5px;background:#334155;border-radius:.8px}

/* Alerts & Banner */
.alert{display:none;align-items:center;justify-content:space-between;gap:10px;padding:10px 16px;border-radius:18px;background:rgba(239,68,68,.12);border:1px solid rgba(239,68,68,.35);color:#b91c1c;font-size:13.5px;font-weight:600}
.alert.show{display:flex}
.alert.warn{background:rgba(245,158,11,.12);border-color:rgba(245,158,11,.35);color:#b45309}
.banner{display:none;padding:10px 16px;border-radius:18px;background:rgba(0,132,255,.1);border:1px solid rgba(0,132,255,.3);color:#0369a1;font-size:13.5px;font-weight:600}
.banner.show{display:block}

/* ---- Row 1: PSU + Gauges + Stats ---- */
.row1{display:grid;grid-template-columns:360px minmax(0,1.45fr) minmax(0,0.85fr);gap:14px;align-items:stretch}
.psu-cell{display:flex;align-items:center;justify-content:center;padding:4px 6px;background:transparent;border:0;box-shadow:none}
.psu{width:100%;max-height:240px;height:auto;display:block;filter:drop-shadow(0 12px 24px rgba(15,23,42,.16));transition:filter .2s ease}
.psu:hover{filter:drop-shadow(0 16px 30px rgba(15,23,42,.22))}
.psu [data-action]{cursor:pointer}

.rightcol{display:flex;flex-direction:column;gap:12px}

/* Gauges card */
.gauges{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:14px 18px 10px}
.gauge{display:flex;flex-direction:column;align-items:center;text-align:center;position:relative}
.gbox{width:100%;max-width:190px;position:relative;margin:0 auto}
.gbox svg{width:100%;height:auto;display:block}
.gtxt{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding-top:14px}
.gico{width:20px;height:20px;margin-bottom:2px}
.gico svg{width:20px;height:20px}
.g-v .gico{color:#0084ff;filter:drop-shadow(0 0 6px rgba(0,132,255,.5))}
.g-a .gico{color:#00c853;filter:drop-shadow(0 0 6px rgba(0,200,83,.5))}
.gnum{font-size:30px;font-weight:800;color:#0f172a;line-height:1;letter-spacing:-.02em}
.gunit{font-size:15px;font-weight:700;color:#64748b;margin-left:2px}
.gset{font-size:11.5px;font-weight:600;color:#64748b;margin-top:4px;padding:3px 8px;border-radius:10px;background:rgba(0,0,0,.04)}

/* Col3: Top mini metrics (Power & Energy) */
.col3{display:flex;flex-direction:column;gap:12px;justify-content:space-between}
.stat{position:relative;overflow:hidden;padding:12px 16px;border-radius:20px;display:flex;flex-direction:column;justify-content:space-between;flex:1}
.sh{display:flex;align-items:center;gap:5px;font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;letter-spacing:.05em}
.sh svg{width:14px;height:14px}
.sv{display:flex;align-items:baseline;gap:4px;z-index:2;position:relative}
.sv span{font-size:26px;font-weight:800;color:#0f172a;line-height:1}
.sv small{font-size:13px;font-weight:600;color:#64748b}

.spark{position:absolute;right:0;bottom:0;width:55%;height:46px;z-index:1;pointer-events:none}
.ebars{position:absolute;right:14px;bottom:12px;display:flex;align-items:flex-end;gap:3px;height:24px;z-index:2}
.ebars i{width:5px;border-radius:2px;background:rgba(0,200,83,.2);transition:.2s}
.ebars i:nth-child(1){height:7px}
.ebars i:nth-child(2){height:12px}
.ebars i:nth-child(3){height:18px}
.ebars i:nth-child(4){height:24px}
.ebars i.on{background:#00c853;box-shadow:0 0 10px rgba(0,200,83,.6)}

/* ---- Row 2: Sliders and Output buttons ---- */
.row2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) 200px;gap:12px;align-items:stretch}
.ctl{padding:12px 16px;border-radius:20px;display:flex;flex-direction:column;justify-content:space-between;gap:8px}
.ctl.locked{opacity:.65;pointer-events:none}
.ctl .ch{display:flex;align-items:center;justify-content:space-between;font-size:13.5px;font-weight:700;color:#334155}
.ctl .ch .val{font-size:16px;font-weight:800;color:#0f172a;background:rgba(255,255,255,.75);padding:3px 10px;border-radius:12px;border:1px solid rgba(255,255,255,.9);box-shadow:0 2px 6px rgba(50,70,110,.06)}
.ctl .ch .i{display:inline-flex;align-items:center;gap:4px}
.ctl .ch .i svg{width:16px;height:16px}
.ctl .ch .ib svg{color:#0084ff}
.ctl .ch .ig svg{color:#00c853}
.sl{display:flex;align-items:center;gap:8px}
.rb{width:32px;height:32px;border-radius:10px;background:rgba(255,255,255,.7);border:1px solid rgba(255,255,255,.9);box-shadow:0 2px 6px rgba(50,70,110,.1);display:flex;align-items:center;justify-content:center;cursor:pointer;color:#334155;font-size:15px;font-weight:700;transition:.15s}
.rb:hover{background:#fff;box-shadow:0 3px 8px rgba(50,70,110,.15)}
.rb:active{transform:scale(.94)}

input[type="range"]{-webkit-appearance:none;appearance:none;width:100%;height:8px;border-radius:4px;outline:none;background:rgba(200,215,235,.6);box-shadow:inset 0 1px 3px rgba(0,0,0,.15);cursor:pointer}
.ctlV input[type="range"]{background:linear-gradient(to right,#0084ff 0%,#0084ff var(--p,0%),rgba(200,215,235,.6) var(--p,0%),rgba(200,215,235,.6) 100%)}
.ctlA input[type="range"]{background:linear-gradient(to right,#00c853 0%,#00c853 var(--p,0%),rgba(200,215,235,.6) var(--p,0%),rgba(200,215,235,.6) 100%)}
input[type="range"]::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:22px;height:22px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#ffffff 0%,#d8e2f0 100%);box-shadow:0 2px 8px rgba(40,60,100,.3),0 0 0 1px rgba(255,255,255,.9);cursor:pointer;transition:transform .1s}
input[type="range"]::-webkit-slider-thumb:hover{transform:scale(1.12)}
input[type="range"]::-moz-range-thumb{width:22px;height:22px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#ffffff 0%,#d8e2f0 100%);box-shadow:0 2px 8px rgba(40,60,100,.3),0 0 0 1px rgba(255,255,255,.9);border:0;cursor:pointer}

.outp{padding:8px;border-radius:20px;display:flex;flex-direction:column;justify-content:center}
.obtns{display:flex;gap:8px;height:100%}
.ob{flex:1;border-radius:16px;border:0;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;font-size:14px;font-weight:700;transition:.15s}
.ob svg{width:22px;height:22px}
.ob.on{background:radial-gradient(ellipse at 50% 20%,#38bdf8 0%,#0077ff 55%,#0047b3 100%);color:#fff;box-shadow:0 0 32px rgba(0,132,255,.75),0 4px 16px rgba(0,70,200,.4),inset 0 1px 0 rgba(255,255,255,.55)}
.ob.on:active{transform:scale(.97)}
.ob.on:disabled{opacity:.6;box-shadow:none;cursor:not-allowed}
.ob.offb{background:linear-gradient(180deg,#334155,#1e293b);color:#cbd5e1;border:1px solid rgba(255,255,255,.12);box-shadow:0 3px 10px rgba(15,23,42,.3)}
.ob.offb:active{transform:scale(.97)}
.ob.offb:disabled{opacity:.6;cursor:not-allowed}

/* ---- Quick Presets Row ---- */
.quick{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 12px;border-radius:20px;flex-wrap:nowrap;overflow:hidden;width:100%;box-sizing:border-box}
.qt{display:flex;align-items:center;gap:4px;font-size:13px;font-weight:700;color:#1e293b;white-space:nowrap;flex-shrink:0}
.qt svg{width:16px;height:16px;color:#ffb703}
.pre{flex:1 1 auto;min-width:0;padding:5px 6px;border-radius:11px;background:linear-gradient(180deg,#f8faff,#e5ebf5);box-shadow:0 2px 5px rgba(50,70,110,.08),inset 0 1px 0 #fff;text-align:center;font-size:11.5px;font-weight:600;line-height:1.2;color:#2f3b5c;border:1px solid rgba(255,255,255,.9);white-space:nowrap;flex-shrink:0;cursor:pointer;transition:.15s}
.pre.act{background:linear-gradient(180deg,#2b84ff,#0056d6);color:#fff;border-color:transparent;box-shadow:0 0 14px rgba(0,110,255,.55),inset 0 1px 0 rgba(255,255,255,.4)}
.pre:disabled{opacity:.6}
.qsep{width:1px;height:24px;margin:0 2px;background:rgba(80,100,150,.2);flex-shrink:0}
.cb{flex:1.2 1 auto;min-width:0;display:inline-flex;align-items:center;justify-content:center;gap:4px;padding:5px 6px;border-radius:11px;background:linear-gradient(180deg,#f8faff,#e5ebf5);box-shadow:0 2px 5px rgba(50,70,110,.08),inset 0 1px 0 #fff;font-size:11.5px;font-weight:600;color:#26324f;white-space:nowrap;border:1px solid rgba(255,255,255,.9);flex-shrink:0;cursor:pointer;transition:.15s}
.cb svg{width:16px;height:16px;flex:none}
.cb.life svg{color:#00c853}.cb.lead svg{color:#26324f}
.cb:disabled{opacity:.6}

/* ---- Row 4: Bottom row (Chart + Protections + Fan) ---- */
.row4{display:grid;grid-template-columns:minmax(0,2.5fr) minmax(0,1.15fr) 130px;gap:12px;align-items:stretch}

.chartc{padding:12px 16px;border-radius:22px;min-width:0;display:flex;flex-direction:column;gap:6px}
.tabs{display:flex;align-items:center;justify-content:space-between;margin-bottom:2px}
.tab{display:inline-flex;align-items:center;gap:5px;padding:5px 12px;border-radius:12px;background:rgba(255,255,255,.6);border:1px solid rgba(255,255,255,.8);font-size:12px;font-weight:700;color:#475569;cursor:pointer;transition:.15s}
.tab svg{width:16px;height:16px}
.tab.act{background:linear-gradient(180deg,#2b84ff,#0056d6);color:#fff;border-color:transparent;box-shadow:0 0 12px rgba(0,110,255,.55),inset 0 1px 0 rgba(255,255,255,.4)}
.legend{display:flex;gap:10px;font-size:11.5px;font-weight:600;color:#64748b}
.legend span{display:inline-flex;align-items:center;gap:4px}
.legend i{width:7px;height:7px;border-radius:50%}
.legend i.lv{background:#0084ff}
.legend i.li{background:#00c853}
.legend i.lp{background:#ff9800}
.pane{display:none;width:100%}.pane.act{display:block}
.chart{width:100%;height:175px;display:block}

.prot{padding:12px 16px;border-radius:22px;display:flex;flex-direction:column;gap:8px}
.prot h3{display:flex;align-items:center;gap:6px;font-size:13.5px;font-weight:700;color:#1e293b;margin:0}
.prot h3 svg{width:17px;height:17px;color:#0084ff}
.pl{display:flex;flex-direction:column;gap:6px;margin-top:2px}
.pl .it{display:flex;align-items:center;gap:7px;font-size:12.5px;font-weight:600;color:#334155}
.pl .it svg{width:15px;height:15px;color:#00c853;flex:none}
.pl .it.bad svg{color:#ef4444}
.pl .it.na svg{color:#94a3b8}

.fanc{padding:12px 14px;border-radius:22px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;text-align:center}
.fanc h3{font-size:12px;font-weight:700;color:#64748b;margin:0;text-transform:uppercase;letter-spacing:.05em}
.fanc .fansvg{width:86px;height:86px;display:block;margin:2px auto}
.fanc .fmode{font-size:15px;font-weight:800;color:#0084ff}

@media (prefers-reduced-motion:reduce){.fanrot{animation:none}}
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
      <div class="glass ctl" data-r="ctlV"><div class="ch"><span class="i ib">${ICON.bolt}</span>${esc(t('voltage'))}<span class="val" data-r="vVal">—</span></div>
        <div class="sl"><button class="rb" data-action="vminus" data-r="vm" aria-label="−">${ICON.minus}</button>
          <input type="range" data-slider="v" data-r="vSlider" min="0" max="60" step="0.01" value="0" aria-label="${esc(t('voltage'))}">
          <button class="rb" data-action="vplus" data-r="vp" aria-label="+">${ICON.plus}</button></div></div>
      <div class="glass ctl" data-r="ctlA"><div class="ch"><span class="i ig">${ICON.pulse}</span>${esc(t('current'))}<span class="val" data-r="aVal">—</span></div>
        <div class="sl"><button class="rb" data-action="iminus" data-r="im" aria-label="−">${ICON.minus}</button>
          <input type="range" data-slider="i" data-r="aSlider" min="0" max="20" step="0.01" value="0" aria-label="${esc(t('current'))}">
          <button class="rb" data-action="iplus" data-r="ip" aria-label="+">${ICON.plus}</button></div></div>
      <div class="glass outp"><div class="obtns">
          <button class="ob on" data-action="on" data-r="onBtn">${ICON.power}${esc(t('on_btn'))}</button>
          <button class="ob offb" data-action="off" data-r="offBtn">${ICON.stop}${esc(t('off_btn'))}</button></div>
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
      case 'toggle': return this._state('output') === 'on' ? this._turnOff() : this._turnOn();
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
    this._txt(r.psuV, Number.isFinite(s.v) ? s.v.toFixed(2) : '--.--');
    this._txt(r.psuA, Number.isFinite(s.i) ? s.i.toFixed(3) : '-.---');
    this._txt(r.psuW, Number.isFinite(s.p) ? s.p.toFixed(2) : '--.--');
    if (r.psuSetV) this._txt(r.psuSetV, Number.isFinite(s.vs) ? s.vs.toFixed(2) + 'V' : '--.--V');
    if (r.psuSetI) this._txt(r.psuSetI, Number.isFinite(s.is) ? s.is.toFixed(3) + 'A' : '-.---A');
    if (r.psuModeTxt) {
      const mode = (s.mode || 'CV').toUpperCase();
      this._txt(r.psuModeTxt, mode);
      const isCC = mode === 'CC';
      if (r.psuModeBox) {
        r.psuModeBox.setAttribute('fill', isCC ? '#451a03' : '#052e16');
        r.psuModeBox.setAttribute('stroke', isCC ? '#d97706' : '#16a34a');
      }
      r.psuModeTxt.setAttribute('fill', isCC ? '#fbbf24' : '#22c55e');
    }
    if (r.psuOutTxt) {
      const on = s.out === 'on';
      this._txt(r.psuOutTxt, on ? 'OUT:ON' : 'OUT:OFF');
      if (r.psuOutBox) {
        r.psuOutBox.setAttribute('fill', on ? '#082f49' : '#18181b');
        r.psuOutBox.setAttribute('stroke', on ? '#0284c7' : '#3f3f46');
      }
      r.psuOutTxt.setAttribute('fill', on ? '#38bdf8' : '#71717a');
      if (r.psuGlow) r.psuGlow.style.opacity = on ? '0.75' : '0';
      if (r.psuBtnCap) {
        r.psuBtnCap.setAttribute('fill', on ? '#0077e6' : '#1e293b');
        r.psuBtnCap.setAttribute('stroke', on ? '#38bdf8' : '#475569');
      }
    }
    if (r.psuLockTxt && r.psuLockBox) {
      r.psuLockTxt.style.display = this._locked ? '' : 'none';
      r.psuLockBox.style.display = this._locked ? '' : 'none';
    }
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
