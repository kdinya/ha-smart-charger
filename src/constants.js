// === Module: src/constants.js ===
const CARD_VERSION = '2026.12.1-beta';

/* ------------------------------------------------------------------ */
/*  Localization                                                       */
/* ------------------------------------------------------------------ */
const I18N = {
  uk: {
    esp32: 'ESP32', lbl_temp_psu: 'БЖ', lbl_temp_esp: 'ESP', esp_on: 'ESP32 онлайн', esp_off: 'ESP32 немає в мережі',
    ch_title: 'Усі параметри', ch_hint: 'Кожен параметр має власну шкалу: ліва вісь — перший вибраний, права — другий.',
    ch_none: 'Вибери хоча б один параметр', ch_nodata: 'Ще немає даних за цей період', ch_loading: 'Завантаження історії…',
    w15: '15 хв', w60: '1 год', w360: '6 год', w1440: '24 год',
    s_vout: 'Напруга виходу', s_iout: 'Струм виходу', s_pout: 'Потужність', s_vin: 'Вхідна напруга',
    s_tin: 'Температура БЖ (внутр.)', s_tex: 'Температура зовн. датчика', s_tesp: 'Температура ESP32',
    s_ah: 'Ємність за сесію', s_wh: 'Енергія за сесію', s_r: 'Опір навантаження', s_rssi: 'Wi‑Fi сигнал',
    set_title: 'Налаштування', grp_prot: 'Захист (M0)', grp_auto: 'Автоматика ESP', grp_mem: 'Пам’ять M1–M9',
    grp_psu: 'Налаштування БЖ', grp_info: 'Інформація про БЖ', grp_esp: 'ESP32', grp_other: 'Інше',
    set_empty: 'Сутності пристрою не знайдено. Перевір, що ESPHome-пристрій доданий у Home Assistant.',
    set_confirm: 'Виконати «{x}»?', set_saved: 'Збережено: {x}', set_press: 'Виконати',
    lock_short_on: 'V/A заблоковано', lock_short_off: 'V/A розблоковано',
    sub: 'Smart Power Supply', online: 'Онлайн', offline: 'Немає зв’язку', auto: 'Авто',
    lock_on: 'Заблоковано', lock_off: 'Розблоковано',
    lock_title_on: 'Зміна напруги та струму заблокована. Натисни, щоб розблокувати.',
    lock_title_off: 'Зміна напруги та струму дозволена. Натисни, щоб заблокувати.',
    lock_v_title_on: 'Зміна напруги заблокована. Натисни, щоб розблокувати.',
    lock_v_title_off: 'Зміна напруги дозволена. Натисни, щоб заблокувати.',
    lock_a_title_on: 'Зміна струму заблокована. Натисни, щоб розблокувати.',
    lock_a_title_off: 'Зміна струму дозволена. Натисни, щоб заблокувати.',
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
    toast_locked: 'Зміни заблоковано — розблокуй замок біля повзунка',
    toast_locked_v: 'Напругу заблоковано — розблокуй замок біля V',
    toast_locked_a: 'Струм заблоковано — розблокуй замок біля A',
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
    ev_lock_v_on: 'Зміну напруги (V) заблоковано', ev_lock_v_off: 'Зміну напруги (V) розблоковано',
    ev_lock_a_on: 'Зміну струму (A) заблоковано', ev_lock_a_off: 'Зміну струму (A) розблоковано',
    alert_offline: 'Немає зв’язку з БЖ. Вихід може залишатися увімкненим — захисти працюють у БЖ та ESPHome.',
    alert_fault: 'Спрацював захист: {x}', alert_hot: 'Висока температура БЖ: {x} °C',
    chg_title: 'Заряджання', stage_cc: 'CC', stage_cv: 'CV', reg_cv: 'Стабілізація напруги (CV)', reg_cc: 'Стабілізація струму (CC)', reg_off: 'Вихід вимкнено', elapsed: 'Час', capacity: 'Ємність',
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
    lead_12: '12 В · 6 комірок', lead_24: '24 В · 12 комірок', cell: 'на комірку',
    confirm_unlock_v_title: 'Розблокування напруги',
    confirm_unlock_v_msg: 'Розблокувати регулювання вихідної напруги (V)? Переконайся, що встановлене значення є безпечним для підключеного обладнання або акумулятора.',
    confirm_unlock_a_title: 'Розблокування струму',
    confirm_unlock_a_msg: 'Розблокувати регулювання вихідного струму (A)? Переконайся, що значення струму є безпечним для підключеного пристрою або акумулятора.',
    confirm_unlock_title: 'Розблокування V / A',
    confirm_unlock_msg: 'Розблокувати регулювання напруги та струму? Випадкова зміна параметрів може пошкодити підключене навантаження або акумулятор.',
    confirm_unlock_btn: 'Розблокувати',
    param_current_val: 'Поточне значення',
    param_range: 'Діапазон',
    param_step: 'Крок',
    close: 'Закрити'
  },
  en: {
    esp32: 'ESP32', esp_on: 'ESP32 online', esp_off: 'ESP32 offline',
    ch_title: 'All parameters', ch_hint: 'Each parameter has its own scale: left axis is the first selected, right axis the second.',
    ch_none: 'Select at least one parameter', ch_nodata: 'No data for this period yet', ch_loading: 'Loading history…',
    w15: '15 min', w60: '1 h', w360: '6 h', w1440: '24 h',
    s_vout: 'Output voltage', s_iout: 'Output current', s_pout: 'Power', s_vin: 'Input voltage',
    s_tin: 'PSU temperature (internal)', s_tex: 'External probe temperature', s_tesp: 'ESP32 temperature',
    s_ah: 'Session capacity', s_wh: 'Session energy', s_r: 'Load resistance', s_rssi: 'Wi‑Fi signal',
    set_title: 'Settings', grp_prot: 'Protection (M0)', grp_auto: 'ESP automation', grp_mem: 'Memory M1–M9',
    grp_psu: 'PSU settings', grp_info: 'PSU information', grp_esp: 'ESP32', grp_other: 'Other',
    set_empty: 'No device entities found. Check that the ESPHome device is added to Home Assistant.',
    set_confirm: 'Run “{x}”?', set_saved: 'Saved: {x}', set_press: 'Run',
    lock_short_on: 'V/A locked', lock_short_off: 'V/A unlocked',
    sub: 'Smart Power Supply', online: 'Online', offline: 'No link', auto: 'Auto',
    lock_on: 'Locked', lock_off: 'Unlocked',
    lock_title_on: 'Voltage and current changes are locked. Tap to unlock.',
    lock_title_off: 'Voltage and current changes are allowed. Tap to lock.',
    lock_v_title_on: 'Voltage changes are locked. Tap to unlock.',
    lock_v_title_off: 'Voltage changes are allowed. Tap to lock.',
    lock_a_title_on: 'Current changes are locked. Tap to unlock.',
    lock_a_title_off: 'Current changes are allowed. Tap to lock.',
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
    toast_locked: 'Changes are locked — unlock with the padlock near the slider',
    toast_locked_v: 'Voltage is locked — unlock with the padlock near V',
    toast_locked_a: 'Current is locked — unlock with the padlock near A',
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
    ev_lock_v_on: 'Voltage (V) changes locked', ev_lock_v_off: 'Voltage (V) changes unlocked',
    ev_lock_a_on: 'Current (A) changes locked', ev_lock_a_off: 'Current (A) changes unlocked',
    alert_offline: 'No link to the power supply. Output may stay on — protections run in the PSU and ESPHome.',
    alert_fault: 'Protection tripped: {x}', alert_hot: 'High PSU temperature: {x} °C',
    chg_title: 'Charging', stage_cc: 'CC', stage_cv: 'CV', reg_cv: 'Voltage regulation (CV)', reg_cc: 'Current regulation (CC)', reg_off: 'Output off', elapsed: 'Time', capacity: 'Capacity',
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
    lead_12: '12 V · 6 cells', lead_24: '24 V · 12 cells', cell: 'per cell',
    confirm_unlock_v_title: 'Unlock Voltage',
    confirm_unlock_v_msg: 'Unlock output voltage (V) adjustment? Ensure the set value is safe for the connected device or battery.',
    confirm_unlock_a_title: 'Unlock Current',
    confirm_unlock_a_msg: 'Unlock output current (A) adjustment? Ensure the current limit is safe for the connected device or battery.',
    confirm_unlock_title: 'Unlock Voltage & Current',
    confirm_unlock_msg: 'Unlock voltage and current adjustments? Inadvertent changes may damage the load or battery.',
    confirm_unlock_btn: 'Unlock',
    param_current_val: 'Current value',
    param_range: 'Range',
    param_step: 'Step',
    close: 'Close'
  }
};

