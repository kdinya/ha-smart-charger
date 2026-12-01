// === Module: src/constants.js ===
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
/*  Defaults & Entity Patterns                                         */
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

const ENTITY_SEARCH_PATTERNS = {
  voltage: ['vout', 'vikhidna_napruga_vout', 'vykhidna_napruga_vout', 'voltage', 'napruga'],
  current: ['iout', 'vikhidnii_strum_iout', 'vykhidnyi_strum_iout', 'current', 'strum'],
  power: ['pout', 'vikhidna_potuzhnist_pout', 'vykhidna_potuzhnist_pout', 'power', 'potuzhnist'],
  energy: ['energy_total', 'energiya_vsogo_energy', 'enerhiya_vsoho_energy', 'session_wh', 'energy'],
  voltage_set: ['v_set', 'napruga_ustavka_v_set', 'v_set_num', 'voltage_set'],
  current_set: ['i_set', 'strum_obmezhennya_i_set', 'i_set_num', 'current_set'],
  output: ['output', 'vikhid_output', 'output_sw'],
  link: ['link', 'zv_iazok_z_bzh_link', 'zv_yazok_z_bzh_link', 'xy6020l_link', 'status'],
  temperature: ['t_in', 'temperatura_vnutrishnya_t_in', 'temperature'],
  wifi: ['wifi_signal', 'wi_fi_signal', 'wifi'],
  protection: ['protection', 'stan_zakhistu_protection', 'protect_txt'],
  mode: ['mode', 'rezhim_cv_cc', 'mode_txt'],
  ovp: ['ovp', 'ovp_maks_vikhidna_napruga_ovp', 'ovp_num'],
  ocp: ['ocp', 'ocp_maks_strum_ocp', 'ocp_num'],
  otp: ['otp', 'otp_maks_temperatura_otp', 'otp_num'],
  soft_start: ['soft_start', 'plavnii_start_soft_start'],
  clear_protection: ['clear_protection', 'skinuti_zakhist_clear_protection']
};

const DEFAULT_PRESETS = [
  { voltage: 5, currentValue: 1 }, { voltage: 12, currentValue: 1 },
  { voltage: 12, currentValue: 2 }, { voltage: 24, currentValue: 1 }
];

const PROFILES = {
  life: {
    configs: [{ id: '4s', cells: 4, label: '4S · 12.8 V' }, { id: '8s', cells: 8, label: '8S · 25.6 V' },
              { id: '16s', cells: 16, label: '16S · 51.2 V' }],
    targets: [{ id: '350', cv: 3.50 }, { id: '360', cv: 3.60 }, { id: '365', cv: 3.65 }],
    defTarget: '360', rates: [0.1, 0.2, 0.3], defRate: 0.2,
    ahLimit: 1.1, timeFactor: 1.3, cutoffC: 0.05
  },
  lead: {
    subtypes: [
      { id: 'agm', name: 'lead_agm', cv: 2.45, floatV: 2.27 },
      { id: 'gel', name: 'lead_gel', cv: 2.40, floatV: 2.25 },
      { id: 'flood', name: 'lead_flood', cv: 2.45, floatV: 2.25 }
    ],
    configs: [{ id: '12', cells: 6, label: 'lead_12' }, { id: '24', cells: 12, label: 'lead_24' }],
    defSubtype: 'agm', defCfg: '12', rates: [0.1, 0.15, 0.2], defRate: 0.1,
    ahLimit: 1.2, timeFactor: 1.5, cutoffC: 0.03
  }
};

const OTP_LIMIT = 60;
const ARC_LEN = 96 * (Math.PI * 220 / 180);

