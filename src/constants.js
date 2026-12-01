const CARD_VERSION = '2026.12.1-beta';

const DEFAULT_CONFIG = {
  name: 'XY6020L',
  language: 'uk',
  safe_mode: true, // Режим моніторингу без запису в БЖ для захисту АКБ
  entities: {
    voltage: 'sensor.xy6020l_vout',
    current: 'sensor.xy6020l_iout',
    power: 'sensor.xy6020l_pout',
    energy: 'sensor.xy6020l_energy_total',
    voltage_set: 'number.xy6020l_v_set',
    current_set: 'number.xy6020l_i_set',
    output: 'switch.xy6020l_output',
    mode: 'sensor.xy6020l_mode',
    protection: 'sensor.xy6020l_protection',
    temperature: 'sensor.xy6020l_t_in',
    wifi: 'sensor.xy6020l_wifi_signal',
    link: 'binary_sensor.xy6020l_xy6020l_link'
  }
};

const I18N = {
  uk: {
    title: 'XY6020L',
    subtitle: 'Smart Power Supply',
    safe_banner_title: 'Безпечний режим моніторингу',
    safe_banner_desc: 'Зміна напруги та струму вимкнена для захисту акумулятора під час налаштування системи.',
    nav_home: 'Головна',
    nav_charts: 'Графіки',
    nav_profiles: 'Профілі',
    nav_settings: 'Налаштування',
    nav_logs: 'Журнал',
    nav_about: 'Про пристрій',
    voltage: 'Напруга',
    current: 'Струм',
    power: 'Потужність',
    energy: 'Енергія',
    set_target: 'Уставка',
    read_only: 'Лише моніторинг',
    status_online: 'Онлайн',
    status_offline: 'Офлайн',
    protections: 'Захисти',
    fan: 'Вентилятор',
    fan_auto: 'Авто',
    output_on: 'Увімкнено',
    output_off: 'Вимкнено',
    mode_cv: 'Постійна напруга (CV)',
    mode_cc: 'Постійний струм (CC)',
    time: 'Час'
  },
  en: {
    title: 'XY6020L',
    subtitle: 'Smart Power Supply',
    safe_banner_title: 'Safe Monitoring Mode',
    safe_banner_desc: 'Voltage and current controls are locked to protect the battery during initial configuration.',
    nav_home: 'Dashboard',
    nav_charts: 'Charts',
    nav_profiles: 'Profiles',
    nav_settings: 'Settings',
    nav_logs: 'Logs',
    nav_about: 'About',
    voltage: 'Voltage',
    current: 'Current',
    power: 'Power',
    energy: 'Energy',
    set_target: 'Set Target',
    read_only: 'Monitoring Only',
    status_online: 'Online',
    status_offline: 'Offline',
    protections: 'Protections',
    fan: 'Fan',
    fan_auto: 'Auto',
    output_on: 'Active',
    output_off: 'Inactive',
    mode_cv: 'Constant Voltage (CV)',
    mode_cc: 'Constant Current (CC)',
    time: 'Time'
  }
};