const PARAM_DESCRIPTIONS = {
  uk: {
    'lvp': 'LVP (Low Voltage Protection) — поріг мінімальної вхідної напруги. Якщо напруга живлення блоку падає нижче цього значення, вихід автоматично вимикається для захисту джерела живлення (наприклад, акумулятора від глибокого розряду).',
    'ovp': 'OVP (Over Voltage Protection) — поріг захисту за максимальною вихідною напругою. При перевищенні вихід миттєво вимикається для захисту навантаження.',
    'ocp': 'OCP (Over Current Protection) — апаратний захист за максимальним вихідним струмом. При перевищенні струму понад це значення вихід вимикається з сигналом аварії OCP.',
    'opp': 'OPP (Over Power Protection) — обмеження максимальної вихідної потужності (Вт). Захищає силові ключі, дросель і плату БЖ від тривалого теплового перевантаження.',
    'ohp h': 'OHP (години) (Over Hour Protection) — ліміт безперервної роботи в годинах. Вихід автоматично вимкнеться після заданого часу (0 — обмеження вимкнено).',
    'ohp m': 'OHP (хвилини) — додаткові хвилини для ліміту часу роботи OHP.',
    'oah': 'OAH (Over Ampere-Hour) — ліміт відданої ємності в А·год. Вихід знеструмлюється після передачі вказаної кількості А·год (0 — вимкнено). Корисно при дозованому заряді АКБ.',
    'owh': 'OWH (Over Watt-Hour) — ліміт переданої енергії у Вт·год. Автоматично знеструмлює навантаження після віддачі заданої кількості Вт·год (0 — вимкнено).',
    'otp': 'OTP (Over Temperature Protection) — тепловий захист силового блоку БЖ (°C). При перегріві радіатора вище цього значення вихід аварійно вимикається.',
    'power-on output': 'Power-on output — автоматичне увімкнення виходу при подачі основного живлення на БЖ. У вимкненому стані вихід після подачі живлення завжди залишається безпечно знеструмленим.',
    'clear protection': 'Clear protection — кнопка скидання активного захисту (тригери OVP, OCP, OPP тощо) в регістрі БЖ.',
    'clear and on': 'Clear and on — одночасне скидання аварійного прапорця захисту та повторне ввімкнення виходу БЖ.',
    'auto ovp': 'Auto OVP — автоматичне підняття порогу OVP на безпечну дельту вище поточної уставки напруги V_set для запобігання хибним спрацьовуванням.',
    'ramp time': 'Ramp time — тривалість плавного старту в секундах. Вихідна напруга плавно зростає від 0 до уставки, згладжуючи пускові струми на ємнісному навантаженні.',
    'soft start': 'Soft start — кнопка запуску виходу з плавним поступовим наростанням вихідної напруги.',
    'cutoff': 'Cutoff — функція автоматичного завершення роботи, коли струм заряджання падає нижче порогу протягом заданого часу (ознака повного заряду АКБ).',
    'cutoff current': 'Cutoff current — поріг струму відсічки (А), нижче якого фіксується завершення заряду акумулятора.',
    'cutoff delay': 'Cutoff delay — затримка відсічки в хвилинах. Струм повинен утримуватися нижче порогу протягом цього часу перед вимкненням виходу.',
    'memory slot': 'Memory slot — вибір номера комірки пам’яті (M0–M9) для запису або зчитування профілю налаштувань.',
    'recall slot': 'Recall slot — завантаження збережених параметрів напруги та струму з вибраної комірки пам’яті.',
    'save to slot': 'Save to slot — збереження поточних значень уставки напруги та струму у вибрану комірку пам’яті.',
    'key lock': 'Key lock — апаратне блокування енкодера та кнопок на передній панелі блоку живлення від випадкового натискання.',
    'buzzer': 'Buzzer — увімкнення/вимкнення звукового зумера при натисканні кнопок і спрацьовуванні захистів БЖ.',
    'backlight': 'Backlight — яскравість підсвітки екрана блоку живлення (0–5).',
    'sleep': 'Sleep — час бездіяльності в секундах, після якого екран БЖ приглушується (0 — екран активний постійно).',
    'temp unit': 'Temp unit — вибір одиниць відображення температури на екрані БЖ (°C або °F).',
    'reset energy': 'Reset energy — обнулення лічильників відданої ємності (Ah) та енергії (Wh) у пам’яті БЖ.',
    't in offset': 'T in offset — калібрувальне температурне зміщення внутрішнього силового датчика БЖ.',
    't ext offset': 'T ext offset — калібрувальне температурне зміщення зовнішнього виносного датчика БЖ.',
    'restart': 'Restart — програмне перезавантаження мікроконтролера ESP32.',
    'refresh': 'Refresh — примусове позачергове зчитування всіх Modbus-регістрів з БЖ для швидкої синхронізації.',
    'uptime': 'Uptime — час безперервної роботи мікроконтролера ESP32 з моменту останнього старту.',
    'wifi': 'Wi-Fi — рівень сигналу бездротової мережі Wi-Fi (dBm).',
    'ip': 'IP-адреса — мережева адреса ESP32 в локальній мережі.',
    'model': 'Модель БЖ — визначена модель підключеного блоку живлення серії XY.',
    'fw': 'Прошивка БЖ — версія мікропрограми силового контролера XY6020L.',
    'protection': 'Стан захисту — поточний статус апаратних захистів блоку живлення (Норма / Спрацював).',
    'cv cc': 'Режим стабілізації — поточний активний режим роботи: CV (стабілізація напруги) або CC (стабілізація струму).',
    'on time': 'Час роботи виходу — тривалість поточної активної сесії з увімкненим виходом.'
  },
  en: {
    'lvp': 'LVP (Low Voltage Protection) — minimum input voltage threshold. If input drops below this value, output turns off to protect the source.',
    'ovp': 'OVP (Over Voltage Protection) — maximum output voltage threshold. If exceeded, output is cut off immediately to protect the load.',
    'ocp': 'OCP (Over Current Protection) — maximum output current threshold. If current exceeds this level, output trips with an OCP fault.',
    'opp': 'OPP (Over Power Protection) — maximum output power limit (W). Protects power stages from overheating.',
    'ohp h': 'OHP (hours) — maximum run time in hours. Output turns off after this duration (0 = disabled).',
    'ohp m': 'OHP (minutes) — extra minutes for the OHP run timer.',
    'oah': 'OAH (Over Ampere-Hour) — capacity limit in Ah. Turns off output once delivered (0 = disabled).',
    'owh': 'OWH (Over Watt-Hour) — energy limit in Wh. Automatically turns off output after delivering this amount of Wh (0 = disabled).',
    'otp': 'OTP (Over Temperature Protection) — PSU power stage overtemperature threshold (°C). Trips when exceeded.',
    'power-on output': 'Power-on output — state of output immediately after PSU power-up. Off ensures safety after power cycle.',
    'clear protection': 'Clear protection — resets active protection trip flags in the PSU.',
    'clear and on': 'Clear and on — simultaneously clears active fault and enables the output.',
    'auto ovp': 'Auto OVP — automatically adjusts OVP threshold slightly above V_set to avoid false trips.',
    'ramp time': 'Ramp time — duration of soft start in seconds. Smoothly increases voltage to target.',
    'soft start': 'Soft start — button to turn on output with gradual voltage ramp.',
    'cutoff': 'Cutoff — automatically stops output when charge current drops below threshold for a set delay.',
    'cutoff current': 'Cutoff current — current threshold (A) below which charge completion timer is triggered.',
    'cutoff delay': 'Cutoff delay — delay in minutes before cutoff triggers after current drops below threshold.',
    'memory slot': 'Memory slot — active memory preset slot (M0–M9).',
    'recall slot': 'Recall slot — recall saved settings from the selected memory slot.',
    'save to slot': 'Save to slot — save current setpoints into the selected memory slot.',
    'key lock': 'Key lock — locks physical buttons and encoder on the PSU front panel.',
    'buzzer': 'Buzzer — enables or disables audio beeper on button presses and alarms.',
    'backlight': 'Backlight — PSU LCD backlight brightness level (0–5).',
    'sleep': 'Sleep — screen auto-sleep timeout in seconds (0 = always on).',
    'temp unit': 'Temp unit — temperature unit displayed on the PSU LCD (°C or °F).',
    'reset energy': 'Reset energy — resets cumulative Ah and Wh counters in the PSU.',
    't in offset': 'T in offset — calibration offset for the internal PSU temperature sensor.',
    't ext offset': 'T ext offset — calibration offset for the external probe temperature sensor.',
    'restart': 'Restart — reboots the ESP32 microcontroller.',
    'refresh': 'Refresh — force poll all Modbus registers from the PSU.',
    'uptime': 'Uptime — continuous operating time of the ESP32 since boot.',
    'wifi': 'Wi-Fi — wireless signal strength level in dBm.',
    'ip': 'IP address — network address of the ESP32.',
    'model': 'PSU Model — identified model of the XY-series power supply.',
    'fw': 'PSU Firmware — firmware version of the XY6020L controller.',
    'protection': 'Protection state — current hardware protection status.',
    'cv cc': 'Regulation mode — active state: CV (voltage) or CC (current).',
    'on time': 'On time — duration of the current active output session.'
  }
};