const ICON = {
  bolt: '<svg viewBox="0 0 24 24" class="ic"><path fill="currentColor" d="M11 15H6l7-14v8h5l-7 14v-8z"/></svg>',
  pulse: '<svg viewBox="0 0 24 24" class="ic"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M3 12h4l3-8 4 16 3-8h4"/></svg>',
  power: '<svg viewBox="0 0 24 24" class="ic"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" d="M12 2v10M18.36 5.64A9 9 0 1 1 5.64 5.64"/></svg>',
  stop: '<svg viewBox="0 0 24 24" class="ic"><rect x="5" y="5" width="14" height="14" rx="3" fill="currentColor"/></svg>',
  lock: '<svg viewBox="0 0 24 24" class="ic"><path fill="currentColor" d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1s3.1 1.39 3.1 3.1v2z"/></svg>',
  unlock: '<svg viewBox="0 0 24 24" class="ic"><path fill="currentColor" d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6h2c0-1.71 1.39-3.1 3.1-3.1s3.1 1.39 3.1 3.1v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"/></svg>',
  home: '<svg viewBox="0 0 24 24" class="ic"><path fill="currentColor" d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>',
  chart: '<svg viewBox="0 0 24 24" class="ic"><path fill="currentColor" d="M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z"/></svg>',
  profiles: '<svg viewBox="0 0 24 24" class="ic"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" d="M4 6h16M4 12h16M4 18h16M8 4v4M16 10v4M10 16v4"/></svg>',
  gear: '<svg viewBox="0 0 24 24" class="ic"><path fill="currentColor" d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54A.484.484 0 0 0 14 2h-4c-.25 0-.46.18-.49.42l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.63 8.49c-.14.22-.09.5.12.61l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.14-.22.09-.5-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/></svg>',
  log: '<svg viewBox="0 0 24 24" class="ic"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h6"/></svg>',
  info: '<svg viewBox="0 0 24 24" class="ic"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" d="M12 8h.01M11 12h1v4h1M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z"/></svg>',
  thermo: '<svg viewBox="0 0 24 24" class="ic"><path fill="currentColor" d="M15 13V5c0-1.66-1.34-3-3-3S9 3.34 9 5v8a5 5 0 1 0 6 0zm-3-9c.55 0 1 .45 1 1v4h-2V5c0-.55.45-1 1-1z"/></svg>',
  fanmini: '<svg viewBox="0 0 24 24" class="ic"><path fill="currentColor" d="M12 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm0-9C9 2 7 4.5 7 7c0 1.9 1 3.5 2.6 4.3C7.2 11.7 5.3 11 3.8 11 1.7 11 0 12.7 0 14.8c0 2.5 2.5 4.5 5 4.5 1.9 0 3.5-1 4.3-2.6.4 2.4-.3 4.3-.3 5.8 0 2.1 1.7 3.8 3.8 3.8 2.5 0 4.5-2.5 4.5-5 0-1.9-1-3.5-2.6-4.3 2.4-.4 4.3.3 5.8.3 2.1 0 3.8-1.7 3.8-3.8 0-2.5-2.5-4.5-5-4.5-1.9 0-3.5 1-4.3 2.6-.4-2.4.3-4.3.3-5.8C20.3 3.7 18.6 2 16.5 2c-.8 0-1.5.3-2.1.8-.7-.5-1.5-.8-2.4-.8z"/></svg>',
  shield: '<svg viewBox="0 0 24 24" class="ic"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4"/></svg>',
  star: '<svg viewBox="0 0 24 24" class="ic"><path fill="#f59e0b" d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>',
  battery: '<svg viewBox="0 0 24 24" class="ic"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M4 6h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zm18 5v2"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" class="ic"><rect x="3" y="4" width="18" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path stroke="currentColor" stroke-width="2" d="M16 2v4M8 2v4M3 10h18"/></svg>',
  minus: '<svg viewBox="0 0 24 24" class="ic"><path fill="currentColor" d="M19 13H5v-2h14v2z"/></svg>',
  plus: '<svg viewBox="0 0 24 24" class="ic"><path fill="currentColor" d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>',
  cross: '<svg viewBox="0 0 24 24" class="ic"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" d="M18 6L6 18M6 6l12 12"/></svg>',
  check: '<svg viewBox="0 0 24 24" class="ic"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>'
};

const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const BAD_STATES = ['unknown', 'unavailable', 'none', ''];