/* ------------------------------------------------------------------ */
/*  Defaults & Entity Patterns                                         */
/* ------------------------------------------------------------------ */
const DEFAULT_ENTITIES = {
  voltage: 'sensor.xy6020l_vout', current: 'sensor.xy6020l_iout', power: 'sensor.xy6020l_pout',
  energy: 'sensor.xy6020l_energy_total', voltage_set: 'number.xy6020l_v_set', current_set: 'number.xy6020l_i_set',
  output: 'switch.xy6020l_output', protection: 'sensor.xy6020l_protection', mode: 'sensor.xy6020l_mode',
  temperature: 'sensor.xy6020l_t_in', temp_esp: 'sensor.xy6020l_esp_temperature', link: 'binary_sensor.xy6020l_xy6020l_link',
  soft_start: 'button.xy6020l_soft_start', clear_protection: 'button.xy6020l_clear_protection',
  wifi: 'sensor.xy6020l_wifi_signal', fan: null,
  lvp: 'number.xy6020l_lvp', ovp: 'number.xy6020l_ovp', ocp: 'number.xy6020l_ocp', otp: 'number.xy6020l_otp', opp: 'number.xy6020l_opp',
  oah: 'number.xy6020l_oah', ohp_h: 'number.xy6020l_ohp_h', ohp_m: 'number.xy6020l_ohp_m',
  cutoff_enable: 'switch.xy6020l_cutoff', cutoff_current: 'number.xy6020l_cutoff_current',
  cutoff_delay: 'number.xy6020l_cutoff_delay', session_ah: 'sensor.xy6020l_session_ah',
  session_wh: 'sensor.xy6020l_session_wh'
};

/* Entity lookup: domain, code in the trailing "(Code)" of the ESPHome entity name, object_id suffixes.
   Measured values are always looked up in the sensor domain, so a setpoint can never replace a reading. */
const ENTITY_CODES = {
  voltage: ['sensor', ['vout'], ['vout']], current: ['sensor', ['iout'], ['iout']], power: ['sensor', ['pout'], ['pout']],
  vin: ['sensor', ['vin'], ['vin']], energy: ['sensor', ['energy'], ['energy', 'energy_total']],
  session_ah: ['sensor', ['ah'], ['session_ah']], session_wh: ['sensor', ['wh'], ['session_wh']],
  temperature: ['sensor', ['t in'], ['t_in']], temp_ext: ['sensor', ['t ext'], ['t_ext']], temp_esp: ['sensor', ['esp temp', 'internal temperature'], ['esp_temp', 'esp_temperature', 'internal_temperature']],
  load_r: ['sensor', ['r'], ['load_r']], protection: ['sensor', ['protection'], ['protection']], mode: ['sensor', ['cv cc'], ['cv_cc']],
  wifi: ['sensor', [], ['wi_fi_signal', 'wifi_signal']],
  link: ['binary_sensor', ['link'], ['link']], esp_status: ['binary_sensor', ['status'], ['status']], fault: ['binary_sensor', ['fault'], ['fault']],
  output: ['switch', ['output'], ['output']],
  voltage_set: ['number', ['v set'], ['v_set']], current_set: ['number', ['i set'], ['i_set']],
  ovp: ['number', ['ovp'], ['ovp']], ocp: ['number', ['ocp'], ['ocp']], otp: ['number', ['otp'], ['otp']], opp: ['number', ['opp'], ['opp']],
  oah: ['number', ['oah'], ['oah']], owh: ['number', ['owh'], ['owh']], lvp: ['number', ['lvp'], ['lvp']],
  ohp_h: ['number', ['ohp h'], ['ohp_h']], ohp_m: ['number', ['ohp m'], ['ohp_m']],
  cutoff_enable: ['switch', ['cutoff'], ['cutoff']], cutoff_current: ['number', ['cutoff current'], ['cutoff_current']],
  cutoff_delay: ['number', ['cutoff delay'], ['cutoff_delay']], ramp_time: ['number', ['ramp time'], ['ramp_time']],
  soft_start: ['button', ['soft start'], ['soft_start']], clear_protection: ['button', ['clear protection'], ['clear_protection']]
};

/* Settings page groups by "(Code)" of the entity name */
const SETTINGS_GROUPS = [
  ['grp_prot', ['lvp', 'ovp', 'ocp', 'opp', 'ohp h', 'ohp m', 'oah', 'owh', 'otp', 'power-on output', 'clear protection', 'clear and on']],
  ['grp_auto', ['auto ovp', 'ramp time', 'soft start', 'cutoff', 'cutoff current', 'cutoff delay']],
  ['grp_mem', ['memory slot', 'recall slot', 'save to slot']],
  ['grp_psu', ['key lock', 'buzzer', 'backlight', 'sleep', 'temp unit', 'reset energy']],
  ['grp_info', ['model', 'fw', 't in offset', 't ext offset', 'modbus', 'uart', 'protection', 'cv cc', 'on time', 'fault', 'cc', 'link']],
  ['grp_esp', ['restart', 'refresh', 'uptime', 'status', 'esp temp', 'wifi', 'ip', 'esphome']]
];
/* Shown on the home page, not repeated in settings */
const SETTINGS_SKIP = ['v set', 'i set', 'output', 'vout', 'iout', 'pout', 'vin', 'ah', 'wh', 't in', 't ext', 'r', 'energy'];

/* Charts page series: entity key, label key, colour, decimals */
const CHART_SERIES = [
  ['voltage', 's_vout', '#0a7cff', 2], ['current', 's_iout', '#10b350', 2], ['power', 's_pout', '#ff8a00', 1],
  ['vin', 's_vin', '#7c3aed', 2], ['temperature', 's_tin', '#e11d48', 0], ['temp_ext', 's_tex', '#f472b6', 0],
  ['temp_esp', 's_tesp', '#a16207', 0], ['session_ah', 's_ah', '#0891b2', 3], ['session_wh', 's_wh', '#ca8a04', 2],
  ['load_r', 's_r', '#475569', 1], ['wifi', 's_rssi', '#94a3b8', 0]
];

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
  chip: '<svg viewBox="0 0 24 24" class="ic"><path fill="currentColor" d="M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm3-3H7v2h2V1zm4 0h-2v2h2V1zm4 0h-2v2h2V1zm4 6v2h2V7h-2zm0 4v2h2v-2h-2zm0 4v2h2v-2h-2zm-4 6h2v2h-2v-2zm-4 0h2v2h-2v-2zm-4 0h2v2H7v-2zM3 15H1v2h2v-2zm0-4H1v2h2v-2zm0-4H1v2h2V7zm5 1a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1H8z"/></svg>',
  fanmini: '<svg viewBox="0 0 24 24" class="ic"><path fill="currentColor" d="M12 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm0-9C9 2 7 4.5 7 7c0 1.9 1 3.5 2.6 4.3C7.2 11.7 5.3 11 3.8 11 1.7 11 0 12.7 0 14.8c0 2.5 2.5 4.5 5 4.5 1.9 0 3.5-1 4.3-2.6.4 2.4-.3 4.3-.3 5.8 0 2.1 1.7 3.8 3.8 3.8 2.5 0 4.5-2.5 4.5-5 0-1.9-1-3.5-2.6-4.3 2.4-.4 4.3.3 5.8.3 2.1 0 3.8-1.7 3.8-3.8 0-2.5-2.5-4.5-5-4.5-1.9 0-3.5 1-4.3 2.6-.4-2.4.3-4.3.3-5.8C20.3 3.7 18.6 2 16.5 2c-.8 0-1.5.3-2.1.8-.7-.5-1.5-.8-2.4-.8z"/></svg>',
  shield: '<svg viewBox="0 0 24 24" class="ic"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4"/></svg>',
  star: '<svg viewBox="0 0 24 24" class="ic"><path fill="#f59e0b" d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>',
  battery: '<svg viewBox="0 0 24 24" class="ic"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M4 6h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zm18 5v2"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" class="ic"><rect x="3" y="4" width="18" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path stroke="currentColor" stroke-width="2" d="M16 2v4M8 2v4M3 10h18"/></svg>',
  minus: '<svg viewBox="0 0 24 24" class="ic"><path fill="currentColor" d="M19 13H5v-2h14v2z"/></svg>',
  plus: '<svg viewBox="0 0 24 24" class="ic"><path fill="currentColor" d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>',
  cross: '<svg viewBox="0 0 24 24" class="ic"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" d="M18 6L6 18M6 6l12 12"/></svg>',
  wifi: '<svg viewBox="0 0 24 24" class="ic"><path fill="currentColor" d="M12 21l3.6-4.8a6 6 0 0 0-7.2 0zm0-18C7.95 3 4.21 4.34 1.2 6.6l1.8 2.4C5.5 7.12 8.62 6 12 6s6.5 1.12 9 3l1.8-2.4C19.79 4.34 16.05 3 12 3zm0 6c-2.7 0-5.19.9-7.2 2.4l1.8 2.4C8.1 12.67 9.97 12 12 12s3.9.67 5.4 1.8l1.8-2.4C17.19 9.9 14.7 9 12 9z"/></svg>',
  dash: '<svg viewBox="0 0 24 24" class="ic"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" d="M6 12h12"/></svg>',
  check: '<svg viewBox="0 0 24 24" class="ic"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>'
};

const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const BAD_STATES = ['unknown', 'unavailable', 'none', ''];
const niceCeil = v => { if (!(v > 0)) return 1; const e = 10 ** Math.floor(Math.log10(v)); const f = v / e; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * e; };
const fmtTick = v => { const a = Math.abs(v); return a >= 100 ? v.toFixed(0) : a >= 10 ? String(Math.round(v * 10) / 10) : String(Math.round(v * 100) / 100); };
const hhmm = (ms, sec) => { const d = new Date(ms); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}${sec ? `:${String(d.getSeconds()).padStart(2, '0')}` : ''}`; };
