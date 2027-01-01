/**
 * AI NOTICE: Read AGENTS.md before making any changes.
 *
 * XY6020L Smart Charger Card
 * HACS Custom Card for Home Assistant
 */
(function() {
  "use strict";

  // === Module: constants.js ===
  // AI NOTICE: Read AGENTS.md before making any changes.
  // === Module: src/constants.js ===
  const CARD_VERSION = '2026.12.3-beta';
  /* how long a sent command is shown before Home Assistant confirms it, and how long a confirmed
     value is held against a late Modbus read of the old value */
  const PEND_MS = 5000;
  const PEND_CONFIRM_MS = 2000;
  /* V/I setpoint writes from the main controls: a slider is sent once, SLIDER_SEND_MS after it is
     released; rapid +/- taps are added up locally and sent as one value STEP_SEND_MS after the
     last tap, but at least every STEP_MAX_WAIT_MS while tapping continues */
  const SLIDER_SEND_MS = 350;
  const STEP_SEND_MS = 450;
  const STEP_MAX_WAIT_MS = 1500;

  /* ------------------------------------------------------------------ */
  /*  Localization                                                       */
  /* ------------------------------------------------------------------ */
  const I18N = {
    uk: {
      esp32: 'ESP32', lbl_temp_psu: 'БЖ', lbl_temp_esp: 'ESP', esp_on: 'ESP32 онлайн', esp_off: 'ESP32 немає в мережі',
      ch_title: 'Усі параметри', ch_hint: 'Колесо миші або два пальці — масштаб. Потягни мишею по графіку — збільшити ділянку; Shift + потягнути або один палець на збільшеному графіку — зсув; подвійний клік — увесь період. Наведи на графік, щоб побачити всі значення в той момент. Кожен параметр має власну шкалу: ліва вісь — перший вибраний, права — другий.',
      z_in: 'Збільшити', z_out: 'Зменшити', z_left: 'Раніше', z_right: 'Пізніше', z_reset: 'Увесь період', ch_live: 'наживо', ch_gap: 'немає даних',
      st_min: 'мін', st_avg: 'сер', st_max: 'макс', w4320: '3 доби',
      ch_none: 'Вибери хоча б один параметр', ch_nodata: 'Ще немає даних за цей період', ch_loading: 'Завантаження історії…',
      w15: '15 хв', w60: '1 год', w360: '6 год', w1440: '24 год',
      s_vout: 'Напруга виходу', s_iout: 'Струм виходу', s_pout: 'Потужність', s_vin: 'Вхідна напруга',
      s_tin: 'Температура БЖ (внутр.)', s_tex: 'Температура зовн. датчика', s_tesp: 'Температура ESP32',
      s_ah: 'Ємність за сесію', s_wh: 'Енергія за сесію', s_r: 'Опір навантаження', s_rssi: 'Wi‑Fi сигнал',
      set_title: 'Налаштування', grp_prot: 'Захист', grp_power: 'Подача мережі', grp_auto: 'Плавний старт і відсічка', grp_meas: 'Вимірювання', qp_manual: 'Без профілю', to_top: 'На початок', prot_info: 'Про XY6020L і захист',
      ss_title: 'Зберегти в слот', ss_name: 'Назва', ss_slot: 'Програма (слот)', ss_save: 'Зберегти', ss_over: 'У {x} вже є профіль «{n}» — його буде замінено.', ss_done: 'Збережено в {x}', ss_snap: 'Збережено з БЖ', grp_mem: 'Пам’ять і профілі',
      grp_psu: 'Панель БЖ', grp_info: 'Інформація про БЖ', grp_esp: 'ESP32', grp_other: 'Інше',
      set_empty: 'Сутності пристрою не знайдено. Перевір, що ESPHome-пристрій доданий у Home Assistant.',
      confirm_title: 'Підтвердження', set_confirm: 'Виконати «{x}»?', set_saved: 'Збережено: {x}', set_press: 'Виконати',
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
      prot_ok: 'Усі захисти в нормі', prot_unknown: 'Стан захисту невідомий', reset_prot: 'Скинути захист', reset_prot_short: 'Скинути',
      confirm_reset_prot_title: 'Скидання аварії',
      confirm_reset_prot_msg: 'Скинути аварію «{x}»? Перед скиданням усунь причину спрацювання захисту: перевір навантаження, полярність, температуру та уставки. Вихід БЖ після скидання не вмикається автоматично.',
      off_label: 'вимк.', not_set: 'не налаштовано',
      toast_locked: 'Зміни заблоковано — розблокуй замок біля повзунка',
      toast_locked_v: 'Напругу заблоковано — розблокуй замок біля V',
      toast_locked_a: 'Струм заблоковано — розблокуй замок біля A',
      toast_offline: 'ESP32 недоступний — команду не надіслано', toast_fault: 'Спершу усунь аварію та скинь захист',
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
      chg_title: 'Заряджання', stage_cc: 'CC', stage_cv: 'CV', reg_cv: 'Стабілізація напруги (CV)', reg_cc: 'Стабілізація струму (CC)', reg_off: 'Вихід вимкнено', psu_is_on: 'УВІМКНЕНО', psu_is_off: 'ВИМКНЕНО', src_title: 'Джерело живлення / підключення', src_mains: 'Мережа', src_offline: 'Немає зв’язку', src_unknown: '—', elapsed: 'Час', capacity: 'Ємність',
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
      p_cut: 'Відсічка', p_cut_val: '{i} А / {s} с', hours: 'год', min: 'хв', days_s: 'д',
      lead_agm: 'AGM / VRLA', lead_gel: 'Gel', lead_flood: 'Рідкий електроліт',
      lead_12: '12 В · 6 комірок', lead_24: '24 В · 12 комірок', cell: 'на комірку',
      confirm_unlock_v_title: 'Розблокування напруги',
      confirm_unlock_v_msg: 'Розблокувати регулювання вихідної напруги (V)? Переконайся, що встановлене значення є безпечним для підключеного обладнання або акумулятора.',
      confirm_unlock_a_title: 'Розблокування струму',
      confirm_unlock_a_msg: 'Розблокувати регулювання вихідного струму (A)? Переконайся, що значення струму є безпечним для підключеного пристрою або акумулятора.',
      confirm_unlock_title: 'Розблокування V / A',
      confirm_unlock_msg: 'Розблокувати регулювання напруги та струму? Випадкова зміна параметрів може пошкодити підключене навантаження або акумулятор.',
      confirm_unlock_btn: 'Розблокувати',
      key_lock_title_on: 'Кнопки модуля заблоковано. Натисни, щоб розблокувати.',
      key_lock_title_off: 'Кнопки модуля розблоковано. Натисни, щоб заблокувати.',
      confirm_unlock_module_title: 'Розблокування кнопок модуля',
      confirm_unlock_module_msg: 'Розблокувати фізичні кнопки та енкодер на передній панелі БЖ? Зміна параметрів безпосередньо на модулі може вплинути на поточний процес заряду.',
      toast_module_locked: 'Кнопки модуля заблоковано',
      toast_module_unlocked: 'Кнопки модуля розблоковано',
      param_current_val: 'Поточне значення',
      param_range: 'Діапазон',
      param_step: 'Крок',
      close: 'Закрити',
      alert_offline_s: 'ESP32 офлайн', alert_modbus_s: 'БЖ недоступний', alert_more: 'Докладніше',
      alert_offline_d: 'Картка не може надіслати команди, бо ESP32 недоступний у Home Assistant. Перевір живлення ESP32, Wi-Fi та з’єднання ESPHome.',
      alert_modbus_d: 'ESP32 доступний у Home Assistant, але це не підтверджує зв’язок UART із БЖ. Відповіді Modbus зараз немає: перевір живлення БЖ, TX/RX/GND та адресу. Якщо уставки керуються через ESPHome, команди можуть бути надіслані, але без відповіді БЖ картка не може підтвердити їх застосування.',
      alert_fault_d: 'Блок живлення вимкнув вихід через спрацювання захисту {x}. Усунь причину (навантаження, напруга, струм або температура), потім натисни «Скинути захист».',
      alert_hot_s: 'БЖ гріється: {x} °C',
      alert_hot_d: 'Температура БЖ {x} °C наближається до порогу OTP. Зменш струм навантаження або покращ охолодження — при досягненні OTP блок живлення вимкне вихід.',
      choose_opt: 'Виберіть варіант', qp_label: 'Профіль', qp_choose: 'Профіль…', qp_none: 'Профілів ще немає', qp_new: '+ Новий профіль',
      qp_load_q: 'Завантажити профіль «{x}» з пам\'яті модуля? Напруга, струм і захисти БЖ зміняться на збережені в ньому.',
      pf_title: 'Профілі', pf_sub: 'Використано {n} з {m} програм модуля', pf_new: 'Новий профіль',
      pf_sync_fail: 'Профіль збережено лише в цьому браузері: немає зв’язку з Home Assistant. Повторю запис автоматично.',
      pf_full: 'Усі програми модуля вже зайняті', pf_empty: 'Ще немає профілів. Створи перший і прив’яжи його до програми модуля.',
      pf_name: 'Назва профілю', pf_slot: 'Програма модуля', pf_default: 'Профіль', pf_open: 'Налаштувати', pf_del: 'Видалити',
      pf_del_q: 'Видалити профіль «{x}» з картки? Запис у програмі модуля залишиться без змін.', pf_save: 'Зберегти', pf_saved: 'Профіль збережено', pf_saved_mem: 'Збережено в пам’ять {x} модуля', pf_save_off_first: 'Вимкни вихід, щоб зберегти в пам’ять модуля', pf_save_incomplete: 'Профіль збережено в картці. У пам’ять модуля не записано: вкажи ємність АКБ і перевір ліміти', pf_load_device: 'Завантажено з пам’яті {x} модуля',
      pf_write_slot: 'Після запису зберегти налаштування в програму {x} модуля',
      pf_no_mem: 'Сутності пам’яті модуля не знайдено — профіль збережеться лише в картці.',
      pf_new_title: 'Новий профіль', pf_edit_title: 'Профіль заряджання', ev_slot_saved: 'Налаштування записано в програму {x}',
      pb_now: 'Поточне значення', pf_manual: 'Є ручні правки', pf_written: 'Записано в {x}', pf_not_written: 'Ще не записано в {x}',
      pf_load: 'Завантажити з модуля', pf_edit: 'Редагувати', pf_load_off: 'Спочатку вимкни вихід',
      ev_slot_loaded: 'Завантажено програму {x}', pm_reset_all: 'Усе за розрахунком', pm_reset: 'Повернути розраховане значення',
      pm_manual_hint: 'Значення розраховані автоматично. Можна вручну підправити будь-яке поле; порожнє поле — знову розрахунок.',
      pm_manual: 'вручну', pm_auto: 'авто', pm_c_lim: 'OVP не нижче напруги, OCP не нижче струму',
      pf_overwrite: 'Перезаписати', pf_overwrite_q: 'У програмі {x} модуля вже є записані налаштування цього профілю. Перезаписати їх новими значеннями?',
      p_ohp_h: 'OHP, години', p_ohp_m: 'OHP, хвилини', p_cut_i: 'Відсічка, струм', p_cut_s: 'Відсічка, затримка', deg: '°C', sec: 'с',
      ah_unit: 'Ач',
      ahs: 'А·г', lbl_vin: 'Вхідна напруга', lbl_vin_s: 'Вхід', vin_head: 'запас', vin_head_t: 'Запас вхідної напруги над вихідною. XY6020L потрібно щонайменше ~1–2 В запасу, інакше вихід не зможе тримати уставку.',
      lbl_ah: 'Ємність', lbl_ah_t: 'Заряд, переданий за сесію (ампер-години)', lbl_ontime_c: 'Час', key_lock_lbl: 'Кнопки',
      auto_lbl: 'Авто', auto_title_on: 'Авто увімкнено: щойно на БЖ подадуть живлення, вихід увімкнеться з поточними уставками напруги та струму. Натисни, щоб вимкнути.',
      auto_title_off: 'Авто вимкнено: при подачі живлення на БЖ вихід лишається вимкненим. Натисни, щоб увімкнути.',
      auto_na: 'Перемикач «Power-on output» недоступний',
      confirm_auto_msg: 'Увімкнути «Авто»? Щойно на БЖ подадуть вхідну напругу, вихід увімкнеться з поточними уставками напруги та струму, і акумулятор почне заряджатися, навіть якщо зараз вихід вимкнено.',
      auto_title_on_esp: 'Авто увімкнено: щойно на БЖ подадуть вхідне живлення, вихід увімкнеться з поточними уставками через {x} с стабільної напруги. Натисни, щоб вимкнути.',
      auto_title_off_esp: 'Авто вимкнено: при подачі живлення на БЖ вихід лишається вимкненим. Натисни, щоб увімкнути.',
      confirm_auto_msg_esp: 'Увімкнути «Авто»? Щойно на БЖ подадуть вхідне живлення, вихід увімкнеться з поточними уставками напруги та струму через {x} с стабільної вхідної напруги, і акумулятор почне заряджатися, навіть якщо зараз вихід вимкнено.',
      alert_inlost_s: 'Пропадало вхідне живлення',
      alert_inlost_d: 'Вхідна напруга XY6020L просіла майже до напруги на виході: запасу для регулювання не вистачало або мережа зникала, тому вихід вимкнено. {x}',
      alert_inov_s: 'Перенапруга на вході',
      alert_inov_d: 'Вхідна напруга {x} В перевищила поріг «Макс. вхідна напруга» {y} В, тому вихід вимкнено і «Авто» заблоковано. Перевір мережевий БЖ і діод між XY та АКБ, потім увімкни вихід вручну або скинь захист.',
      alert_inlost_auto: 'Увімкнено «Авто»: після повернення живлення вихід увімкнеться сам через {x} с.',
      alert_inlost_manual: '«Авто» вимкнено: увімкни вихід вручну, коли живлення повернеться.',
      auto_wait_esp: 'Чекає подачі живлення: вихід увімкнеться через {x} с після появи стабільної вхідної напруги.',
      confirm_auto_btn: 'Увімкнути', toast_auto_on: 'Авто увімкнено', toast_auto_off: 'Авто вимкнено',
      lbl_ontime: 'Час роботи', lbl_ontime_s: 'Вихід увімкнено', lbl_load: 'Навантаження', ontime_off: 'вимкнено',
      set_minus: 'Зменшити', set_plus: 'Збільшити',
      pi_what: 'Що це', pi_how: 'Як працює', pi_tip: 'Порада', pi_warn: 'Увага', pi_ex: 'Приклад',
      nav_battery: 'Акумулятор', nav_battery_s: 'АКБ', nav_settings_s: 'Налашт.',
      bat_title: 'Акумулятор', bat_live: 'Стан акумулятора',
      bat_no_plugin: 'Не знайдено картку BMS BLE Battery Card (ha-bms-ble-card). Встанови її через HACS і онови сторінку: акумулятори беруться саме звідти.',
      bat_install: 'Відкрити ha-bms-ble-card',
      bat_no_devices: 'Акумуляторів не знайдено. Підключи батарею через інтеграцію BMS_BLE-HA, яку використовує ha-bms-ble-card.',
      bat_show: 'Показувати АКБ на зображенні БЖ', bat_remove_lbl: 'Прибрати акумулятор з картки', bat_remove: 'Прибрати',
      bat_from_cfg: 'Акумулятор вибрано в редакторі картки. Щоб змінити його, відкрий редагування картки.',
      bat_saved: 'Акумулятор: {x}', bat_cleared: 'Акумулятор прибрано', bat_save_err: 'Не вдалося зберегти в Home Assistant',
      bat_hint: 'Вибір зберігається в Home Assistant для твого користувача й не скидається після перевстановлення картки.',
      bat_soc: 'Заряд', bat_ah: 'Ємність', bat_v: 'Напруга', bat_i: 'Струм', bat_p: 'Потужність', bat_temp: 'Температура',
      bat_cycles: 'Цикли', bat_status: 'Стан', bat_charging: 'Заряджається', bat_discharging: 'Розряджається', bat_idle: 'Простій',
      bat_unavail: 'Немає даних', bat_open: 'Акумулятор',
      bat_run: 'Час роботи', bat_stored: 'Накопичено', bat_cells: 'Баланс комірок', bat_choose: 'Вибір акумулятора',
      bat_ok: 'В нормі', bat_problem: 'Проблема', bat_h: 'год', bat_min: 'хв', bat_kwh: 'кВт·г',
      ed_name: 'Назва картки', ed_lang: 'Мова', ed_battery: 'Акумулятор (з ha-bms-ble-card)', ed_bat_none: '— Не вибрано —',
      ed_bat_hint: 'Налаштування зберігаються в конфігурації панелі й не скидаються після перевстановлення. Акумулятор можна також вибрати на вкладці «Акумулятор» самої картки.',
      pw_s: 'Захист нижчий за уставку', pw_fix: 'Змінити', pw_d: 'Невідповідність: {x}. Поки її не виправлено, БЖ може вимикати вихід раніше, ніж очікується. Змініть захист або уставку в цій програмі.',
      sl_title: 'Програма {x}', sl_edit: 'Змінити', sl_save: 'Записати в {x}', sl_empty: 'Ще не прочитано', sl_done: 'Програму {x} записано', sl_fail: 'Не вдалося записати програму {x}',
      sl_no_action: 'Прошивка ESP не підтримує запис програм — оновіть прошивку', sl_bad: 'Захист нижчий за уставку: {x}', sl_hint: 'Значення записуються прямо в програму модуля. M0 і поточний режим не змінюються.',
      sl_v: 'Напруга V set', sl_i: 'Струм I set', sl_lvp: 'LVP мін. вхід', sl_ovp: 'OVP макс. напруга', sl_ocp: 'OCP макс. струм', sl_opp: 'OPP макс. потужність',
      sl_ohp_h: 'OHP години', sl_ohp_m: 'OHP хвилини', sl_oah: 'OAH ємність', sl_owh: 'OWH енергія', sl_otp: 'OTP температура',
    },
    en: {
      esp32: 'ESP32', lbl_temp_psu: 'PSU', lbl_temp_esp: 'ESP', esp_on: 'ESP32 online', esp_off: 'ESP32 offline',
      ch_title: 'All parameters', ch_hint: 'Mouse wheel or two fingers zoom. Drag across the chart to zoom into a range; Shift + drag or one finger on a zoomed chart pans; double-click shows the whole period. Hover the chart to see every value at that moment. Each parameter has its own scale: left axis is the first selected, right axis the second.',
      z_in: 'Zoom in', z_out: 'Zoom out', z_left: 'Earlier', z_right: 'Later', z_reset: 'Whole period', ch_live: 'live', ch_gap: 'no data',
      st_min: 'min', st_avg: 'avg', st_max: 'max', w4320: '3 days',
      ch_none: 'Select at least one parameter', ch_nodata: 'No data for this period yet', ch_loading: 'Loading history…',
      w15: '15 min', w60: '1 h', w360: '6 h', w1440: '24 h',
      s_vout: 'Output voltage', s_iout: 'Output current', s_pout: 'Power', s_vin: 'Input voltage',
      s_tin: 'PSU temperature (internal)', s_tex: 'External probe temperature', s_tesp: 'ESP32 temperature',
      s_ah: 'Session capacity', s_wh: 'Session energy', s_r: 'Load resistance', s_rssi: 'Wi‑Fi signal',
      set_title: 'Settings', grp_prot: 'Protection', grp_power: 'Mains power', grp_auto: 'Soft start and cutoff', grp_meas: 'Measurement', qp_manual: 'No profile', to_top: 'Back to top', prot_info: 'About XY6020L and protection',
      ss_title: 'Save to slot', ss_name: 'Name', ss_slot: 'Program (slot)', ss_save: 'Save', ss_over: '{x} already holds profile “{n}” — it will be replaced.', ss_done: 'Saved to {x}', ss_snap: 'Saved from PSU', grp_mem: 'Memory and profiles',
      grp_psu: 'PSU panel', grp_info: 'PSU information', grp_esp: 'ESP32', grp_other: 'Other',
      set_empty: 'No device entities found. Check that the ESPHome device is added to Home Assistant.',
      confirm_title: 'Confirm', set_confirm: 'Run “{x}”?', set_saved: 'Saved: {x}', set_press: 'Run',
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
      prot_ok: 'All protections normal', prot_unknown: 'Protection state unknown', reset_prot: 'Reset protection', reset_prot_short: 'Reset',
      confirm_reset_prot_title: 'Reset fault',
      confirm_reset_prot_msg: 'Reset the “{x}” fault? Fix the cause first: check the load, polarity, temperature and setpoints. The PSU output does not turn on automatically after the reset.',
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
      chg_title: 'Charging', stage_cc: 'CC', stage_cv: 'CV', reg_cv: 'Voltage regulation (CV)', reg_cc: 'Current regulation (CC)', reg_off: 'Output off', psu_is_on: 'ON', psu_is_off: 'OFF', src_title: 'Power source / connection', src_mains: 'Mains', src_offline: 'Offline', src_unknown: '—', elapsed: 'Time', capacity: 'Capacity',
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
      p_cut: 'Cut-off', p_cut_val: '{i} A / {s} s', hours: 'h', min: 'min', days_s: 'd',
      lead_agm: 'AGM / VRLA', lead_gel: 'Gel', lead_flood: 'Flooded',
      lead_12: '12 V · 6 cells', lead_24: '24 V · 12 cells', cell: 'per cell',
      confirm_unlock_v_title: 'Unlock Voltage',
      confirm_unlock_v_msg: 'Unlock output voltage (V) adjustment? Ensure the set value is safe for the connected device or battery.',
      confirm_unlock_a_title: 'Unlock Current',
      confirm_unlock_a_msg: 'Unlock output current (A) adjustment? Ensure the current limit is safe for the connected device or battery.',
      confirm_unlock_title: 'Unlock Voltage & Current',
      confirm_unlock_msg: 'Unlock voltage and current adjustments? Inadvertent changes may damage the load or battery.',
      confirm_unlock_btn: 'Unlock',
      key_lock_title_on: 'Module buttons are locked. Tap to unlock.',
      key_lock_title_off: 'Module buttons are unlocked. Tap to lock.',
      confirm_unlock_module_title: 'Unlock Module Buttons',
      confirm_unlock_module_msg: 'Unlock physical buttons and knob on the PSU front panel? Directly changing settings on the module may affect the current charging process.',
      toast_module_locked: 'Module buttons locked',
      toast_module_unlocked: 'Module buttons unlocked',
      param_current_val: 'Current value',
      param_range: 'Range',
      param_step: 'Step',
      close: 'Close',
      alert_offline_s: 'ESP32 is offline', alert_modbus_s: 'PSU unavailable', alert_more: 'Details',
      alert_offline_d: 'The card cannot send commands because ESP32 is unavailable in Home Assistant. Check ESP32 power, Wi-Fi and the ESPHome connection.',
      alert_modbus_d: 'ESP32 being available in Home Assistant does not confirm the UART link to the PSU. There is no Modbus reply right now: check PSU power, TX/RX/GND and the Modbus address. ESPHome setpoint commands may still be sent, but without a PSU reply the card cannot confirm they were applied.',
      alert_fault_d: 'The power supply turned the output off because {x} protection tripped. Remove the cause (load, voltage, current or temperature), then press “Reset protection”.',
      alert_hot_s: 'PSU is hot: {x} °C',
      alert_hot_d: 'PSU temperature {x} °C is close to the OTP limit. Reduce the load current or improve cooling — at OTP the power supply turns the output off.',
      choose_opt: 'Select an option', qp_label: 'Profile', qp_choose: 'Profile…', qp_none: 'No profiles yet', qp_new: '+ New profile',
      qp_load_q: 'Load profile “{x}” from the module memory? The PSU voltage, current and protections will change to the stored values.',
      pf_title: 'Profiles', pf_sub: '{n} of {m} module programs used', pf_new: 'New profile',
      pf_sync_fail: 'Profile saved only in this browser: no connection to Home Assistant. Will retry automatically.',
      pf_full: 'All module programs are already used', pf_empty: 'No profiles yet. Create one and bind it to a module program.',
      pf_name: 'Profile name', pf_slot: 'Module program', pf_default: 'Profile', pf_open: 'Configure', pf_del: 'Delete',
      pf_del_q: 'Delete profile “{x}”? Settings stored in the module memory are not changed.', pf_save: 'Save', pf_saved: 'Profile saved', pf_saved_mem: 'Saved to module memory {x}', pf_save_off_first: 'Turn off output to save to module memory', pf_save_incomplete: 'Profile saved in the card. Not written to module memory: enter the battery capacity and check the limits', pf_load_device: 'Loaded from module memory {x}',
      pf_write_slot: 'After writing, store the settings in module program {x}',
      pf_no_mem: 'Module memory entities not found — the profile is stored in the card only.',
      pf_new_title: 'New profile', pf_edit_title: 'Charging profile', ev_slot_saved: 'Settings stored in program {x}',
      pb_now: 'Current value', pf_manual: 'Manual edits', pf_written: 'Stored in {x}', pf_not_written: 'Not stored in {x} yet',
      pf_load: 'Load from module', pf_edit: 'Edit', pf_load_off: 'Turn the output off first',
      ev_slot_loaded: 'Program {x} loaded', pm_reset_all: 'All calculated', pm_reset: 'Restore the calculated value',
      pm_manual_hint: 'Values are calculated automatically. You can correct any field by hand; clear a field to use the calculation again.',
      pm_manual: 'manual', pm_auto: 'auto', pm_c_lim: 'OVP not below voltage, OCP not below current',
      pf_overwrite: 'Overwrite', pf_overwrite_q: 'Module program {x} already holds settings of this profile. Overwrite them with the new values?',
      p_ohp_h: 'OHP, hours', p_ohp_m: 'OHP, minutes', p_cut_i: 'Cut-off current', p_cut_s: 'Cut-off delay', deg: '°C', sec: 's',
      ah_unit: 'Ah',
      ahs: 'Ah', lbl_vin: 'Input voltage', lbl_vin_s: 'Input', vin_head: 'headroom', vin_head_t: 'Input voltage headroom above the output. The XY6020L needs at least ~1–2 V of headroom, otherwise the output cannot hold the setpoint.',
      lbl_ah: 'Capacity', lbl_ah_t: 'Charge delivered this session (amp-hours)', lbl_ontime_c: 'Time', key_lock_lbl: 'Keys',
      auto_lbl: 'Auto', auto_title_on: 'Auto is on: as soon as the PSU gets input power, the output turns on with the current voltage and current setpoints. Tap to turn off.',
      auto_title_off: 'Auto is off: the output stays off when the PSU gets input power. Tap to turn on.',
      auto_na: 'The "Power-on output" switch is unavailable',
      confirm_auto_msg: 'Turn on "Auto"? As soon as the PSU gets input voltage, the output turns on with the current voltage and current setpoints and the battery starts charging, even if the output is off now.',
      auto_title_on_esp: 'Auto is on: as soon as the PSU gets input power, the output turns on with the current setpoints after {x} s of stable voltage. Tap to turn off.',
      auto_title_off_esp: 'Auto is off: when the PSU gets input power, the output stays off. Tap to turn on.',
      confirm_auto_msg_esp: 'Turn on "Auto"? As soon as the PSU gets input power, the output turns on with the current voltage and current setpoints after {x} s of stable input voltage and the battery starts charging, even if the output is off now.',
      alert_inlost_s: 'Input power was lost',
      alert_inlost_d: 'The XY6020L input voltage sagged almost to the output voltage: there was not enough headroom to regulate or mains was lost, so the output was turned off. {x}',
      alert_inov_s: 'Input overvoltage',
      alert_inov_d: 'The input voltage {x} V exceeded the Input max threshold of {y} V, so the output was turned off and Auto is blocked. Check the mains PSU and the diode between the XY and the battery, then turn the output on manually or clear protection.',
      alert_inlost_auto: 'Auto is on: the output turns back on by itself {x} s after power returns.',
      alert_inlost_manual: 'Auto is off: turn the output on manually once power is back.',
      auto_wait_esp: 'Waiting for input power: the output turns on {x} s after a stable input voltage appears.',
      confirm_auto_btn: 'Turn on', toast_auto_on: 'Auto turned on', toast_auto_off: 'Auto turned off',
      lbl_ontime: 'On time', lbl_ontime_s: 'Output on', lbl_load: 'Load', ontime_off: 'off',
      set_minus: 'Decrease', set_plus: 'Increase',
      pi_what: 'What it is', pi_how: 'How it works', pi_tip: 'Tip', pi_warn: 'Caution', pi_ex: 'Example',
      nav_battery: 'Battery', nav_battery_s: 'Battery', nav_settings_s: 'Settings',
      bat_title: 'Battery', bat_live: 'Battery status',
      bat_no_plugin: 'BMS BLE Battery Card (ha-bms-ble-card) was not found. Install it from HACS and reload the page: batteries come from it.',
      bat_install: 'Open ha-bms-ble-card',
      bat_no_devices: 'No batteries found. Connect the battery through the BMS_BLE-HA integration used by ha-bms-ble-card.',
      bat_show: 'Show the battery on the PSU picture', bat_remove_lbl: 'Remove the battery from the card', bat_remove: 'Remove',
      bat_from_cfg: 'The battery is selected in the card editor. Open the card editor to change it.',
      bat_saved: 'Battery: {x}', bat_cleared: 'Battery removed', bat_save_err: 'Could not save to Home Assistant',
      bat_hint: 'The choice is stored in Home Assistant for your user and survives a card reinstall.',
      bat_soc: 'Charge', bat_ah: 'Capacity', bat_v: 'Voltage', bat_i: 'Current', bat_p: 'Power', bat_temp: 'Temperature',
      bat_cycles: 'Cycles', bat_status: 'Status', bat_charging: 'Charging', bat_discharging: 'Discharging', bat_idle: 'Idle',
      bat_unavail: 'No data', bat_open: 'Battery',
      bat_run: 'Runtime', bat_stored: 'Stored', bat_cells: 'Cell balance', bat_choose: 'Battery selection',
      bat_ok: 'Healthy', bat_problem: 'Problem', bat_h: 'h', bat_min: 'min', bat_kwh: 'kWh',
      ed_name: 'Card name', ed_lang: 'Language', ed_battery: 'Battery (from ha-bms-ble-card)', ed_bat_none: '— None —',
      ed_bat_hint: 'Settings are stored in the dashboard configuration and survive a reinstall. The battery can also be selected on the card\'s Battery tab.',
      pw_s: 'Protection below setpoint', pw_fix: 'Change', pw_d: 'Mismatch: {x}. Until it is fixed the PSU may turn the output off earlier than expected. Change the protection or the setpoint in that program.',
      sl_title: 'Program {x}', sl_edit: 'Edit', sl_save: 'Write to {x}', sl_empty: 'Not read yet', sl_done: 'Program {x} written', sl_fail: 'Could not write program {x}',
      sl_no_action: 'The ESP firmware cannot write programs — update the firmware', sl_bad: 'Protection below setpoint: {x}', sl_hint: 'Values are written straight into the module program. M0 and the current mode do not change.',
      sl_v: 'Voltage V set', sl_i: 'Current I set', sl_lvp: 'LVP min. input', sl_ovp: 'OVP max. voltage', sl_ocp: 'OCP max. current', sl_opp: 'OPP max. power',
      sl_ohp_h: 'OHP hours', sl_ohp_m: 'OHP minutes', sl_oah: 'OAH capacity', sl_owh: 'OWH energy', sl_otp: 'OTP temperature',
    }
  };

  /* English names of the firmware entities (the firmware names them in Ukrainian); key: code in brackets
     at the end of the name, or the whole name for entities without a code */
  const ENTITY_NAMES_EN = {
    'vout': 'Output voltage (Vout)', 'iout': 'Output current (Iout)', 'pout': 'Output power (Pout)', 'vin': 'Input voltage (Vin)',
    'ah': 'Session capacity (Ah)', 'wh': 'Session energy (Wh)', 't in': 'Internal temperature (T in)', 't ext': 'External temperature (T ext)',
    't in offset': 'Internal temperature offset (T in offset)', 't ext offset': 'External temperature offset (T ext offset)',
    'r': 'Load resistance (R)', 'energy': 'Total energy (Energy)', 'esp temp': 'ESP32 temperature (ESP temp)', 'uptime': 'ESP uptime (Uptime)',
    'protection': 'Protection state (Protection)', 'cv cc': 'Mode (CV CC)', 'on time': 'Output on time (On time)', 'model': 'PSU model (Model)',
    'fw': 'PSU firmware (FW)', 'link': 'PSU link (Link)', 'fault': 'Fault', 'cc': 'CC mode (CC)', 'status': 'ESP status (Status)',
    'output': 'Output', 'key lock': 'Key lock', 'buzzer': 'Buzzer',
    'power-on output': 'Output on at power-up (Power-on output)', 'auto ovp': 'Auto-raise OVP (Auto OVP)', 'cutoff': 'Low-current cutoff (Cutoff)',
    'input guard': 'Input loss guard (Input guard)', 'input margin': 'Min. input headroom over output (Input margin)',
    'auto restart': 'Turn on after power returns (Auto restart)', 'restart delay': 'Turn-on delay (Restart delay)',
    'input lost': 'Input power lost (Input lost)',
    'restart': 'Restart ESP (Restart)', 'v set': 'Voltage (setpoint) (V set)', 'i set': 'Current (limit) (I set)',
    'backlight': 'Backlight brightness (Backlight)', 'idle backlight': 'Idle backlight (Idle backlight)', 'dim delay': 'Dim after (Dim delay)',
    'backlight now': 'Current backlight (Backlight now)', 'sleep': 'Screen off after (Sleep)', 'lvp': 'LVP min. input voltage (LVP)',
    'ovp': 'OVP max. output voltage (OVP)', 'ocp': 'OCP max. current (OCP)', 'opp': 'OPP max. power (OPP)',
    'ohp h': 'OHP time limit, h (OHP h)', 'ohp m': 'OHP time limit, min (OHP m)', 'oah': 'OAH capacity limit (OAH)',
    'owh': 'OWH energy limit (OWH)', 'otp': 'OTP max. temperature (OTP)', 'ramp time': 'Soft start duration (Ramp time)',
    'cutoff current': 'Cutoff current', 'cutoff delay': 'Cutoff delay', 'temp unit': 'Temperature unit (Temp unit)',
    'memory slot': 'Memory slot', 'clear protection': 'Clear protection', 'clear and on': 'Clear protection and turn on (Clear and on)',
    'soft start': 'Run soft start (Soft start)', 'soft start mode': 'Soft start on output turn-on (Soft start mode)', 'key autolock on': 'Auto-lock buttons (Key autolock on)', 'key autolock': 'Auto-lock time (Key autolock)', 'recall slot': 'Recall slot', 'save to slot': 'Save current settings to slot (Save to slot)',
    'reset energy': 'Reset energy counter (Reset energy)', 'poll interval': 'Poll interval (Poll interval)',
    'fast poll': 'Fast poll (Fast poll)', 'fast poll time': 'Fast poll duration (Fast poll time)',
    'fast poll peak': 'Fast poll current peak (Fast poll peak)', 'fast poll rate': 'Fast poll rate (Fast poll rate)', 'refresh': 'Refresh all data (Refresh)',
    'modbus адреса': 'Modbus address', 'код швидкості uart': 'UART baud rate code', 'wi-fi сигнал': 'Wi-Fi signal',
    'ip адреса': 'IP address', 'версія esphome': 'ESPHome version',
    'active program': 'Active program', 'protection warning': 'Protection warning', 'protection mismatch': 'Protection mismatch',
    'program m1': 'Program M1',
    'program m2': 'Program M2',
    'program m3': 'Program M3',
    'program m4': 'Program M4',
    'program m5': 'Program M5',
    'program m6': 'Program M6',
    'program m7': 'Program M7',
    'program m8': 'Program M8',
    'program m9': 'Program M9'
  };
  /* English for text states the firmware reports in Ukrainian */
  const STATE_TEXT_EN = {
    'Вимкнено': 'Off', 'Напруга': 'Voltage', 'Струм': 'Current',
    'Норма': 'Normal', 'OVP: перенапруга виходу': 'OVP: output over-voltage', 'OCP: перевищення струму': 'OCP: over-current',
    'OPP: перевищення потужності': 'OPP: over-power', 'LVP: низька вхідна напруга': 'LVP: low input voltage',
    'OAH: ліміт ємності (Ah)': 'OAH: capacity limit (Ah)', 'OHP: ліміт часу роботи': 'OHP: run time limit', 'OTP: перегрів': 'OTP: overheating',
    'OEP: ліміт енергії': 'OEP: energy limit', 'OWH: ліміт енергії (Wh)': 'OWH: energy limit (Wh)', 'ICP: перевищення вхідного струму': 'ICP: input over-current',
    'CC (стабілізація струму)': 'CC (constant current)', 'CV (стабілізація напруги)': 'CV (constant voltage)'
  };

  const PARAM_DESCRIPTIONS = {
    uk: {
      "lvp": {"w": "Мінімально допустима вхідна напруга блоку живлення (те, що подається на клеми VIN від адаптера, сонячної панелі чи акумулятора).", "h": "Якщо вхідна напруга опуститься нижче порогу, БЖ вимкне вихід і покаже аварію LVP. Значення 0 — захист вимкнено.", "t": "Живите від акумулятора — ставте поріг трохи вище напруги його розряду: для 12 В свинцевого ~11,5 В, для 24 В ~23 В. Від мережевого адаптера — на 2–3 В нижче його номіналу."},
      "ovp": {"w": "Максимально допустима вихідна напруга. Це «стеля», вище якої напруга на виході не повинна піднятися ні за яких умов.", "h": "Якщо виміряна вихідна напруга перевищить поріг, вихід миттєво вимикається з аварією OVP. Також БЖ не дасть встановити уставку V set вище OVP.", "t": "Ставте щонайменше на 0,8 В вище робочої уставки: при ввімкненні виходу XY6020L коротко перевищує уставку (до ~0,5 В), і з меншим запасом OVP спрацює одразу. Приклад: заряд 12 В свинцевого АКБ до 14,8 В → OVP 15,6 В. Якщо увімкнено «Авто-підняття OVP», поріг підтягнеться сам.", "x": "OVP захищає навантаження від помилки в налаштуваннях, але не замінює запобіжник чи BMS акумулятора."},
      "ocp": {"w": "Максимально допустимий вихідний струм. На відміну від обмеження струму I set (яке просто тримає струм), OCP — це аварійне вимкнення.", "h": "Якщо струм перевищить поріг, вихід вимикається з аварією OCP і залишається вимкненим, доки захист не буде скинуто.", "t": "Ставте на 5–10 % вище уставки струму I set. Приклад: заряд струмом 5 А → OCP 5,5 А. Не перевищуйте допустимий струм проводів, клем і акумулятора."},
      "opp": {"w": "Максимально допустима вихідна потужність у ватах (напруга × струм).", "h": "При перевищенні потужності вихід вимикається з аварією OPP. Значення 0 — обмеження не діє (працює лише апаратна межа БЖ).", "t": "XY6020L розрахований приблизно на 1200 Вт, але без доброго охолодження тривало тримати його не варто. Розумний поріг для тривалої роботи — 70–80 % від максимуму."},
      "ohp h": {"w": "Таймер роботи виходу: години. Разом із хвилинами (OHP m) задає, скільки часу вихід може бути увімкненим безперервно.", "h": "Після спливання заданого часу вихід вимикається з аварією OHP. 0 год і 0 хв — таймер вимкнено.", "t": "Зручно як «страховка» при заряді: якщо відсічка за струмом не спрацювала, заряд все одно завершиться. Приклад: 10 год 0 хв для нічного заряду."},
      "ohp m": {"w": "Таймер роботи виходу: хвилини (додаються до годин OHP h).", "h": "Загальний час = години + хвилини. Після його спливання вихід вимикається з аварією OHP. 0 год і 0 хв — таймер вимкнено.", "t": "Для коротких процедур (наприклад, тест навантаження на 30 хв) ставте години 0, хвилини 30."},
      "oah": {"w": "Ліміт відданої ємності в ампер-годинах (А·г), тобто «скільки заряду влити».", "h": "БЖ рахує А·г з моменту ввімкнення виходу. Коли лічильник досягне ліміту, вихід вимикається з аварією OAH. 0 — ліміт вимкнено.", "t": "Корисно для дозованого заряду: щоб зарядити 60 А·г акумулятор розряджений наполовину, поставте ~30–33 А·г (з урахуванням втрат 5–10 %)."},
      "owh": {"w": "Ліміт відданої енергії у ват-годинах (Вт·г).", "h": "Коли передана енергія досягне ліміту, вихід вимикається з аварією OWH. 0 — ліміт вимкнено.", "t": "Зручно, коли ємність акумулятора відома у Вт·г (наприклад, LiFePO4 12,8 В 100 А·г ≈ 1280 Вт·г)."},
      "otp": {"w": "Максимальна температура всередині БЖ (датчик на радіаторі силової частини).", "h": "Якщо температура перевищить поріг, вихід аварійно вимикається з помилкою OTP. Вентилятор БЖ вмикається раніше, автоматично.", "t": "Типове значення — 70–80 °C. Якщо захист спрацьовує часто, покращіть обдув або зменшіть струм, а не піднімайте поріг."},
      "power-on output": {"w": "Чи вмикати вихід автоматично, коли на БЖ подається живлення.", "h": "Увімкнено — після подачі живлення (наприклад, після вимкнення світла) вихід одразу запрацює з останніми налаштуваннями. Вимкнено — вихід лишиться вимкненим до ручного ввімкнення.", "t": "Для заряду акумуляторів безпечніше тримати вимкненим.", "x": "Увімкнений режим означає, що навантаження отримає напругу без вашої участі."},
      "clear protection": {"w": "Скидання аварії після спрацювання захисту (OVP, OCP, OPP, OTP, LVP тощо).", "h": "Знімає прапорець аварії в БЖ. Вихід після цього залишається вимкненим — увімкніть його окремо.", "t": "Спершу з’ясуйте причину аварії (вона показана в статусі), інакше захист спрацює знову."},
      "clear and on": {"w": "Скидання аварії та одразу повторне ввімкнення виходу.", "h": "Одна дія замість двох: знімає прапорець захисту і вмикає вихід.", "x": "Використовуйте лише якщо впевнені, що причину аварії усунуто."},
      "auto ovp": {"w": "Автоматичне підняття порогу OVP, коли ви встановлюєте нову напругу.", "h": "Якщо нова уставка V set підходить до OVP ближче ніж на 0,8 В, ESP спершу піднімає OVP до «уставка + 0,8 В» (максимум 62 В). Поріг лише піднімається, автоматично не знижується. Без цього БЖ відмовився б прийняти уставку вище OVP.", "t": "Зручно лишати увімкненим. Вимкніть, якщо хочете, щоб OVP завжди був строго таким, як ви його задали."},
      "soft start mode": {"w": "Як вмикати вихід: одразу або з плавним наростанням.", "h": "Діє на кнопку живлення картки і «Авто» після подачі мережі. «Напруга» — напруга росте від 0 до V set за «Плавний старт, тривалість». «Струм» — від 0 до I set струм обмеження. «Вимкнено» — вихід вмикається одразу.", "t": "Заряд АКБ — «Струм»: без кидка струму в момент увімкнення. Лабораторний БЖ, конденсатори, двигуни, LED-драйвери — «Напруга»."},
      "key autolock on": {"w": "Чи блокувати фізичні кнопки БЖ автоматично після розблокування.", "h": "Коли увімкнено, ESP знову вмикає «Блокування кнопок» через «Час автоблокування кнопок» після останньої дії на панелі XY (зміна V/I, виходу чи захистів). Лише гортання меню ESP не бачить. Повзунки V і A у картці мають власне блокування — через 15 с без змін.", "t": "Зарядне без нагляду — увімкнути. Робота за столом як лабораторний БЖ — вимкнути."},
      "key autolock": {"w": "Через скільки секунд після останньої дії на панелі XY фізичні кнопки знову блокуються.", "h": "Діє, лише коли «Автоблокування кнопок» увімкнено. 5–3600 с.", "t": "Для зарядного, що працює без нагляду, — 60–300 с."},
      "ramp time": {"w": "Тривалість плавного старту в секундах (1–120 с, типово 5 с).", "h": "Напруга або струм піднімається від 0 до уставки кроками кожні 0,5 с, однаково для будь-якої уставки (3, 10, 20 А чи 5–30 В): спочатку швидко до 90 %, далі дрібними кроками, що зменшуються (останній ~1 %). Від середини розгону ESP робить наступний крок лише коли виміряні струм або напруга не вищі за поточний крок і вже не змінюються — так вихід не проскакує вище уставки. Через очікування розгін може тривати довше, але не більше ніж у 4 рази.", "t": "Для заряду АКБ великим струмом (10–20 А) — 10–20 с. Для конденсаторів, двигунів і LED-драйверів — 3–10 с."},
      "soft start": {"w": "Увімкнення виходу з плавним наростанням напруги.", "h": "Встановлює напругу 0 В, вмикає вихід і за час «Плавний старт, тривалість» піднімає напругу до уставки V set.", "t": "Якщо на головній увімкнено плавний старт, кнопка живлення картки використовує саме цей режим."},
      "cutoff": {"w": "Автоматичне вимкнення виходу, коли струм заряду впав до малого значення — ознака того, що акумулятор заряджений.", "h": "Працює лише в режимі CV: якщо струм тримається нижче «Струму відсічки» довше за «Затримку відсічки», ESP вимикає вихід. Під час плавного старту не діє.", "t": "Типово для заряду: струм відсічки 2–5 % від ємності АКБ (для 60 А·г — 1,2–3 А; менше значення дає повніший заряд), затримка 30–120 с."},
      "cutoff current": {"w": "Поріг струму для автоматичної відсічки (А).", "h": "Коли в режимі CV струм опускається нижче цього значення і тримається там протягом «Затримки відсічки», вихід вимикається (якщо відсічку увімкнено).", "t": "Чим менше значення, тим повніше заряд, але тим довше він триває. Для свинцевих АКБ ~2–3 % ємності, для літієвих ~5 %."},
      "cutoff delay": {"w": "Скільки секунд струм повинен безперервно бути нижче порогу, перш ніж вихід вимкнеться.", "h": "Лічильник скидається, щойно струм знову перевищить поріг або БЖ перейде в CC. Діапазон 1–3600 с.", "t": "30–120 с зазвичай достатньо, щоб короткі провали струму не вимикали заряд передчасно."},
      "memory slot": {"w": "Вибір комірки пам’яті БЖ для збереження або завантаження налаштувань.", "h": "M0 — набір, з яким БЖ стартує при ввімкненні. M1–M9 — збережені програми. Кнопки «Завантажити слот» і «Зберегти в слот» працюють з вибраною тут коміркою.", "t": "Збережіть типові режими (наприклад, M1 — свинцевий АКБ 12 В, M2 — LiFePO4) і перемикайтеся між ними в один дотик."},
      "recall slot": {"w": "Завантаження налаштувань з вибраної комірки пам’яті в активний набір.", "h": "Застосовує збережені V set, I set і пороги захистів з комірки M1–M9. Після цього дані на картці оновлюються.", "x": "Перевірте напругу та струм після завантаження, перш ніж вмикати вихід."},
      "save to slot": {"w": "Збереження поточних налаштувань у вибрану комірку пам’яті.", "h": "Записує V set, I set, LVP, OVP, OCP, OPP, OHP, OAH, OWH і OTP. Попередній вміст комірки перезаписується.", "t": "Вибір M0 змінює набір, з яким БЖ стартує після подачі живлення."},
      "key lock": {"w": "Блокування кнопок і ручки на передній панелі БЖ.", "h": "Коли увімкнено, налаштування можна змінювати лише з Home Assistant, фізичні кнопки не реагують.", "t": "Зручно, якщо БЖ стоїть у доступному місці і випадкове натискання може змінити напругу."},
      "buzzer": {"w": "Звуковий сигнал БЖ.", "h": "Увімкнено — БЖ пищить при натисканні кнопок і при спрацюванні захистів.", "t": "Можна вимкнути для тихої роботи вночі; аварії все одно видно в картці."},
      "idle backlight": {"w": "Яскравість екрана БЖ у простої.", "h": "Якщо протягом «Затемнення через» нічого не змінюється, підсвітка переходить на цей рівень. Мінімум — 1: XY6020L не вимикає підсвітку повністю, 0 працює як 1.", "t": "Будь-яка зміна уставок, виходу чи захисту повертає звичайну яскравість."},
      "dim delay": {"w": "Через скільки секунд без дій затемнювати екран БЖ.", "h": "Дія — зміна V set, I set, виходу або стану захисту з панелі БЖ, HA чи картки. 0 — не затемнювати.", "t": "Гортання меню на панелі без зміни значень ESP не бачить."},
      "backlight now": {"w": "Фактична яскравість підсвітки БЖ зараз.", "h": "Показує, чи екран зараз затемнений."},
      "backlight": {"w": "Яскравість підсвітки екрана БЖ.", "h": "Рівні від 1 (найтьмяніше) до 5 (найяскравіше). Після простою екран затемнюється до «Яскравість у простої».", "t": "Нижча яскравість трохи зменшує нагрів і подовжує ресурс дисплея."},
      "sleep": {"w": "Через скільки хвилин бездіяльності гасне екран БЖ.", "h": "0 — екран світиться постійно; 1–9 — хвилини до вимкнення підсвітки. Будь-яке натискання знову вмикає екран.", "t": "Для БЖ, що постійно працює, зручно 2–5 хв."},
      "temp unit": {"w": "Одиниці температури на екрані БЖ.", "h": "°C — градуси Цельсія, °F — Фаренгейта. На картку не впливає."},
      "reset energy": {"w": "Обнулення загального лічильника енергії (кВт·г), який рахує ESP.", "h": "Скидає лише накопичений лічильник «Енергія всього». Лічильники сесії (А·г і Вт·г у БЖ) скидаються самим БЖ при новому ввімкненні виходу."},
      "poll interval": {"w": "Як часто ESP зчитує з БЖ усі вимірювання й стани (200–10000 мс, типово 1000 мс).", "h": "Одне опитування — 2 кадри Modbus приблизно по 65 мс, тож 200 мс — найчастіше, що лишає місце для порогів захисту й записів уставок. Відсічка, захисти входу й журнал вимкнень рахують час окремо, раз на секунду.", "t": "Частіше — швидше оновлюються значення в HA, але більше записів в історії."},
      "fast poll": {"w": "Одноразове швидке опитування Vout, Iout, Pout і Vin так часто, як дозволяє зв’язок із БЖ (~12–15 разів на секунду).", "h": "Якщо вихід вимкнений, перемикач чекає його увімкнення (з картки, HA, «Авто», кнопкою на БЖ) і опитує від моменту команди. Якщо вихід уже увімкнений — опитує одразу. Через «Швидке опитування, тривалість» перемикач сам вимикається. Кожне вимірювання пишеться в лог ESP, пік струму — у журнал вимкнень і «Швидке опитування, пік струму».", "t": "Кидки, коротші за ~70 мс між вимірюваннями, ESP не побачить; OCP самого БЖ їх бачить."},
      "fast poll time": {"w": "Скільки секунд триває швидке опитування (1–60 с, типово 10 с)."},
      "fast poll peak": {"w": "Найбільший струм за останнє швидке опитування."},
      "fast poll rate": {"w": "Скільки вимірювань за секунду вдалося зробити під час останнього швидкого опитування."},
      "t in offset": {"w": "Поправка показів внутрішнього датчика температури БЖ.", "h": "Додається до виміряного значення. Наприклад, якщо БЖ показує на 2 °C більше за реальну температуру, поставте −2."},
      "t ext offset": {"w": "Поправка показів зовнішнього (виносного) датчика температури.", "h": "Додається до виміряного значення. Корисно, коли зовнішній датчик закріплено на акумуляторі і його треба відкалібрувати."},
      "restart": {"w": "Перезавантаження модуля ESP32.", "h": "ESP перезавантажиться приблизно за 10–20 с. Вихід БЖ при цьому не вимикається — БЖ працює далі з поточними налаштуваннями."},
      "refresh": {"w": "Негайне оновлення всіх даних з БЖ.", "h": "ESP позачергово зчитує всі регістри БЖ, не чекаючи наступного циклу опитування."},
      "uptime": {"w": "Скільки часу ESP32 працює без перезавантаження.", "h": "Якщо значення часто скидається до нуля — можливі проблеми з живленням ESP або Wi-Fi."},
      "wifi": {"w": "Рівень сигналу Wi-Fi на ESP32 (dBm).", "h": "Чим ближче до нуля, тим краще: −30…−60 dBm — відмінно, −60…−75 — нормально, нижче −80 — можливі обриви зв’язку."},
      "ip": {"w": "IP-адреса ESP32 у вашій мережі.", "h": "За цією адресою відкривається вбудований веб-інтерфейс ESPHome."},
      "esphome": {"w": "Версія прошивки ESPHome на модулі ESP32."},
      "model": {"w": "Модель підключеного БЖ, як її повідомляє сам блок (для XY6020L — 6020)."},
      "fw": {"w": "Версія внутрішньої прошивки БЖ."},
      "protection": {"w": "Поточний стан захистів БЖ.", "h": "«Норма» — все гаразд. Інакше показано, який захист спрацював (OVP, OCP, OPP, LVP, OTP, OAH, OHP, OWH…). Після усунення причини натисніть «Скинути захист»."},
      "cv cc": {"w": "Що зараз стабілізує БЖ.", "h": "CV — тримається задана напруга, струм визначає навантаження. CC — тримається заданий струм (досягнуто ліміту I set), напруга при цьому нижча за уставку.", "t": "При заряді АКБ спочатку йде CC (основний заряд), потім CV (дозаряд, струм поступово падає)."},
      "cc": {"w": "Індикатор режиму стабілізації струму (CC).", "h": "Увімкнено — БЖ обмежує струм на рівні I set. Вимкнено — БЖ у режимі CV (стабілізація напруги)."},
      "on time": {"w": "Скільки часу вихід увімкнено в поточній сесії.", "h": "Відлік починається при ввімкненні виходу і скидається при наступному ввімкненні."},
      "link": {"w": "Чи є зв’язок між ESP32 і БЖ по Modbus (UART).", "h": "Вимкнено — ESP не отримує відповідей від БЖ: перевірте дроти TX/RX/GND, живлення БЖ і швидкість UART."},
      "fault": {"w": "Загальний індикатор аварії.", "h": "Увімкнено, коли спрацював будь-який захист БЖ. Деталі — у «Стан захисту»."},
      "status": {"w": "Чи підключений модуль ESP32 до Home Assistant.", "h": "Вимкнено — ESP немає в мережі: перевірте живлення модуля і Wi-Fi."},
      "esp temp": {"w": "Температура чипа ESP32.", "h": "Нормально 35–60 °C. Постійно вище 75 °C — модулю бракує вентиляції."},
      "modbus": {"w": "Адреса БЖ на шині Modbus.", "h": "Має збігатися з налаштуванням у прошивці ESP (зазвичай 1). Змінювати потрібно лише при кількох БЖ на одній шині."},
      "uart": {"w": "Код швидкості обміну UART між ESP і БЖ.", "h": "Має збігатися з налаштуванням ESP. Неправильне значення призведе до втрати зв’язку з БЖ.", "x": "Не змінюйте без потреби."},
      "v set": {"w": "Уставка вихідної напруги.", "h": "БЖ тримає цю напругу, доки струм не досягне ліміту I set."},
      "i set": {"w": "Обмеження вихідного струму.", "h": "Коли навантаження хоче більше, БЖ переходить у CC і знижує напругу, щоб струм не перевищив це значення."},
      "active program": {"w": "Програма пам’яті модуля, з якою зараз працює БЖ.", "h": "M1–M9 — збережена програма (визначається за EXTRACT-M, за збігом уставок і захистів з M0 або за останнім викликом з картки). M0 — власні налаштування без програми.", "x": "Захисти активної програми можуть діяти навіть тоді, коли M0 показує інші значення — перевіряйте її дані нижче."},
      "protection warning": {"w": "Перевірка, чи не нижчі захисти за уставки.", "h": "Порівнює OCP з I set, OVP з V set і OPP з V × I у M0, в активній програмі та в кожній програмі M1–M9. «Норма» — невідповідностей немає.", "x": "Поки є невідповідність, на головній сторінці висить попередження: змініть захист або уставку в потрібній програмі."},
      "protection mismatch": {"w": "Увімкнено, коли хоч один захист нижчий за свою уставку.", "h": "Зручно для автоматизацій Home Assistant: наприклад, сповіщення на телефон."},
      "program": {"w": "Дані програми пам’яті модуля (як у меню БЖ: V set, I set, LVP, OVP, OCP, OPP, OHP, OAH, OWH, OTP).", "h": "ESP читає програми по черзі, повне коло приблизно 18 с. Кнопка «Змінити» записує нові значення прямо в цю програму; M0 і поточний режим не змінюються.", "x": "Червоним позначено захист, нижчий за уставку тієї ж програми."},
    },
    en: {
      "lvp": {"w": "Minimum allowed input voltage of the PSU (whatever feeds the VIN terminals: adapter, solar panel or battery).", "h": "If the input drops below the threshold, the PSU turns the output off with an LVP fault. 0 disables the protection.", "t": "When running from a battery, set it slightly above its discharge voltage: ~11.5 V for 12 V lead-acid, ~23 V for 24 V. With a mains adapter — 2–3 V below its rating."},
      "ovp": {"w": "Maximum allowed output voltage — a ceiling the output must never exceed.", "h": "If the measured output voltage goes above the threshold, the output is cut immediately with an OVP fault. The PSU also refuses a V set above OVP.", "t": "Set it at least 0.8 V above the working setpoint: at output turn-on the XY6020L briefly overshoots the setpoint (up to ~0.5 V), and with less headroom OVP trips immediately. Example: charging 12 V lead-acid to 14.8 V → OVP 15.6 V. With Auto OVP on, it is raised automatically.", "x": "OVP protects against a settings mistake but is not a substitute for a fuse or the battery BMS."},
      "ocp": {"w": "Maximum allowed output current. Unlike the I set limit (which just holds the current), OCP is an emergency shutdown.", "h": "If current exceeds the threshold, the output turns off with an OCP fault and stays off until the protection is cleared.", "t": "Set it 5–10 % above I set. Example: charging at 5 A → OCP 5.5 A. Do not exceed the rating of wires, terminals and battery."},
      "opp": {"w": "Maximum allowed output power in watts (voltage × current).", "h": "If exceeded, the output turns off with an OPP fault. 0 means no limit (only the PSU hardware limit applies).", "t": "The XY6020L is rated for about 1200 W, but should not run there for long without good cooling. 70–80 % of the maximum is a sensible long-term limit."},
      "ohp h": {"w": "Output run timer: hours. Together with minutes (OHP m) it sets how long the output may stay on continuously.", "h": "When the time is up, the output turns off with an OHP fault. 0 h and 0 min disables the timer.", "t": "A useful safety net for charging: if current cut-off does not trigger, charging still ends. Example: 10 h 0 min overnight."},
      "ohp m": {"w": "Output run timer: minutes (added to OHP h).", "h": "Total time = hours + minutes. When it is up, the output turns off with an OHP fault. 0 h and 0 min disables the timer.", "t": "For short jobs (e.g. a 30-minute load test) set hours 0, minutes 30."},
      "oah": {"w": "Delivered capacity limit in amp-hours (Ah) — “how much charge to put in”.", "h": "The PSU counts Ah since the output was turned on. When the counter reaches the limit, the output turns off with an OAH fault. 0 disables it.", "t": "Good for dosed charging: to refill a half-empty 60 Ah battery, set ~30–33 Ah (allowing 5–10 % losses)."},
      "owh": {"w": "Delivered energy limit in watt-hours (Wh).", "h": "When the delivered energy reaches the limit, the output turns off with an OWH fault. 0 disables it.", "t": "Handy when battery capacity is known in Wh (e.g. LiFePO4 12.8 V 100 Ah ≈ 1280 Wh)."},
      "otp": {"w": "Maximum temperature inside the PSU (sensor on the power stage heatsink).", "h": "If exceeded, the output shuts down with an OTP fault. The PSU fan starts earlier, automatically.", "t": "Typical value is 70–80 °C. If it trips often, improve airflow or reduce current rather than raising the threshold."},
      "power-on output": {"w": "Whether the output turns on automatically when the PSU gets power.", "h": "On — after power is restored (e.g. after a blackout) the output starts immediately with the last settings. Off — it stays off until turned on manually.", "t": "Keep it off for battery charging.", "x": "On means the load gets voltage without you doing anything."},
      "clear protection": {"w": "Clears a fault after a protection trip (OVP, OCP, OPP, OTP, LVP etc.).", "h": "Resets the fault flag in the PSU. The output stays off afterwards — turn it on separately.", "t": "Find the cause first (shown in the status), otherwise the protection will trip again."},
      "clear and on": {"w": "Clears the fault and turns the output back on.", "h": "One action instead of two: resets the protection flag and enables the output.", "x": "Use only when you are sure the cause has been fixed."},
      "auto ovp": {"w": "Automatically raises OVP when you set a new voltage.", "h": "If a new V set comes within 0.8 V of OVP, the ESP first raises OVP to “setpoint + 0.8 V” (max 62 V). OVP is only raised, never lowered automatically. Without it the PSU would reject a setpoint above OVP.", "t": "Convenient to keep on. Turn off if OVP must always stay exactly as you set it."},
      "soft start mode": {"w": "How the output turns on: at once or with a gradual ramp.", "h": "Applies to the card power button and “Auto” after mains returns. “Voltage” ramps from 0 to V set over “Ramp time”. “Current” ramps the current limit from 0 to I set. “Off” turns the output on at once.", "t": "Battery charging — “Current”: no current surge at turn-on. Bench PSU, capacitors, motors, LED drivers — “Voltage”."},
      "key autolock on": {"w": "Whether to lock the PSU front-panel buttons automatically after unlocking.", "h": "When on, the ESP turns “Key lock” back on “Auto-lock time” after the last action on the XY panel (V/I, output or protection change). Menu browsing alone is not visible to the ESP. The card V and A sliders have their own lock — after 15 s without changes.", "t": "Unattended charging — on. Bench use — off."},
      "key autolock": {"w": "Seconds after the last action on the XY panel before its buttons lock again.", "h": "Works only while “Auto-lock buttons” is on. 5–3600 s.", "t": "Unattended charging — 60–300 s."},
      "ramp time": {"w": "Soft start duration in seconds (1–120 s, default 5 s).", "h": "Voltage or current rises from 0 to the setpoint in steps every 0.5 s, the same way for any setpoint (3, 10, 20 A or 5–30 V): quickly to 90 %, then in shrinking small steps (the last ~1 %). From mid-ramp the ESP takes the next step only once the measured current or voltage is not above the current step and has stopped changing, so the output does not overshoot the setpoint. Waiting may make the ramp longer, but no more than 4×.", "t": "High-current battery charging (10–20 A) — 10–20 s. Capacitors, motors, LED drivers — 3–10 s."},
      "soft start": {"w": "Turns the output on with a gradual voltage ramp.", "h": "Sets 0 V, enables the output and raises the voltage to V set over “Ramp time”.", "t": "When soft start is enabled on the home page, the card power button uses this mode."},
      "cutoff": {"w": "Turns the output off when charge current drops to a small value — a sign the battery is full.", "h": "Works only in CV mode: if current stays below “Cutoff current” longer than “Cutoff delay”, the ESP turns the output off. Inactive during soft start.", "t": "Typical for charging: cut-off current 2–5 % of capacity, delay 30–120 s."},
      "cutoff current": {"w": "Current threshold for automatic cut-off (A).", "h": "When current in CV mode drops below this value and stays there for “Cutoff delay”, the output turns off (if cut-off is enabled).", "t": "Lower values give a fuller charge but take longer. ~2–3 % of capacity for lead-acid, ~5 % for lithium."},
      "cutoff delay": {"w": "How many seconds current must stay below the threshold before the output turns off.", "h": "The counter resets as soon as current rises above the threshold or the PSU enters CC. Range 1–3600 s.", "t": "30–120 s is usually enough to ignore short current dips."},
      "memory slot": {"w": "Selects a PSU memory cell for saving or loading settings.", "h": "M0 is the set the PSU starts with. M1–M9 are stored programs. “Recall slot” and “Save to slot” use the cell selected here.", "t": "Store typical modes (e.g. M1 — 12 V lead-acid, M2 — LiFePO4) and switch with one tap."},
      "recall slot": {"w": "Loads settings from the selected memory cell into the active set.", "h": "Applies stored V set, I set and protection thresholds from M1–M9. The card then refreshes.", "x": "Check voltage and current after loading before turning the output on."},
      "save to slot": {"w": "Saves the current settings into the selected memory cell.", "h": "Writes V set, I set, LVP, OVP, OCP, OPP, OHP, OAH, OWH and OTP. Previous contents are overwritten.", "t": "Choosing M0 changes the set the PSU starts with after power-up."},
      "key lock": {"w": "Locks the buttons and knob on the PSU front panel.", "h": "When on, settings can be changed only from Home Assistant.", "t": "Useful if the PSU is within reach and an accidental press could change the voltage."},
      "buzzer": {"w": "PSU beeper.", "h": "On — the PSU beeps on key presses and protection trips.", "t": "Can be turned off for quiet night operation; faults are still shown in the card."},
      "backlight": {"w": "PSU screen backlight brightness.", "h": "Levels from 1 (dimmest) to 5 (brightest). After the idle delay the screen dims to «Idle backlight»."},
      "idle backlight": {"w": "PSU screen brightness when idle.", "h": "If nothing changes for «Dim after», the backlight drops to this level. Minimum is 1: the XY6020L cannot turn the backlight fully off, 0 acts as 1.", "t": "Any change of setpoints, output or protection restores normal brightness."},
      "dim delay": {"w": "Idle seconds before the PSU screen dims.", "h": "Activity is a change of V set, I set, output or protection state from the PSU panel, HA or the card. 0 — never dim.", "t": "Browsing the PSU menu without changing values is not visible to the ESP."},
      "backlight now": {"w": "Actual PSU backlight level right now.", "h": "Shows whether the screen is dimmed."},
      "sleep": {"w": "After how many idle minutes the PSU screen goes dark.", "h": "0 — always on; 1–9 — minutes until the backlight turns off. Any key press wakes it."},
      "temp unit": {"w": "Temperature unit on the PSU screen.", "h": "°C or °F. Does not affect the card."},
      "reset energy": {"w": "Resets the total energy counter (kWh) kept by the ESP.", "h": "Only resets the accumulated “Energy total”. Session counters (Ah and Wh in the PSU) are reset by the PSU itself when the output is turned on again."},
      "poll interval": {"w": "How often the ESP reads all measurements and states from the PSU (200–10000 ms, default 1000 ms).", "h": "One poll is 2 Modbus frames of about 65 ms each, so 200 ms is the fastest that leaves room for protection limits and setpoint writes. Cutoff, input protections and the shutdown log keep their own 1 s timing.", "t": "Faster means quicker updates in HA but more history records."},
      "fast poll": {"w": "One-shot fast polling of Vout, Iout, Pout and Vin as often as the PSU link allows (~12–15 times a second).", "h": "With the output off the switch waits for it to turn on (card, HA, Auto or the PSU button) and polls from the command. With the output on it polls at once. After the fast poll duration the switch turns itself off. Every reading goes to the ESP log, the current peak to the shutdown log and Fast poll peak.", "t": "Spikes shorter than the ~70 ms between readings are invisible to the ESP; the PSU’s own OCP still sees them."},
      "fast poll time": {"w": "How many seconds fast polling lasts (1–60 s, default 10 s)."},
      "fast poll peak": {"w": "Highest current seen during the last fast poll."},
      "fast poll rate": {"w": "How many readings per second the last fast poll achieved."},
      "t in offset": {"w": "Correction for the internal PSU temperature sensor.", "h": "Added to the measured value. If the PSU reads 2 °C high, set −2."},
      "t ext offset": {"w": "Correction for the external temperature probe.", "h": "Added to the measured value. Useful when the probe is attached to a battery and needs calibration."},
      "restart": {"w": "Reboots the ESP32 module.", "h": "Takes about 10–20 s. The PSU output is not turned off — it keeps running with the current settings."},
      "refresh": {"w": "Immediately refreshes all data from the PSU.", "h": "The ESP reads all PSU registers without waiting for the next poll cycle."},
      "uptime": {"w": "How long the ESP32 has been running since the last reboot.", "h": "If it often resets to zero, check the ESP power supply or Wi-Fi."},
      "wifi": {"w": "Wi-Fi signal strength at the ESP32 (dBm).", "h": "Closer to zero is better: −30…−60 dBm excellent, −60…−75 fine, below −80 expect dropouts."},
      "ip": {"w": "IP address of the ESP32 on your network.", "h": "Opens the built-in ESPHome web interface."},
      "esphome": {"w": "ESPHome firmware version on the ESP32."},
      "model": {"w": "Model of the connected PSU as reported by the unit (6020 for XY6020L)."},
      "fw": {"w": "PSU internal firmware version."},
      "protection": {"w": "Current PSU protection state.", "h": "“Normal” — all fine. Otherwise it shows which protection tripped (OVP, OCP, OPP, LVP, OTP, OAH, OHP, OWH…). After fixing the cause, press “Clear protection”."},
      "cv cc": {"w": "What the PSU is regulating right now.", "h": "CV — the set voltage is held, current depends on the load. CC — the set current is held (I set reached), voltage is below the setpoint.", "t": "When charging a battery, CC comes first (bulk), then CV (absorption, current gradually falls)."},
      "cc": {"w": "Constant current (CC) indicator.", "h": "On — the PSU limits current at I set. Off — the PSU is in CV mode."},
      "on time": {"w": "How long the output has been on in the current session.", "h": "Starts when the output is turned on and resets on the next turn-on."},
      "link": {"w": "Whether the ESP32 talks to the PSU over Modbus (UART).", "h": "Off — no replies from the PSU: check TX/RX/GND wiring, PSU power and UART speed."},
      "fault": {"w": "General fault indicator.", "h": "On when any PSU protection has tripped. Details are in “Protection”."},
      "status": {"w": "Whether the ESP32 module is connected to Home Assistant.", "h": "Off — the ESP is offline: check its power and Wi-Fi."},
      "esp temp": {"w": "ESP32 chip temperature.", "h": "35–60 °C is normal. Constantly above 75 °C means the module lacks ventilation."},
      "modbus": {"w": "PSU address on the Modbus bus.", "h": "Must match the ESP firmware setting (usually 1). Change only with several PSUs on one bus."},
      "uart": {"w": "UART speed code between ESP and PSU.", "h": "Must match the ESP setting. A wrong value breaks communication with the PSU.", "x": "Do not change unless necessary."},
      "v set": {"w": "Output voltage setpoint.", "h": "The PSU holds this voltage until current reaches the I set limit."},
      "i set": {"w": "Output current limit.", "h": "When the load wants more, the PSU enters CC and lowers the voltage so current does not exceed this value."},
      "active program": {"w": "The module memory program the PSU is working with now.", "h": "M1–M9 is a stored program (found by EXTRACT-M, by matching setpoints and protections with M0 or by the last recall from the card). M0 means own settings without a program.", "x": "Protections of the active program may apply even when M0 shows other values — check its data below."},
      "protection warning": {"w": "Checks that no protection is below its setpoint.", "h": "Compares OCP with I set, OVP with V set and OPP with V × I in M0, in the active program and in every program M1–M9. “Normal” means no mismatch.", "x": "While a mismatch exists, the main page keeps a warning: change the protection or the setpoint in that program."},
      "protection mismatch": {"w": "On when at least one protection is below its setpoint.", "h": "Handy for Home Assistant automations, for example a phone notification."},
      "program": {"w": "Data of a module memory program (as in the PSU menu: V set, I set, LVP, OVP, OCP, OPP, OHP, OAH, OWH, OTP).", "h": "The ESP reads programs one by one, a full round takes about 18 s. “Edit” writes new values straight into this program; M0 and the current mode do not change.", "x": "A protection below the setpoint of the same program is shown in red."},
    }
  };

  /* ------------------------------------------------------------------ */
  /*  Defaults & Entity Patterns                                         */
  /* ------------------------------------------------------------------ */
  /* how often a missing entity is searched for again, ms */
  const ENT_RETRY_MS = 30000;

  const DEFAULT_ENTITIES = {
    voltage: 'sensor.xy6020l_vout', current: 'sensor.xy6020l_iout', power: 'sensor.xy6020l_pout',
    energy: 'sensor.xy6020l_energy_total', voltage_set: 'number.xy6020l_v_set', current_set: 'number.xy6020l_i_set',
    output: 'switch.xy6020l_output', protection: 'sensor.xy6020l_protection', mode: 'sensor.xy6020l_mode',
    temperature: 'sensor.xy6020l_t_in', temp_esp: 'sensor.xy6020l_esp_temperature', link: 'binary_sensor.xy6020l_xy6020l_link',
    soft_start: 'button.xy6020l_soft_start', clear_protection: 'button.xy6020l_clear_protection',
    wifi: 'sensor.xy6020l_wifi_signal', fan: null, key_lock: 'switch.xy6020l_key_lock', power_on_output: 'switch.xy6020l_power_on_output',
    lvp: 'number.xy6020l_lvp', ovp: 'number.xy6020l_ovp', ocp: 'number.xy6020l_ocp', otp: 'number.xy6020l_otp', opp: 'number.xy6020l_opp',
    oah: 'number.xy6020l_oah', ohp_h: 'number.xy6020l_ohp_h', ohp_m: 'number.xy6020l_ohp_m',
    cutoff_enable: 'switch.xy6020l_cutoff', cutoff_current: 'number.xy6020l_cutoff_current',
    cutoff_delay: 'number.xy6020l_cutoff_delay', session_ah: 'sensor.xy6020l_session_ah',
    vin: 'sensor.xy6020l_vin', on_time: 'sensor.xy6020l_on_time',
    input_lost: 'binary_sensor.xy6020l_input_lost', input_guard: 'switch.xy6020l_input_guard', auto_restart: 'switch.xy6020l_auto_restart', soft_start_on: 'select.xy6020l_soft_start_mode', key_autolock: 'number.xy6020l_key_autolock', key_autolock_on: 'switch.xy6020l_key_autolock_on', auto_pending: 'binary_sensor.xy6020l_auto_pending',
    auto_restart_delay: 'number.xy6020l_restart_delay', input_margin: 'number.xy6020l_input_margin', input_ov: 'binary_sensor.xy6020l_input_overvoltage', input_max: 'number.xy6020l_input_max',
    session_wh: 'sensor.xy6020l_session_wh', esp_status: 'binary_sensor.xy6020l_status'
  };

  /* Entity lookup: domain, code in the trailing "(Code)" of the ESPHome entity name, object_id suffixes.
     Measured values are always looked up in the sensor domain, so a setpoint can never replace a reading. */
  const ENTITY_CODES = {
    voltage: ['sensor', ['vout'], ['vout']], current: ['sensor', ['iout'], ['iout']], power: ['sensor', ['pout'], ['pout']],
    vin: ['sensor', ['vin'], ['vin']], energy: ['sensor', ['energy'], ['energy', 'energy_total']],
    session_ah: ['sensor', ['ah'], ['session_ah']], session_wh: ['sensor', ['wh'], ['session_wh']],
    temperature: ['sensor', ['t in'], ['t_in']], temp_ext: ['sensor', ['t ext'], ['t_ext']], temp_esp: ['sensor', ['esp temp', 'internal temperature'], ['esp_temp', 'esp_temperature', 'internal_temperature']],
    load_r: ['sensor', ['r'], ['load_r']], on_time: ['sensor', ['on time'], ['on_time']], protection: ['sensor', ['protection'], ['protection']], mode: ['sensor', ['cv cc', 'mode'], ['cv_cc', 'mode', 'rezhim_cv_cc']],
    wifi: ['sensor', [], ['wi_fi_signal', 'wifi_signal']],
    link: ['binary_sensor', ['link'], ['link']], esp_status: ['binary_sensor', ['status'], ['status']], fault: ['binary_sensor', ['fault'], ['fault']],
    output: ['switch', ['output'], ['output']], key_lock: ['switch', ['key lock', 'key_lock'], ['key_lock', 'blokuvannia_knopok_key_lock', 'keylock']],
    power_on_output: ['switch', ['power-on output'], ['power_on_output']],
    input_lost: ['binary_sensor', ['input lost'], ['input_lost']], input_guard: ['switch', ['input guard'], ['input_guard']],
    auto_restart: ['switch', ['auto restart'], ['auto_restart']], soft_start_on: ['select', ['soft start mode'], ['soft_start_mode']], key_autolock: ['number', ['key autolock'], ['key_autolock']], key_autolock_on: ['switch', ['key autolock on'], ['key_autolock_on']], auto_pending: ['binary_sensor', ['auto pending'], ['auto_pending']], auto_restart_delay: ['number', ['restart delay'], ['restart_delay']],
    input_margin: ['number', ['input margin'], ['input_margin']], input_ov: ['binary_sensor', ['input overvoltage'], ['input_overvoltage']], input_max: ['number', ['input max'], ['input_max']],
    voltage_set: ['number', ['v set'], ['v_set']], current_set: ['number', ['i set'], ['i_set']],
    ovp: ['number', ['ovp'], ['ovp']], ocp: ['number', ['ocp'], ['ocp']], otp: ['number', ['otp'], ['otp']], opp: ['number', ['opp'], ['opp']],
    oah: ['number', ['oah'], ['oah']], owh: ['number', ['owh'], ['owh']], lvp: ['number', ['lvp'], ['lvp']],
    ohp_h: ['number', ['ohp h'], ['ohp_h']], ohp_m: ['number', ['ohp m'], ['ohp_m']],
    cutoff_enable: ['switch', ['cutoff'], ['cutoff']], cutoff_current: ['number', ['cutoff current'], ['cutoff_current']],
    cutoff_delay: ['number', ['cutoff delay'], ['cutoff_delay']], ramp_time: ['number', ['ramp time'], ['ramp_time']],
    soft_start: ['button', ['soft start'], ['soft_start']], clear_protection: ['button', ['clear protection'], ['clear_protection']],
    mem_slot: ['select', ['memory slot'], ['memory_slot', 'mem_slot']], mem_save: ['button', ['save to slot'], ['save_to_slot']],
    mem_recall: ['button', ['recall slot'], ['recall_slot']],
    act_prog: ['sensor', ['active program'], ['active_program']], prot_warn: ['sensor', ['protection warning'], ['protection_warning']],
    prot_mismatch: ['binary_sensor', ['protection mismatch'], ['protection_mismatch']]
  };

  /* Settings page groups by "(Code)" of the entity name */
  const SETTINGS_GROUPS = [
    ['grp_power', ['auto restart', 'restart delay', 'auto pending', 'input max', 'input margin']],
    ['grp_prot', ['ovp', 'auto ovp', 'ocp', 'opp', 'lvp', 'otp', 'ohp h', 'ohp m', 'oah', 'owh', 'clear protection', 'clear and on']],
    ['grp_auto', ['soft start mode', 'ramp time', 'soft start', 'cutoff', 'cutoff current', 'cutoff delay']],
    ['grp_mem', ['active program', 'protection warning', 'memory slot', 'recall slot', 'save to slot', 'program m1', 'program m2', 'program m3', 'program m4', 'program m5', 'program m6', 'program m7', 'program m8', 'program m9', 'protection mismatch']],
    ['grp_psu', ['key lock', 'key autolock on', 'key autolock', 'backlight', 'idle backlight', 'dim delay', 'backlight now', 'sleep']],
    ['grp_meas', ['poll interval', 'fast poll', 'fast poll time', 'fast poll peak', 'fast poll rate', 'temp unit', 't in offset', 't ext offset', 'reset energy']],
    ['grp_info', ['model', 'fw', 'modbus', 'uart', 'protection', 'cv cc', 'on time', 'fault', 'cc', 'input lost', 'input overvoltage', 'link']],
    ['grp_esp', ['restart', 'refresh', 'uptime', 'status', 'esp temp', 'wifi', 'ip', 'esphome']]
  ];
  /* rows shown only while the switch they belong to is on */
  const SETTINGS_DEPS = {
    'restart delay': 'auto restart', 'auto pending': 'auto restart',
    'ramp time': 'soft start mode', 'soft start': 'soft start mode',
    'cutoff current': 'cutoff', 'cutoff delay': 'cutoff',
    'key autolock': 'key autolock on'
  };
  /* Shown on the home page, not repeated in settings */
  const SETTINGS_SKIP = ['v set', 'i set', 'output', 'vout', 'iout', 'pout', 'vin', 'ah', 'wh', 't in', 't ext', 'r', 'energy'];

  /* Charts page series: entity key, label key, colour, decimals */
  const CHART_WINS = [15, 60, 360, 1440, 4320];
  const CHART_SERIES = [
    ['voltage', 's_vout', '#0a7cff', 2], ['current', 's_iout', '#10b350', 2], ['power', 's_pout', '#ff8a00', 1],
    ['vin', 's_vin', '#7c3aed', 2], ['temperature', 's_tin', '#e11d48', 0], ['temp_ext', 's_tex', '#f472b6', 0],
    ['temp_esp', 's_tesp', '#a16207', 0], ['session_ah', 's_ah', '#0891b2', 1], ['session_wh', 's_wh', '#ca8a04', 2],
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
  const OVP_MIN_MARGIN = 0.8;   /* V above V set; XY6020L overshoots up to ~0.5 V at output turn-on */
  const ARC_LEN = 96 * (Math.PI * 220 / 180);

  const ICON = {
    chevronDown: '<svg viewBox="0 0 24 24" class="ic"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M6 9l6 6 6-6"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" class="ic"><path fill="currentColor" d="M11 15H6l7-14v8h5l-7 14v-8z"/></svg>',
    pulse: '<svg viewBox="0 0 24 24" class="ic"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M3 12h4l3-8 4 16 3-8h4"/></svg>',
    power: '<svg viewBox="0 0 24 24" class="ic"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" d="M12 2v10M18.36 5.64A9 9 0 1 1 5.64 5.64"/></svg>',
    stop: '<svg viewBox="0 0 24 24" class="ic"><rect x="5" y="5" width="14" height="14" rx="3" fill="currentColor"/></svg>',
    lock: '<svg viewBox="0 0 24 24" class="ic"><path fill="currentColor" d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1s3.1 1.39 3.1 3.1v2z"/></svg>',
    autoOn: '<svg viewBox="0 0 24 24" class="ic"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" d="M20 12a8 8 0 1 1-2.34-5.66M20 4v4h-4"/><path fill="currentColor" d="M12.6 7 9 13h2.6l-.9 4 3.9-6.2H12l.6-3.8z"/></svg>',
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
    plug: '<svg viewBox="0 0 24 24" class="ic"><path fill="currentColor" d="M16 7V3h-2v4h-4V3H8v4c-1 0-2 1-2 2v5.5L9.5 18v3h5v-3l3.5-3.5V9c0-1-1-2-2-2z"/></svg>',
    timer: '<svg viewBox="0 0 24 24" class="ic"><path fill="currentColor" d="M12 20a7 7 0 1 1 0-14 7 7 0 0 1 0 14m7.03-12.61 1.42-1.42c-.45-.51-.9-.97-1.41-1.41L17.62 6A8.96 8.96 0 0 0 12 4a9 9 0 1 0 9 9c0-2.12-.74-4.07-1.97-5.61M11 14h2V8h-2m4-7H9v2h6V1z"/></svg>',
    check: '<svg viewBox="0 0 24 24" class="ic"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>'
  };

  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  /* Battery tab icons (colored, used by the hero panel) */
  /* Battery state chip icons: charging (bolt with up arrow), discharging (down arrow), idle (pause) */
  const BAT_MODE_ICON = {
    chg: '<svg viewBox="0 0 24 24" width="14" height="14"><path d="M13 2 5 13h6l-1 9 9-12h-6z" fill="currentColor"/></svg>',
    dis: '<svg viewBox="0 0 24 24" width="14" height="14"><path d="M12 4v13M6 12l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    idle: '<svg viewBox="0 0 24 24" width="14" height="14"><rect x="6.5" y="5" width="3.6" height="14" rx="1.4" fill="currentColor"/><rect x="13.9" y="5" width="3.6" height="14" rx="1.4" fill="currentColor"/></svg>',
    na: ''
  };
  const BAT_ICON = {
    pack: '<svg viewBox="0 0 40 48" class="bic"><defs><linearGradient id="bic-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b9bff"/><stop offset="1" stop-color="#0a5bd8"/></linearGradient></defs><rect x="13" y="1" width="14" height="6" rx="2" fill="#0f2a55"/><rect x="3" y="5" width="34" height="42" rx="8" fill="#0f2a55"/><rect x="6" y="8" width="28" height="36" rx="6" fill="url(#bic-g)"/><path d="M22 13l-8 13h6l-2 10 9-14h-6z" fill="#fff"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" class="bic"><path d="M13.5 2 4 14h7l-1.5 8L20 9.5h-7z" fill="#1d8bff"/></svg>',
    amp: '<svg viewBox="0 0 24 24" class="bic"><circle cx="12" cy="12" r="9.5" fill="none" stroke="#16a34a" stroke-width="2.4"/><path d="M8.3 17 12 6.8 15.7 17M9.6 13.6h4.8" fill="none" stroke="#16a34a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    clock: '<svg viewBox="0 0 24 24" class="bic"><circle cx="12" cy="12" r="9.5" fill="none" stroke="#1d8bff" stroke-width="2.4"/><path d="M12 6.8V12l3.4 2.2" fill="none" stroke="#1d8bff" stroke-width="2.4" stroke-linecap="round"/></svg>',
    energy: '<svg viewBox="0 0 24 24" class="bic"><path d="M20 12a8 8 0 1 1-2.4-5.7" fill="none" stroke="#16a34a" stroke-width="2.4" stroke-linecap="round"/><path d="M18.4 2.6v4.2h-4.2" fill="none" stroke="#16a34a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M12.8 6.5 8.6 13h3l-.8 4.6 4.4-6.6h-3z" fill="#16a34a"/></svg>',
    thermo: '<svg viewBox="0 0 24 24" class="bic"><path d="M9.5 4.5a2.5 2.5 0 0 1 5 0v9.1a4.5 4.5 0 1 1-5 0z" fill="#fff3e8" stroke="#f97316" stroke-width="2"/><circle cx="12" cy="17.3" r="2.6" fill="#f97316"/><path d="M12 9v8" stroke="#f97316" stroke-width="2.2" stroke-linecap="round"/></svg>',
    cycle: '<svg viewBox="0 0 24 24" class="bic"><path d="M4.5 10a7.8 7.8 0 0 1 13.4-3.6M19.5 14a7.8 7.8 0 0 1-13.4 3.6" fill="none" stroke="#1d8bff" stroke-width="2.6" stroke-linecap="round"/><path d="M18.6 2.8v4.4h-4.4M5.4 21.2v-4.4h4.4" fill="none" stroke="#1d8bff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    bars: '<svg viewBox="0 0 24 24" class="bic"><rect x="3" y="13" width="4" height="8" rx="1.4" fill="#1d4ed8"/><rect x="10" y="8" width="4" height="13" rx="1.4" fill="#1d4ed8"/><rect x="17" y="3" width="4" height="18" rx="1.4" fill="#1d4ed8"/></svg>',
    chev: '<svg viewBox="0 0 24 24" class="bic chev"><path d="m9 6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  const BAD_STATES = ['unknown', 'unavailable', 'none', ''];
  const niceCeil = v => { if (!(v > 0)) return 1; const e = 10 ** Math.floor(Math.log10(v)); const f = v / e; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * e; };
  const fmtTick = v => { const a = Math.abs(v); return a >= 100 ? v.toFixed(0) : a >= 10 ? String(Math.round(v * 10) / 10) : String(Math.round(v * 100) / 100); };
  const ddmm = ms => { const d = new Date(ms); return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}`; };
  const hhmm = (ms, sec) => { const d = new Date(ms); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}${sec ? `:${String(d.getSeconds()).padStart(2, '0')}` : ''}`; };

  /* "i" next to the Protection group: what the module is and how to protect it */
  const XY_INFO = {
    uk: [
      ['Що це за модуль', 'XY6020L — понижувальний (buck) регульований DC-DC перетворювач із цифровим керуванням і Modbus RTU. Вхід 6–70 В постійного струму, вихід 0–60 В і до 20 А (до ~1200 Вт). Вихідна напруга завжди нижча за вхідну приблизно на 1–2 В і більше під навантаженням. Режими CV (стабілізація напруги) і CC (обмеження струму) перемикаються автоматично.'],
      ['Що означають захисти', 'LVP — мінімальна вхідна напруга; OVP — максимальна вихідна напруга; OCP — максимальний струм; OPP — максимальна потужність; OTP — перегрів; OHP — ліміт часу роботи; OAH і OWH — ліміт відданої ємності та енергії. Коли поріг перевищено, БЖ вимикає вихід і показує причину, доки захист не скинуть.'],
      ['Зворотний струм від АКБ', 'Коли до виходу підключено акумулятор, а вхід знеструмлений, АКБ може віддавати струм назад у вихідні кола модуля. Модуль від цього не захищений: можливі розряд АКБ, нагрів і вихід з ладу силових елементів, а при повторній подачі живлення — сильний кидок струму. Між виходом і АКБ ставте діод Шотткі або «ідеальний діод» на MOSFET, розрахований із запасом на ваш струм, та запобіжник біля клеми АКБ. Діод дає невелике падіння напруги — враховуйте його в уставці.'],
      ['Що ще зробити', 'Запобіжник на вході і на АКБ, перетин дротів під струм, охолодження при струмі понад ~10 А, перевірена полярність перед підключенням. Захисти модуля й ця картка — не заміна BMS акумулятора та апаратних запобіжників.']
    ],
    en: [
      ['What the module is', 'XY6020L is a digitally controlled step-down (buck) DC-DC converter with Modbus RTU. Input 6–70 V DC, output 0–60 V and up to 20 A (about 1200 W). The output is always about 1–2 V below the input, more under load. CV (constant voltage) and CC (current limit) switch automatically.'],
      ['What the protections mean', 'LVP — minimum input voltage; OVP — maximum output voltage; OCP — maximum current; OPP — maximum power; OTP — overheating; OHP — run time limit; OAH and OWH — delivered capacity and energy limits. When a limit is exceeded the PSU turns the output off and shows the reason until the protection is cleared.'],
      ['Reverse current from a battery', 'With a battery on the output and no input power, the battery can push current back into the module output stage. The module is not protected against this: the battery drains, parts heat up and can fail, and re-applying power can cause a large inrush. Put a Schottky diode or a MOSFET “ideal diode” rated with margin for your current between the output and the battery, and a fuse near the battery terminal. The diode drops some voltage — account for it in the setpoint.'],
      ['What else to do', 'Fuses on the input and the battery, wire gauge for the current, cooling above about 10 A, check polarity before connecting. Module protections and this card do not replace the battery BMS and hardware fuses.']
    ]
  };


  // === Module: styles.js ===
  // AI NOTICE: Read AGENTS.md before making any changes.
  // === Module: src/styles.js ===
  const STYLE = `ha-card{display:block;position:relative;overflow:hidden;overflow:clip;border:0;border-radius:32px;width:100%;container-type:inline-size;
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
  .side{width:76px;background:linear-gradient(180deg,#101726 0%,#0d131f 100%);display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:18px 0;flex-shrink:0}
  .nav{display:flex;flex-direction:column;gap:10px;width:100%;align-items:center;padding:0 8px;box-sizing:border-box}
  .nav button{width:100%;height:54px;border-radius:16px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;color:#8da2c0;background:transparent;border:0;cursor:pointer;transition:all .2s cubic-bezier(0.16,1,0.3,1);padding:4px 2px;box-sizing:border-box}
  .nav button .ni{display:flex;align-items:center;justify-content:center}
  .nav button .ni svg{width:20px;height:20px}
  .nav button .nl{font-size:9.5px;font-weight:700;line-height:1.1;text-align:center;white-space:nowrap;letter-spacing:-.01em;display:block}
  .nav button:hover{color:#ffffff;background:rgba(255,255,255,.08)}
  .nav button.active{background:linear-gradient(135deg,#0084ff 0%,#0050c8 100%);color:#fff;box-shadow:0 4px 14px rgba(0,132,255,.4),inset 0 1px 0 rgba(255,255,255,.4)}

  .sfoot{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:10px;color:#64748b;text-align:center}
  .sfoot .bolt{width:36px;height:36px;border-radius:12px;background:rgba(0,132,255,.15);display:flex;align-items:center;justify-content:center;color:#0084ff;box-shadow:0 0 14px rgba(0,132,255,.35)}
  .sfoot .bolt svg{width:20px;height:20px}
  .sfoot b{color:#94a3b8;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.06em}

  .mnav{display:none}

  /* ---- Main Shell ---- */
  .main{flex:1;position:relative;padding:18px 22px;display:flex;flex-direction:column;gap:14px;min-width:0;
    background:radial-gradient(circle at 50% 10%,rgba(255,255,255,.35) 0%,transparent 70%)}

  /* ---- Glassmorphism card base ---- */
  .glass{background:rgba(255,255,255,.52);
    border:1px solid rgba(255,255,255,.85);border-radius:24px;
    box-shadow:0 6px 20px rgba(50,70,110,.08),inset 0 1px 1px rgba(255,255,255,.95)}

  /* ---- Header ---- */
  .head{display:flex;align-items:center;justify-content:space-between;gap:12px}
  .head .title h1{font-size:24px;font-weight:800;color:#0f172a;margin:0;letter-spacing:-.02em}
  .head .title p{font-size:13px;font-weight:500;color:#64748b;margin:1px 0 0}
  .chips{display:flex;align-items:center;gap:8px}
  .chip{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:18px;
    background:rgba(255,255,255,.55);border:1px solid rgba(255,255,255,.85);
    box-shadow:0 2px 8px rgba(50,70,110,.06);font-size:12.5px;font-weight:600;color:#334155}
  .chip svg{width:16px;height:16px;color:#64748b}
  .chip.online .dot{width:8px;height:8px;border-radius:50%;background:#00c853;box-shadow:0 0 8px #00c853}
  .chip.online.off .dot{background:#ef4444;box-shadow:0 0 8px #ef4444}
  .chip.online .row{display:inline-flex;align-items:center;gap:6px}
  .chip.online small{display:none}
  .chip.wifi .bars{display:inline-flex;align-items:flex-end;gap:1.5px;height:12px}
  .chip.wifi .bars i{width:2.5px;background:#334155;border-radius:.8px}

  /* Alerts & Banner */
  .alert{display:none;align-items:center;justify-content:space-between;gap:10px;padding:12px 18px;border-radius:18px;background:#ffffff;border:1px solid #ef4444;color:#b91c1c;font-size:13.5px;font-weight:600;width:100%;margin-top:14px;box-sizing:border-box}
  .alert.show{display:flex}
  .alert.warn{background:#ffffff;border-color:#f59e0b;color:#b45309}
  /* ---- Row 1: PSU + Gauges + Stats ---- */
  .row1{display:grid;grid-template-columns:360px minmax(0,1.45fr) minmax(0,0.85fr);gap:14px;align-items:stretch}
  .psu-cell{display:flex;align-items:center;justify-content:center;padding:4px 6px;background:transparent;border:0;box-shadow:none}
  .psusvg{width:100%;max-height:220px;height:auto;display:block}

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
  .ctl.locked .sl{opacity:.5;pointer-events:none}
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

  /* 3D PSU Element Styling */
  .psu-wrapper {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .psu-svg-element {
    width: 100%;
    height: auto;
    max-height: 220px;
    display: block;
    filter: drop-shadow(0 12px 24px rgba(0, 0, 0, 0.18));
  }

  /* Two-Column Responsive Dashboard Grid */
  .dash-grid {
    display: grid;
    grid-template-columns: minmax(360px, 1.05fr) minmax(380px, 1.3fr);
    gap: 16px;
    align-items: stretch;
    margin-bottom: 14px;
  }
  .dash-col {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .dash-col-left {
    justify-content: flex-start;
  }
  .dash-col-right {
    justify-content: flex-start;
    gap: 10px;
  }

  /* 3D PSU Cell - 1.2x larger */
  .psu-cell-large {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 4px;
    background: transparent;
    border: 0;
    box-shadow: none;
    position: relative;
  }
  .psu-prof-caption {
    position: absolute;
    bottom: 6px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 11px;
    font-weight: 700;
    color: #475569;
    background: rgba(255, 255, 255, 0.7);
    padding: 2px 10px;
    border-radius: 9px;
    border: 1px solid rgba(255, 255, 255, 0.85);
    box-shadow: 0 2px 6px rgba(15, 23, 42, 0.06);
    cursor: pointer;
    white-space: nowrap;
    max-width: 85%;
    overflow: hidden;
    text-overflow: ellipsis;
    z-index: 5;
    transition: all 0.2s ease;
    line-height: 1.2;
  }
  .psu-prof-caption:hover {
    background: rgba(255, 255, 255, 0.95);
    color: #0284c7;
    transform: translateX(-50%) translateY(-1px);
  }
  .psu-prof-caption .psu-prof-ico svg {
    width: 12px;
    height: 12px;
    display: inline-block;
    vertical-align: middle;
  }
  .psu-cell-large .psusvg {
    width: 100%;
    max-height: 240px;
    height: auto;
    display: block;
    filter: drop-shadow(0 12px 24px rgba(0, 0, 0, 0.2));
    transition: transform 0.2s ease;
  }

  .temp-mini-cell {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 6px 12px;
    border-radius: 14px;
    font-size: 13px;
    font-weight: 700;
    color: #334155;
    background: rgba(255, 255, 255, 0.65);
    border: 1px solid rgba(255, 255, 255, 0.85);
    box-shadow: 0 2px 6px rgba(30, 50, 90, 0.05);
  }
  .temp-mini-cell .temp-icon {
    color: #0284c7;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .temp-mini-cell .temp-icon svg {
    width: 17px;
    height: 17px;
  }
  .temp-mini-cell .temp-label {
    color: #64748b;
    font-size: 11px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }
  .temp-mini-cell .temp-val {
    margin-left: auto;
    font-family: 'Roboto Mono', monospace;
    font-size: 14px;
    font-weight: 800;
    color: #0f172a;
  }
  .temp-mini-cell .temp-unit {
    font-size: 11px;
    font-weight: 700;
    color: #64748b;
  }
  .temp-mini-cell.warn .temp-val {
    color: #ea580c;
  }
  .temp-mini-cell.hot .temp-val {
    color: #dc2626;
  }

  /* Gauges Expanded across the entire right edge */
  .gauges-expanded {
    width: 100%;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    padding: 8px 12px 10px;
    align-items: center;
    flex: 0 0 auto;
  }
  .gauges-expanded .gauge {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-width: 0;
    width: 100%;
  }
  .gauges-expanded .gauge .gbox {
    width: 100%;
    max-width: 250px;
    height: auto;
    margin: 0 auto;
    position: relative;
  }
  .gauges-expanded .gauge .gsvg {
    width: 100%;
    height: auto;
    display: block;
  }
  .gauges-expanded .gtxt {
    padding-top: 6%;
  }
  .gauges-expanded .gico, .gauges-expanded .gico svg {
    width: 26px;
    height: 26px;
  }
  .gauges-expanded .gauge .gnum {
    font-size: clamp(34px, 4vw, 54px);
    font-weight: 800;
    font-variant-numeric: tabular-nums;
    line-height: 1;
  }
  .gauges-expanded .gunit {
    font-size: clamp(16px, 1.8vw, 22px);
    font-weight: 800;
    color: #64748b;
    margin-top: 2px;
  }
  .gauges-expanded .gauge .gset {
    margin-top: 2px;
    font-size: 14px;
    font-weight: 700;
    color: #475569;
    padding: 2px 8px;
  }

  /* Wide screen: head spans full width of left column, right column starts flush at top */
  @media (min-width: 821px) {
    .head {
      width: 100%;
      margin-bottom: 2px;
    }
  }
  @container (min-width: 821px) {
    .head {
      width: 100%;
      margin-bottom: 2px;
    }
  }

  /* PSU LCD Offline: dim all dashes, labels, units to grey */
  .lcd-live-layer.offline text {
    fill: #64748b !important;
    fill-opacity: 0.65 !important;
    filter: none !important;
  }
  .lcd-live-layer.offline text[fill-opacity="0.04"] {
    fill: #334155 !important;
    fill-opacity: 0.02 !important;
  }
  .lcd-live-layer.offline rect {
    stroke: #475569 !important;
    stroke-opacity: 0.3 !important;
  }
  .lcd-live-layer.offline line {
    stroke: #334155 !important;
    opacity: 0.35 !important;
  }

  /* Sub-row under Gauges: Power & Energy on Left, Round Power Button in Square Block on Right */
  .dash-sub-row {
    display: grid;
    grid-template-columns: 1fr 140px;
    gap: 10px;
    align-items: stretch;
  }
  .dash-stats-col {
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-width: 0;
  }
  .dash-stats-col .stat {
    padding: 8px 14px;
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  /* Square Glass Container with Round Pushbutton Inside */
  .pwr-cell {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 8px 10px;
    border-radius: 20px;
    width: 140px;
    height: 140px;
    align-self: center;
    justify-self: center;
    box-sizing: border-box;
    gap: 6px;
  }
  .pwr-status-text {
    font-size: 11px;
    font-weight: 800;
    letter-spacing: .06em;
    text-transform: uppercase;
    color: #64748b;
    line-height: 1;
    transition: all 0.25s ease;
  }
  .pwr-status-text.is-on {
    color: #0284c7;
    text-shadow: 0 0 10px rgba(56, 189, 248, 0.55);
  }
  .pwr-status-text.is-off {
    color: #64748b;
  }
  .pwr-status-text.offline {
    color: #94a3b8;
  }
  .real-pwr-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 96px;
    height: 96px;
    border-radius: 50%;
    border: none;
    background: transparent;
    cursor: pointer;
    padding: 0;
    transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  }
  .real-pwr-btn:disabled { opacity: .55; cursor: not-allowed; }
  .real-pwr-btn .btn-bezel {
    width: 96px;
    height: 96px;
    border-radius: 50%;
    padding: 6px;
    background: linear-gradient(145deg, #d8e5f5, #b4cae4);
    box-shadow:
      0 6px 14px rgba(30, 50, 90, 0.22),
      inset 0 2px 3px rgba(255, 255, 255, 0.95),
      inset 0 -2px 3px rgba(30, 50, 90, 0.35);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.25s ease;
  }
  .real-pwr-btn .btn-face {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background: radial-gradient(circle at 35% 30%, #ffffff 0%, #dce8f7 60%, #b8cde6 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.95), 0 3px 6px rgba(0, 0, 0, 0.15);
    color: #64748b;
    transition: all 0.25s ease;
  }
  .real-pwr-btn .btn-icon, .real-pwr-btn .btn-icon svg {
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.25s ease;
  }

  /* STATE: ON (Illuminated Backlight & Glow) */
  .real-pwr-btn.is-on .btn-bezel {
    background: linear-gradient(145deg, #0084ff, #0050c7);
    box-shadow:
      0 0 22px rgba(0, 132, 255, 0.75),
      0 4px 12px rgba(0, 70, 180, 0.45),
      inset 0 2px 4px rgba(255, 255, 255, 0.7);
  }
  .real-pwr-btn.is-on .btn-face {
    background: radial-gradient(circle at 35% 35%, #38bdf8 0%, #0284c7 60%, #0369a1 100%);
    color: #ffffff;
    box-shadow:
      inset 0 0 12px rgba(255, 255, 255, 0.6),
      0 0 16px rgba(56, 189, 248, 0.85);
  }
  .real-pwr-btn.is-on .btn-icon {
    color: #ffffff;
    filter: drop-shadow(0 0 6px rgba(255, 255, 255, 0.9)) drop-shadow(0 0 10px #38bdf8);
  }
  .real-pwr-btn:active .btn-face {
    transform: scale(0.93);
    box-shadow: inset 0 2px 5px rgba(0, 0, 0, 0.45);
  }

  /* Modal Styling - Centered in viewport screen, never overflow outside */
  .shell.modal-open {
    pointer-events: none !important;
    user-select: none !important;
  }
  .modal {
    position: fixed;
    inset: 0;
    background: rgba(15, 23, 42, 0.72);
    display: none;
    align-items: center;
    justify-content: center;
    z-index: 10000;
    padding: 16px;
    box-sizing: border-box;
    touch-action: none;
    overscroll-behavior: contain;
    pointer-events: auto !important;
  }
  .modal.show {
    display: flex;
  }
  .mcard {
    width: 100%;
    max-width: 520px;
    max-height: calc(100vh - 40px);
    max-height: calc(100dvh - 40px);
    overflow-y: auto !important;
    -webkit-overflow-scrolling: touch;
    scroll-padding-top: 65px;
    scroll-padding-bottom: 75px;
    overscroll-behavior: contain;
    touch-action: pan-y;
    background: linear-gradient(135deg, #ffffff 0%, #f0f6fc 60%, #e5effa 100%);
    border: 1px solid rgba(255, 255, 255, 0.95);
    border-radius: 28px;
    box-shadow: 0 24px 60px rgba(15, 28, 52, 0.35), 0 4px 16px rgba(0, 0, 0, 0.08);
    padding: 20px;
    color: #1e293b;
    position: relative;
    box-sizing: border-box;
    margin: auto;
    pointer-events: auto !important;
  }

  /* Universal glossy dropdown selects matching card glassmorphism style */
  select, .fields select, .sctl select, .quick select {
    appearance: none;
    -webkit-appearance: none;
    background: #ffffff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23007aff' stroke-width='2.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E") no-repeat right 10px center;
    background-size: 12px 12px;
    border: 1.5px solid #cbdcef;
    border-radius: 12px;
    padding: 6px 30px 6px 12px;
    color: #1e293b;
    font-family: inherit;
    font-size: 13px;
    font-weight: 600;
    outline: none;
    cursor: pointer;
    box-shadow: 0 2px 6px rgba(50, 70, 110, 0.04);
    transition: border-color 0.2s, box-shadow 0.2s;
  }
  select:focus, .fields select:focus, .sctl select:focus {
    border-color: #007aff;
    box-shadow: 0 0 0 3px rgba(0, 122, 255, 0.15);
  }
  select:disabled, .fields select:disabled, .sctl select:disabled {
    opacity: 0.6;
    cursor: default;
  }
  .toast {
    position: fixed;
    bottom: 24px;
    left: 50%;
    transform: translateX(-50%) translateY(20px);
    background: rgba(15, 23, 42, 0.92);
    color: #ffffff;
    padding: 10px 18px;
    border-radius: 16px;
    font-size: 13.5px;
    font-weight: 600;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.25);
    pointer-events: none;
    opacity: 0;
    visibility: hidden;
    transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
    z-index: 10001;
    max-width: calc(100vw - 32px);
    text-align: center;
  }
  .toast.show {
    opacity: 1;
    visibility: visible;
    transform: translateX(-50%) translateY(0);
  }
  .pwr-status-text{display:none !important;}
  .mhead {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 18px;
    padding-bottom: 12px;
    border-bottom: 1px solid rgba(180, 205, 235, 0.5);
  }
  .mhead h3 {
    margin: 0;
    font-size: 20px;
    font-weight: 800;
    color: #1e3a8a;
  }
  .mhead .x {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    background: #e2eaf5;
    border: 1px solid rgba(255, 255, 255, 0.8);
    font-size: 16px;
    font-weight: 700;
    color: #64748b;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.15s ease;
  }
  .mhead .x:hover {
    background: #cbdcf2;
    color: #0f172a;
  }
  .seg {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    background: #dbe7f5;
    padding: 5px;
    border-radius: 16px;
    margin-bottom: 18px;
  }
  .seg button {
    padding: 10px 14px;
    border-radius: 12px;
    font-size: 14px;
    font-weight: 700;
    color: #475569;
    border: none;
    background: transparent;
    cursor: pointer;
    transition: all 0.2s ease;
  }
  .seg button.act {
    background: #ffffff;
    color: #007aff;
    box-shadow: 0 4px 12px rgba(0, 122, 255, 0.2);
  }
  .fields {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    margin-bottom: 18px;
  }
  .fields label {
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-size: 12px;
    font-weight: 700;
    color: #475569;
  }
  .fields select, .fields input {
    padding: 10px 12px;
    border-radius: 12px;
    border: 1.5px solid #cbdcef;
    background: #ffffff;
    font-size: 14px;
    font-weight: 600;
    color: #1e293b;
    outline: none;
    box-shadow: inset 0 1px 3px rgba(0,0,0,0.06);
    transition: border-color 0.2s;
  }
  .fields select:focus, .fields input:focus {
    border-color: #007aff;
  }
  .mcard h4 {
    font-size: 12px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: #64748b;
    margin: 16px 0 8px 0;
  }
  .ptable {
    background: rgba(255, 255, 255, 0.9);
    border: 1px solid #d4e2f2;
    border-radius: 16px;
    padding: 10px 16px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px 14px;
    font-size: 13px;
  }
  .ptable > div {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px dashed rgba(200, 220, 245, 0.6);
    padding: 4px 0;
  }
  .ptable > div b {
    color: #0066cc;
    font-weight: 700;
  }
  .ptable > div .skip {
    font-size: 11px;
    color: #94a3b8;
    margin-left: 4px;
  }
  .checks {
    list-style: none;
    padding: 0;
    margin: 0 0 14px 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .checks li {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 12.5px;
    font-weight: 600;
    color: #334155;
  }
  .checks li svg {
    width: 18px !important;
    height: 18px !important;
    min-width: 18px !important;
    display: inline-block;
    vertical-align: middle;
  }
  .checks li.ok svg { color: #16a34a; }
  .checks li.bad svg { color: #dc2626; }
  .hw {
    font-size: 11px;
    color: #64748b;
    background: #f1f6fc;
    border-left: 3px solid #007aff;
    padding: 8px 12px;
    border-radius: 8px;
    margin-bottom: 14px;
    line-height: 1.4;
  }
  .confirm {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    font-size: 12px;
    font-weight: 600;
    color: #334155;
    margin-bottom: 16px;
    cursor: pointer;
  }
  .mfoot {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 18px;
    padding-top: 14px;
    border-top: 1px solid rgba(180, 205, 235, 0.5);
  }
  .mfoot button {
    padding: 10px 16px;
    border-radius: 12px;
    font-size: 13.5px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s ease;
    border: 1px solid #cbdcef;
    background: #e6eef8;
    color: #334155;
  }
  .mfoot button.primary {
    background: linear-gradient(135deg, #0084ff, #005cd2);
    color: #ffffff;
    border: none;
    box-shadow: 0 4px 14px rgba(0, 120, 255, 0.35);
  }
  .mfoot button:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  /* Responsive Breakpoints & Mobile Layout (Top Navigation Panel) */
  @media (max-width: 820px), (max-width: 600px) {
    .shell {
      flex-direction: column;
    }
    .side {
      width: 100%;
      flex-direction: row;
      padding: 8px 10px;
      background: linear-gradient(90deg, #101726 0%, #0d131f 100%);
      border-radius: 28px 28px 0 0;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.18);
      justify-content: stretch;
      align-items: center;
      box-sizing: border-box;
    }
    .nav {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      width: 100%;
      gap: 6px;
      align-items: center;
      padding: 0;
      overflow: visible;
    }
    .nav::-webkit-scrollbar {
      display: none;
    }
    .nav button {
      width: 100%;
      height: 42px;
      border-radius: 14px;
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 0 8px;
      box-sizing: border-box;
    }
    .nav button .ni svg {
      width: 17px;
      height: 17px;
      flex-shrink: 0;
    }
    .nav button .nl {
      font-size: 12px;
      font-weight: 700;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      display: block;
    }
    .sfoot {
      flex-direction: row;
      gap: 6px;
      align-items: center;
    }
    .sfoot .bolt {
      width: 28px;
      height: 28px;
      border-radius: 8px;
    }
    .sfoot .bolt svg {
      width: 16px;
      height: 16px;
    }
    .sfoot b {
      font-size: 11px;
      color: #94a3b8;
    }
    .sfoot span:not(.bolt):not(b) {
      display: none;
    }
    .main {
      position: relative;
      padding: 12px 14px;
      gap: 12px;
    }
    .head {
      position: relative;
      min-height: 44px;
    }
    .head .title {
      max-width: calc(100% - 125px);
    }
    .temp-mini-cell {
      padding: 2.5px 7px;
      border-radius: 8px;
      font-size: 11px;
      gap: 4px;
      background: rgba(255, 255, 255, 0.78);
      box-shadow: 0 1px 4px rgba(30, 50, 90, 0.08);
    }
    .temp-mini-cell .temp-icon svg {
      width: 13px;
      height: 13px;
    }
    .temp-mini-cell .temp-label {
      font-size: 9.5px;
    }
    .temp-mini-cell .temp-val {
      font-size: 12px;
    }
    .temp-mini-cell .temp-unit {
      font-size: 9.5px;
    }
    .dash-grid {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .dash-col-left, .dash-col-right, .ctl-stack {
      display: contents;
    }
    .head {
      order: 1;
      width: 100%;
    }
    .psu-cell {
      order: 2;
    }
    .dash-col-left > .alert {
      order: 2;
      position: relative;
      top: auto;
      left: auto;
      right: auto;
      width: 100%;
      margin: 4px 0;
    }
    .info-row {
      order: 3;
      display: flex;
      gap: 10px;
      width: 100%;
    }
    .gauges {
      order: 4;
    }
    .ctlV {
      order: 5;
    }
    .ctlA {
      order: 6;
    }
    .dash-sub-row {
      order: 7;
      display: grid;
      grid-template-columns: 1fr 130px;
      gap: 10px;
      width: 100%;
    }
    .quick {
      order: 8;
    }
    .dash-prot-card {
      order: 9;
    }
    .pwr-cell {
      width: 130px;
      height: 130px;
      padding: 8px;
    }
    .real-pwr-btn, .real-pwr-btn .btn-bezel {
      width: 104px;
      height: 104px;
    }
    .psu-cell-large .psusvg {
      max-height: 205px;
    }
    .lockb {
      padding: 2.5px 6px;
      gap: 3px;
      border-radius: 7px;
      font-size: 11px;
      margin-right: 6px;
    }
    .lockb svg {
      width: 12px;
      height: 12px;
    }
    .lockb .lockb-txt {
      display: none;
    }
    .quick {
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: none;
      flex-wrap: nowrap;
    }
    .quick::-webkit-scrollbar {
      display: none;
    }
  }

  @container (max-width: 760px) {
    .shell {
      flex-direction: column;
    }
    .side {
      width: 100%;
      flex-direction: row;
      padding: 8px 10px;
      background: linear-gradient(90deg, #101726 0%, #0d131f 100%);
      border-radius: 28px 28px 0 0;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.18);
      justify-content: stretch;
      align-items: center;
      box-sizing: border-box;
    }
    .nav {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      width: 100%;
      gap: 6px;
      align-items: center;
      padding: 0;
      overflow: visible;
    }
    .nav::-webkit-scrollbar {
      display: none;
    }
    .nav button {
      width: 100%;
      height: 42px;
      border-radius: 14px;
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 0 8px;
      box-sizing: border-box;
    }
    .nav button .ni svg {
      width: 17px;
      height: 17px;
      flex-shrink: 0;
    }
    .nav button .nl {
      font-size: 12px;
      font-weight: 700;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      display: block;
    }
    .sfoot {
      flex-direction: row;
      gap: 6px;
      align-items: center;
    }
    .sfoot .bolt {
      width: 28px;
      height: 28px;
      border-radius: 8px;
    }
    .sfoot .bolt svg {
      width: 16px;
      height: 16px;
    }
    .sfoot b {
      font-size: 11px;
      color: #94a3b8;
    }
    .sfoot span:not(.bolt):not(b) {
      display: none;
    }
    .main {
      position: relative;
      padding: 12px 14px;
      gap: 12px;
    }
    .head {
      position: relative;
      min-height: 44px;
    }
    .head .title {
      max-width: calc(100% - 125px);
    }
    .temp-mini-cell {
      padding: 2.5px 7px;
      border-radius: 8px;
      font-size: 11px;
      gap: 4px;
      background: rgba(255, 255, 255, 0.78);
      box-shadow: 0 1px 4px rgba(30, 50, 90, 0.08);
    }
    .temp-mini-cell .temp-icon svg {
      width: 13px;
      height: 13px;
    }
    .temp-mini-cell .temp-label {
      font-size: 9.5px;
    }
    .temp-mini-cell .temp-val {
      font-size: 12px;
    }
    .temp-mini-cell .temp-unit {
      font-size: 9.5px;
    }
    .dash-grid {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .dash-col-left, .dash-col-right, .ctl-stack {
      display: contents;
    }
    .head {
      order: 1;
      width: 100%;
    }
    .psu-cell {
      order: 2;
    }
    .dash-col-left > .alert {
      order: 2;
      position: relative;
      top: auto;
      left: auto;
      right: auto;
      width: 100%;
      margin: 4px 0;
    }
    .info-row {
      order: 3;
      display: flex;
      gap: 10px;
      width: 100%;
    }
    .gauges {
      order: 4;
    }
    .ctlV {
      order: 5;
    }
    .ctlA {
      order: 6;
    }
    .dash-sub-row {
      order: 7;
      display: grid;
      grid-template-columns: 1fr 130px;
      gap: 10px;
      width: 100%;
    }
    .quick {
      order: 8;
    }
    .dash-prot-card {
      order: 9;
    }
    .pwr-cell {
      width: 130px;
      height: 130px;
      padding: 8px;
    }
    .real-pwr-btn, .real-pwr-btn .btn-bezel {
      width: 104px;
      height: 104px;
    }
    .psu-cell-large .psusvg {
      max-height: 205px;
    }
    .lockb {
      padding: 2.5px 6px;
      gap: 3px;
      border-radius: 7px;
      font-size: 11px;
      margin-right: 6px;
    }
    .lockb svg {
      width: 12px;
      height: 12px;
    }
    .lockb .lockb-txt {
      display: none;
    }
    .quick {
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: none;
      flex-wrap: nowrap;
    }
    .quick::-webkit-scrollbar {
      display: none;
    }
  }

  @media (max-width: 480px) {
    .side {
      padding: 6px 8px;
    }
    .sfoot {
      display: none;
    }
    .nav {
      gap: 4px;
    }
    .nav button {
      height: 38px;
      padding: 0 4px;
      gap: 4px;
    }
    .nav button .ni svg {
      width: 15px;
      height: 15px;
    }
    .nav button .nl {
      font-size: 11px;
    }
    .head .title {
      max-width: calc(100% - 110px);
    }
    .head .title h1 {
      font-size: 18px;
    }

    .temp-mini-cell {
      padding: 2px 5px;
      border-radius: 7px;
      font-size: 10px;
      gap: 3px;
    }
    .temp-mini-cell .temp-label {
      font-size: 9px;
    }
    .temp-mini-cell .temp-val {
      font-size: 11px;
    }
    .temp-mini-cell .temp-unit {
      font-size: 9px;
    }
    .chips {
      gap: 6px;
    }
    .chip {
      padding: 4px 8px;
      font-size: 11.5px;
    }
    .dash-sub-row {
      grid-template-columns: 1fr 116px;
      gap: 8px;
    }
    .pwr-cell {
      width: 116px;
      height: 116px;
      padding: 6px;
    }
    .real-pwr-btn, .real-pwr-btn .btn-bezel {
      width: 92px;
      height: 92px;
    }
    .dash-stats-col .stat {
      padding: 6px 10px;
    }
    .dash-stats-col .stat .sv span {
      font-size: 20px;
    }
    .gauges-expanded {
      gap: 6px;
      padding: 8px 10px;
    }
    .gauges-expanded .gauge .gval {
      font-size: 18px;
    }
  }

  /* Header: ESP32 badge */
  .head .title h1{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
  .espb{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:800;letter-spacing:.04em;color:#0369a1;
    background:rgba(255,255,255,.7);border:1px solid rgba(255,255,255,.9);border-radius:12px;padding:4px 10px;box-shadow:0 2px 6px rgba(50,70,110,.08)}
  .espb .net{display:inline-flex;color:#0a7cff;filter:drop-shadow(0 0 5px rgba(10,124,255,.55))}
  .espb .net svg{width:18px;height:18px}
  .espb.off{color:#64748b}
  .espb.off .net{color:#a3b1c6;filter:none;opacity:.6}

  .srcb{display:inline-flex;align-items:center;gap:5px;font-size:11.5px;font-weight:800;letter-spacing:.03em;color:#0369a1;
    background:rgba(255,255,255,.7);border:1px solid rgba(255,255,255,.9);border-radius:12px;padding:4px 10px;box-shadow:0 2px 6px rgba(50,70,110,.08);vertical-align:middle;transition:all .2s ease}
  .srcb .src-ico{display:inline-flex;align-items:center;color:#0a7cff}
  .srcb .src-ico svg{width:16px;height:16px}
  .srcb.mains{color:#0369a1;background:rgba(240,249,255,.8);border-color:rgba(56,189,248,.5)}
  .srcb.mains .src-ico{color:#0284c7}
  .srcb.off{color:#64748b;background:rgba(241,245,249,.6);border-color:rgba(203,213,225,.6)}
  .srcb.off .src-ico{color:#94a3b8;opacity:.6}

  /* V/A lock */
  .lockb{display:inline-flex;align-items:center;gap:4px;margin-left:auto;margin-right:8px;padding:3px 9px;border-radius:10px;font-size:11.5px;font-weight:700;
    color:#dc2626;background:rgba(239,68,68,.12);border:1px solid rgba(239,68,68,.3);cursor:pointer;transition:all .15s ease}
  .lockb svg{width:13px;height:13px}
  .lockb .lockb-lbl{display:inline-flex;align-items:center}
  .lockb .lockb-unit{font-weight:800}
  .lockb.unlocked{color:#15803d;background:rgba(34,197,94,.14);border-color:rgba(34,197,94,.35)}

  /* Optional read-only mode */
  .shell.ro .ctl,.shell.ro .pwr-cell,.shell.ro .alert button{display:none!important}
  .shell.ro .sctl input,.shell.ro .sctl select,.shell.ro .sctl button{pointer-events:none;opacity:.5}
  .shell.ro .dash-sub-row{grid-template-columns:1fr 1fr}

  /* Control headers, fan title */
  .ctl .ch{justify-content:flex-start;gap:6px}
  .ctl .ch .val{margin-left:auto}
  .ctl .ch:has(.lockb) .val{margin-left:0}
  .fanc h3{display:flex;align-items:center;gap:5px}
  .fanc h3 svg{width:14px;height:14px}

  /* CV / CC regulation indicator under the gauges */
  .gauges-expanded .gmode{grid-column:1 / -1;justify-self:center;display:inline-flex;align-items:center;gap:8px;min-height:20px;padding:6px 16px;border-radius:14px;
    font-size:15px;font-weight:800;color:#64748b;background:rgba(148,163,184,.14);border:1px solid rgba(148,163,184,.3)}
  .gauges-expanded .gmode:empty{visibility:hidden}
  .gmode .dot{width:9px;height:9px;border-radius:50%;background:currentColor}
  .gmode.cv{color:#1b6dff;background:rgba(27,109,255,.1);border-color:rgba(27,109,255,.3)}
  .gmode.cc{color:#0f9d48;background:rgba(18,180,85,.1);border-color:rgba(18,180,85,.3)}
  .gmode.cv .dot,.gmode.cc .dot{box-shadow:0 0 0 0 currentColor;animation:gmpulse 1.6s ease-out infinite}
  @keyframes gmpulse{0%{box-shadow:0 0 0 0 currentColor}70%{box-shadow:0 0 0 7px transparent}100%{box-shadow:0 0 0 0 transparent}}
  .gauges-expanded .gset.reg{color:#0f172a;background:#fff;box-shadow:0 0 0 2px currentColor}
  .g-v .gset.reg{color:#1b6dff}
  .g-a .gset.reg{color:#0f9d48}
  @media (prefers-reduced-motion:reduce){.gmode .dot{animation:none!important}}

  /* Pages */
  .page{display:none;flex-direction:column;gap:14px}
  .page.act{display:flex}

  /* Charts page */
  .cpage{padding:14px 18px;border-radius:22px;display:flex;flex-direction:column;gap:10px}
  .chead{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
  .chead h3{display:flex;align-items:center;gap:6px;margin:0;font-size:16px;font-weight:800;color:#1e293b}
  .chead h3 svg{width:18px;height:18px;color:#0084ff}
  .cwins{display:flex;gap:6px;flex-wrap:wrap}
  .csel{display:flex;flex-wrap:wrap;gap:6px 10px}
  .cs{display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:12px;background:rgba(255,255,255,.6);border:1px solid rgba(255,255,255,.85);
    font-size:12.5px;font-weight:600;color:#334155;cursor:pointer;user-select:none}
  .cs input{margin:0;accent-color:#0a7cff}
  .cs i{width:10px;height:10px;border-radius:3px}
  .cs b{font-weight:800;color:#0f172a;font-variant-numeric:tabular-nums}
  .ctools{display:flex;align-items:center;justify-content:space-between;gap:8px 12px;flex-wrap:wrap}
  .czoom{display:flex;gap:6px;flex-wrap:wrap}
  .zb{min-width:34px;height:32px;padding:0 10px;border-radius:10px;border:1px solid rgba(255,255,255,.9);background:rgba(255,255,255,.7);color:#1e293b;
    font:inherit;font-size:16px;font-weight:800;cursor:pointer;box-shadow:0 2px 6px rgba(50,70,110,.08)}
  .zb.wide{font-size:12.5px}
  .zb:hover{background:#fff}
  .zb.act{background:#0a7cff;color:#fff;border-color:#0a7cff}
  .crange{font-size:12.5px;font-weight:700;color:#475569;font-variant-numeric:tabular-nums}
  .crange .live{color:#10b350}
  .cbox{position:relative}
  .ctip{position:absolute;top:10px;min-width:170px;max-width:260px;padding:8px 10px;border-radius:12px;background:rgba(15,23,42,.92);color:#e2e8f0;
    font-size:12px;pointer-events:none;opacity:0;transition:opacity .12s;box-shadow:0 8px 24px rgba(15,23,42,.3);z-index:2}
  .ctip.show{opacity:1}
  .ctip .th{font-weight:800;color:#fff;margin-bottom:4px;font-variant-numeric:tabular-nums}
  .ctip .tr{display:flex;align-items:center;gap:6px;line-height:1.55}
  .ctip .tr i{width:8px;height:8px;border-radius:2px;flex:none}
  .ctip .tr span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .ctip .tr b{font-variant-numeric:tabular-nums;color:#fff}
  .cstats{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:6px 10px}
  .cst{display:flex;align-items:center;flex-wrap:wrap;gap:2px 6px;padding:6px 10px;border-radius:12px;background:rgba(255,255,255,.55);border:1px solid rgba(255,255,255,.85);font-size:12px;color:#334155}
  .cst i{width:10px;height:10px;border-radius:3px;flex:none}
  .cst span{flex:1 1 auto;font-weight:700}
  .cst b{font-weight:700;color:#0f172a;font-variant-numeric:tabular-nums;white-space:nowrap}
  .bigchart{width:100%;height:340px;display:block;touch-action:none}
  .cnote{font-size:12px;color:#64748b}

  /* Settings page scroll container */
  .page[data-page="settings"] {
    max-height: var(--page-max, calc(100dvh - 120px));
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
    padding-right: 6px;
  }
  .page[data-page="settings"]::-webkit-scrollbar {
    width: 6px;
  }
  .page[data-page="settings"]::-webkit-scrollbar-track {
    background: rgba(0, 0, 0, 0.04);
    border-radius: 6px;
  }
  .page[data-page="settings"]::-webkit-scrollbar-thumb {
    background: rgba(100, 116, 139, 0.4);
    border-radius: 6px;
  }
  .page[data-page="settings"]::-webkit-scrollbar-thumb:hover {
    background: rgba(100, 116, 139, 0.65);
  }

  .spage { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 12px; align-items: start; }
  .sgrp { padding: 12px 16px; border-radius: 20px; display: flex; flex-direction: column; }
  .sgrp h3 { margin: 0 0 8px; font-size: 14px; font-weight: 800; color: #1e3a8a; }
  .srow { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 7px 0; border-top: 1px solid rgba(180, 205, 235, 0.45); font-size: 13px; }
  .srow:first-of-type { border-top: 0; }
  .sname { color: #334155; font-weight: 600; min-width: 0; flex: 1; }
  .srow-right { display: inline-flex; align-items: center; gap: 8px; flex-shrink: 0; }
  .sctl { display: inline-flex; align-items: center; gap: 6px; width: 140px; justify-content: flex-end; }
  .sctl input[type=number], .sctl select {
    width: 110px;
    height: 32px;
    box-sizing: border-box;
    padding: 5px 8px;
    border-radius: 10px;
    border: 1px solid #cbdcef;
    background: #f5f9ff;
    font: inherit;
    font-size: 13px;
    color: #0f172a;
    text-align: right;
  }
  .sctl select { text-align: left; }
  .sctl small, .sctl .sunit { color: #64748b; font-weight: 700; font-size: 12px; min-width: 20px; }
  .sctl .sbtn {
    width: 110px;
    height: 32px;
    box-sizing: border-box;
    padding: 5px 8px;
    border-radius: 10px;
    background: linear-gradient(135deg, #0084ff, #005cd2);
    color: #fff;
    font-size: 12px;
    font-weight: 700;
    text-align: center;
  }
  .sctl .sbtn:disabled, .tgl:disabled { opacity: .45; cursor: not-allowed; }
  .sctl .tgl {
    width: 44px;
    height: 24px;
    border-radius: 12px;
    background: #cbd5e1;
    position: relative;
    transition: .2s;
    margin-right: 66px;
  }
  .sctl .tgl i {
    position: absolute;
    top: 3px;
    left: 3px;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #fff;
    box-shadow: 0 1px 3px rgba(0, 0, 0, .25);
    transition: .2s;
  }
  .sctl .tgl.on { background: #0a7cff; }
  .sctl .tgl.on i { left: 23px; }
  .sval { font-weight: 800; color: #0f172a; text-align: right; width: 110px; overflow-wrap: anywhere; }

  .sinfo-btn {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    border: 1.5px solid #94a3b8;
    background: rgba(255, 255, 255, 0.8);
    color: #2563eb;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, serif;
    font-style: italic;
    font-weight: 800;
    font-size: 12.5px;
    line-height: 1;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.2s ease;
    flex-shrink: 0;
    padding: 0;
  }
  .sinfo-btn:hover {
    background: #2563eb;
    color: #ffffff;
    border-color: #2563eb;
    box-shadow: 0 0 8px rgba(37, 99, 235, 0.45);
    transform: scale(1.08);
  }
  .sempty { margin: 0; color: #64748b; font-size: 13px; }

  /* Modals: Param Info & Unlock Confirm */
  .param-info-body { padding: 4px 0 12px; }
  .param-info-code { margin-bottom: 10px; }
  .badge-code {
    display: inline-block;
    padding: 3px 8px;
    border-radius: 6px;
    background: #e0e7ff;
    color: #3730a3;
    font-size: 11.5px;
    font-weight: 800;
    font-family: monospace;
  }
  .param-info-desc {
    font-size: 14.5px;
    line-height: 1.55;
    color: #1e293b;
    margin: 0 0 16px;
  }
  .param-info-meta {
    background: rgba(255, 255, 255, 0.6);
    border: 1px solid rgba(180, 205, 235, 0.5);
    border-radius: 14px;
    padding: 10px 14px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-size: 13px;
  }
  .param-info-meta .prow {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .param-info-meta .plbl { color: #64748b; font-weight: 600; }
  .param-info-meta .pval { color: #0f172a; font-weight: 700; }
  .param-info-meta .code-font { font-family: monospace; font-size: 12px; }

  .confirm-card { max-width: 440px; }
  .confirm-body { padding: 6px 0 14px; }
  .confirm-msg { font-size: 15px; line-height: 1.55; color: #1e293b; margin: 0; }
  .danger-btn {
    background: linear-gradient(135deg, #ef4444, #dc2626) !important;
    color: #fff !important;
    box-shadow: 0 4px 14px rgba(220, 38, 38, 0.4) !important;
  }

  @media (max-width: 600px){
    .bigchart{height:260px}
    .spage{grid-template-columns:1fr}
  }


  /* Protections Summary Card under Power/Energy and On/Off Button */
  .dash-prot-card {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 10px 14px;
    border-radius: 20px;
    background: rgba(255, 255, 255, 0.65);
    border: 1px solid rgba(255, 255, 255, 0.85);
    box-shadow: 0 4px 12px rgba(30, 50, 90, 0.05);
    margin-top: auto;
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
    overflow: hidden;
  }
  .prot-card-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 8px;
  }
  .prot-card-title-row {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .prot-card-icon {
    color: #0284c7;
    display: flex;
    align-items: center;
  }
  .prot-card-icon svg {
    width: 16px;
    height: 16px;
  }
  .prot-card-title {
    font-size: 11.5px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: #475569;
  }
  .prot-card-status {
    font-size: 11px;
    font-weight: 700;
    padding: 2px 8px;
    border-radius: 8px;
    background: rgba(18, 180, 85, 0.12);
    color: #15803d;
    border: 1px solid rgba(18, 180, 85, 0.25);
  }
  .prot-card-status.bad {
    background: rgba(239, 68, 68, 0.15);
    color: #b91c1c;
    border-color: rgba(239, 68, 68, 0.35);
  }
  .prot-card-status.off {
    background: rgba(148, 163, 184, 0.15);
    color: #64748b;
    border-color: rgba(148, 163, 184, 0.25);
  }
  .prot-card-actions {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }
  .prot-reset-btn {
    flex: none;
    padding: 2px 9px;
    border-radius: 8px;
    font-size: 11px;
    font-weight: 700;
    line-height: 1.4;
    color: #fff;
    background: #dc2626;
    border: 1px solid #dc2626;
    box-shadow: 0 2px 6px rgba(220, 38, 38, 0.3);
    cursor: pointer;
  }
  .prot-reset-btn:hover { background: #b91c1c; border-color: #b91c1c; }
  .prot-reset-btn[hidden] { display: none; }
  .prot-badges-grid {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 6px;
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
  }
  .prot-badge {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 6px 2px;
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.65);
    border: 1px solid rgba(226, 232, 240, 0.9);
    transition: all 0.2s ease;
    min-width: 0;
    max-width: 100%;
    box-sizing: border-box;
    overflow: hidden;
  }
  .prot-badge .pb-lbl {
    font-size: clamp(8px, 2vw, 10px);
    font-weight: 800;
    color: #64748b;
    letter-spacing: 0.04em;
    margin-bottom: 2px;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .prot-badge .pb-val {
    font-family: 'Roboto Mono', monospace;
    font-size: clamp(9.5px, 2.4vw, 12px);
    font-weight: 800;
    color: #0f172a;
    white-space: nowrap;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  @media (max-width: 480px) {
    .dash-prot-card {
      padding: 8px 10px;
    }
    .prot-badges-grid {
      grid-template-columns: repeat(auto-fit, minmax(54px, 1fr));
      gap: 5px;
    }
  }
  @container (max-width: 440px) {
    .dash-prot-card {
      padding: 8px 10px;
    }
    .prot-badges-grid {
      grid-template-columns: repeat(auto-fit, minmax(54px, 1fr));
      gap: 5px;
    }
  }
  .prot-badge.trip {
    background: rgba(239, 68, 68, 0.15);
    border-color: #ef4444;
  }
  .prot-badge.trip .pb-lbl, .prot-badge.trip .pb-val {
    color: #dc2626;
  }


  /* V/A header: lock button right after the title, same position in both blocks */
  .ctl .ch .ct{min-width:64px}
  .ctl .ch .lockb{margin-left:4px;margin-right:0}
  .ctl .ch:has(.lockb) .val{margin-left:auto}
  .lockb .lockb-lbl{gap:5px}

  /* Status block under the PSU: short line, tap to expand details, any tap collapses */
  .alert{flex-direction:column;align-items:stretch;justify-content:flex-start;gap:0;padding:0;margin-top:0;border-radius:20px;width:100%}
  .al-head{display:flex;align-items:center;gap:10px;padding:10px 14px;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;outline:none}
  .al-head:focus-visible{box-shadow:inset 0 0 0 2px currentColor;border-radius:20px}
  .al-head .ai{display:inline-flex;flex:none}
  .al-head .ai svg{width:16px;height:16px}
  .al-head{white-space:nowrap;overflow:hidden}
  .al-txt{flex:1;min-width:0;font-size:13px;font-weight:700;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .al-btn{flex:none;padding:4px 10px;border-radius:10px;font-size:12px;font-weight:700;color:#fff;background:#dc2626;box-shadow:0 2px 6px rgba(220,38,38,.3)}
  .al-info{flex:none;width:24px;height:24px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;background:rgba(255,255,255,.65);border:1px solid currentColor;transition:transform .2s,background .2s}
  .al-info svg{width:16px;height:16px}
  .alert.open .al-info{background:currentColor}
  .alert.open .al-info svg{color:#fff}
  .al-more{display:none;padding:0 14px 12px 40px;font-size:12.5px;font-weight:500;line-height:1.5;color:inherit;opacity:.9}
  .alert.open .al-more{display:block}
  @media (max-width: 820px){.dash-col-left > .alert{order:2}}
  @container (max-width: 760px){.dash-col-left > .alert{order:2}}

  /* Profiles page */
  .ppage{display:flex;flex-direction:column;gap:12px}
  .phead{padding:14px 18px;border-radius:22px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
  .phead h3{display:flex;align-items:center;gap:6px;margin:0;font-size:16px;font-weight:800;color:#1e293b}
  .phead h3 svg{width:18px;height:18px;color:#0084ff}
  .phead p{margin:3px 0 0;font-size:12.5px;font-weight:600;color:#64748b}
  .pslots{display:flex;flex-wrap:wrap;gap:5px;margin-top:8px}
  .pslots i{font-style:normal;font-size:11px;font-weight:800;padding:2px 7px;border-radius:7px;background:rgba(148,163,184,.15);color:#94a3b8}
  .pslots i.used{background:rgba(0,132,255,.14);color:#0369a1}
  .pbtn{display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:12px;font-size:13px;font-weight:700;color:#334155;background:rgba(255,255,255,.8);border:1px solid #cbdcef;cursor:pointer;transition:.15s}
  .pbtn svg{width:16px;height:16px}
  .pbtn.primary{background:linear-gradient(180deg,#2b84ff,#0056d6);color:#fff;border-color:transparent;box-shadow:0 0 12px rgba(0,110,255,.35)}
  .pbtn.danger{color:#b91c1c;border-color:rgba(239,68,68,.35)}
  .pbtn:disabled{opacity:.5;cursor:not-allowed;box-shadow:none}
  .pgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px}
  .pcard{padding:14px 16px;border-radius:20px;display:flex;flex-direction:column;gap:10px}
  .pcard-top{display:flex;align-items:center;gap:10px;min-width:0}
  .pslot{flex:none;min-width:38px;height:28px;padding:0 8px;border-radius:9px;display:inline-flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;color:#fff;background:linear-gradient(135deg,#0084ff,#0050c8)}
  .pname{flex:1;min-width:0;font-size:15px;font-weight:800;color:#0f172a;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .pmeta{display:flex;flex-wrap:wrap;gap:6px}
  .pmeta span{font-size:12px;font-weight:700;color:#475569;background:rgba(255,255,255,.7);border:1px solid rgba(226,232,240,.9);padding:3px 8px;border-radius:8px}
  .pact{display:flex;gap:6px;flex-wrap:wrap}
  .pempty,.pnote{padding:14px 18px;border-radius:20px;font-size:13px;font-weight:600;color:#64748b}
  .mcard .pnote{padding:8px 12px;border-radius:12px;background:rgba(245,158,11,.1);color:#b45309;margin:8px 0}
  .shell.ro .pact,.shell.ro [data-action="pf-new"]{display:none!important}

  /* modal always fits inside the card and scrolls */
  .modal .mcard{max-height:min(88vh,100%)}
  .page[data-page="profiles"].act{min-height:560px}

  /* Protections: current value in brackets */
  .prot-badge .pb-cur{font-family:'Roboto Mono',monospace;font-size:10px;font-weight:700;color:#64748b;white-space:nowrap;margin-top:1px;min-height:12px}
  .prot-badge.trip .pb-cur{color:#dc2626}

  /* Profile editor: editable parameters */
  .ph4{display:flex;align-items:center;justify-content:space-between;gap:8px}
  .preset-all{font-size:11px;font-weight:700;text-transform:none;letter-spacing:0;color:#0066cc;background:none;border:0;cursor:pointer;padding:2px 4px}
  .preset-all[hidden]{display:none}
  .phint{margin:-4px 0 8px;font-size:12px;color:#64748b;line-height:1.4}
  .srow.sprog-row{flex-wrap:wrap;row-gap:6px}
  .srow.sprog-row .sname{flex:1 1 auto;min-width:0}
  .srow.sprog-row .sctl{min-width:0;width:auto}
  .sprog{flex:1 1 100%;min-width:0;display:flex;flex-wrap:wrap;gap:4px}
  .sprog .spc{display:inline-flex;align-items:baseline;gap:4px;padding:2px 7px;border-radius:7px;background:rgba(0,132,255,.08);color:#0f172a;font-size:11.5px;font-weight:800;font-variant-numeric:tabular-nums;white-space:nowrap}
  .sprog .spc em{font-style:normal;font-size:10px;font-weight:800;color:#64748b}
  .sprog .spc.empty{background:rgba(148,163,184,.15);color:#64748b}
  .sprog.bad .spc{background:rgba(220,38,38,.09);color:#dc2626}
  @media (max-width:480px){.srow.sprog-row .sname{flex-basis:auto;flex:1 1 0}}
  .sl-fields{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px}
  .sl-in{display:flex;align-items:center;gap:6px}.sl-in input{flex:1;min-width:0}.sl-in small{color:#64748b;font-size:11px;min-width:22px}
  .phint.sl-bad{color:#dc2626;font-weight:700;margin-top:8px}
  .ptable.pedit > div.prow{display:grid;grid-template-columns:1fr auto 22px;grid-template-rows:auto auto;align-items:center;gap:0 6px}
  .prow .plbl{font-size:12.5px;color:#334155}
  .prow .pin{display:inline-flex;align-items:center;gap:4px}
  .prow .pin input{width:74px;padding:4px 6px;border-radius:8px;border:1px solid #cbdcef;background:#fff;font:700 13px 'Roboto Mono',monospace;color:#0066cc;text-align:right}
  .prow .pin em{font-style:normal;font-size:11px;color:#64748b;min-width:22px}
  .prow .preset{visibility:hidden;width:22px;height:22px;border-radius:50%;border:0;background:rgba(0,102,204,.1);color:#0066cc;cursor:pointer;font-size:13px;padding:0}
  .prow.man .preset{visibility:visible}
  .prow.man .pin input{border-color:#f59e0b;background:#fffbeb;color:#b45309}
  .prow .skip{grid-column:1/-1;font-size:10.5px;color:#94a3b8;margin:0!important}
  .prow.man .skip{color:#b45309}
  @media (max-width:560px){.ptable.pedit{grid-template-columns:1fr}}
  .pask{margin:10px 0;padding:10px 12px;border-radius:12px;background:#fff7ed;border:1px solid #fdba74;color:#9a3412;font-size:13px;font-weight:600}
  .pask[hidden]{display:none}
  .pask p{margin:0 0 8px}
  .pask div{display:flex;justify-content:flex-end;gap:8px}
  .pstate{margin-left:auto;font-size:11px;font-weight:700;color:#94a3b8;white-space:nowrap}
  .pstate.ok{color:#16a34a}


  /* Gauges: value and unit on one line, placed lower, where the unit used to be */
  .gline{display:flex;align-items:baseline;justify-content:center;gap:6px;white-space:nowrap}
  .gauges-expanded .gtxt{padding-top:24%}
  .gauges-expanded .gline .gunit{margin-top:0;font-size:clamp(20px,2.2vw,28px);color:#475569}

  /* Energy: Wh and Ah side by side */
  .sv .sv-sep{display:inline-block;width:1px;height:18px;background:rgba(100,116,139,.35);margin:0 8px;align-self:center}
  .dash-stats-col .stat.e .sv{flex-wrap:wrap;row-gap:2px;padding-right:44px}

  /* Input voltage and output on-time above the voltage block */
  .info-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  .info-cell{display:flex;align-items:center;gap:6px;padding:7px 12px;border-radius:14px;min-width:0;font-size:13px;color:#334155;background:rgba(255,255,255,.65);border:1px solid rgba(255,255,255,.85);box-shadow:0 2px 6px rgba(30,50,90,.05)}
  .info-cell .info-icon{display:flex;flex:none;color:#0284c7}
  .info-cell .info-icon svg{width:16px;height:16px}
  .ontime-cell .info-icon{color:#7c3aed}
  .info-cell .info-label{flex:1;min-width:0;color:#64748b;font-size:10.5px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .info-cell .info-main{display:inline-flex;align-items:baseline;gap:3px;flex:none}
  .info-cell .info-val{font-family:'Roboto Mono',monospace;font-size:14px;font-weight:800;color:#0f172a;font-variant-numeric:tabular-nums}
  .info-cell .info-unit{font-size:11px;font-weight:700;color:#64748b}
  .info-cell .info-sub{flex:none;font-size:10.5px;font-weight:700;color:#64748b;white-space:nowrap}
  .info-cell .info-sub:empty{display:none}
  .vin-cell.warn .info-val,.vin-cell.warn .info-sub{color:#ea580c}
  .vin-cell.hot .info-val{color:#dc2626}

  /* Settings: +/- around numeric fields */
  .sctl{width:auto;min-width:140px}
  .sstep{display:inline-flex;align-items:center;gap:4px}
  .sctl .sstep input[type=number]{width:74px}
  .sstep-b{flex:none;width:26px;height:26px;padding:0;border-radius:9px;border:1px solid #cbdcef;background:#fff;color:#0369a1;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;transition:background .15s,transform .1s}
  .sstep-b svg{width:16px;height:16px}
  .sstep-b:hover{background:#e8f2ff}
  .sstep-b:active{transform:scale(.92)}
  .sstep:has(input:disabled) .sstep-b{opacity:.4;pointer-events:none}
  @media (max-width:480px){
    .srow{flex-wrap:wrap;row-gap:6px}
    .srow .sname{flex-basis:100%}
    .srow .srow-right{margin-left:auto}
  }

  /* Parameter info: structured, easier to read */
  .pi-sec{margin:0 0 10px;padding:10px 12px;border-radius:12px;background:#f5f9ff;border-left:3px solid #0084ff}
  .pi-sec h5{margin:0 0 4px;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.05em;color:#64748b}
  .pi-sec p{margin:0;font-size:13.5px;line-height:1.55;color:#1e293b}
  .pi-sec.h{border-left-color:#7c3aed;background:#f7f5ff}
  .pi-sec.t{border-left-color:#16a34a;background:#f0fdf4}
  .pi-sec.x{border-left-color:#f59e0b;background:#fffbeb}
  .pi-sec.x p{color:#92400e}

  /* The input metrics and V/A controls move as one group so the control bottom
     aligns with the protection panel without separating the metrics from voltage. */
  @media (min-width: 821px){
    .ctl-stack{display:flex;flex-direction:column;gap:12px;min-width:0;margin-top:auto}
  }
  @container (min-width: 761px){
    .ctl-stack{display:flex;flex-direction:column;gap:12px;min-width:0;margin-top:auto}
  }
  @media (max-width: 820px){
    .ctl-stack{display:contents !important}
  }
  @container (max-width: 760px){
    .ctl-stack{display:contents !important}
  }

  @media (max-width: 600px){
    .info-cell{flex-wrap:wrap;row-gap:2px;padding:6px 10px}
    .info-cell .info-label{flex-basis:calc(100% - 22px)}
    .info-cell .info-main{margin-left:22px}
    .dash-stats-col .stat.e .sv{flex-wrap:nowrap;padding-right:0}
    .dash-stats-col .stat.e .ebars{display:none}
    .dash-stats-col .stat.e .sv span{font-size:19px}
    .dash-stats-col .stat.e .sv .sv-sep{margin:0 5px;height:14px}
  }

  /* Header layout & temperature chips: right-aligned with network badge above temperatures */
  .head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    width: 100%;
    margin-bottom: 2px;
  }
  .head .title {
    display: flex;
    flex-direction: column;
    min-width: 0;
    gap: 2px;
  }
  .head .title-top {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
  .head .title h1 {
    font-size: 22px;
    font-weight: 800;
    color: #0f172a;
    margin: 0;
    letter-spacing: -0.02em;
  }
  .head .title p {
    font-size: 12px;
    font-weight: 500;
    color: #64748b;
    margin: 0;
  }
  .head-right {
    display: flex;
    flex-direction: column;
    gap: 4px;
    align-items: flex-end;
    margin-left: auto;
    flex-shrink: 0;
  }
  .head-net-badges {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 6px;
  }
  .head-temp-wrap {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .keylock-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 38px;
    border-radius: 11px;
    background: rgba(255, 255, 255, 0.7);
    border: 1px solid rgba(255, 255, 255, 0.85);
    color: #64748b;
    cursor: pointer;
    position: relative;
    transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: 0 2px 6px rgba(15, 23, 42, 0.05);
    padding: 0;
    outline: none;
    flex-shrink: 0;
  }
  .keylock-btn:hover {
    background: rgba(255, 255, 255, 0.95);
    color: #0284c7;
    transform: translateY(-1px);
    box-shadow: 0 4px 10px rgba(15, 23, 42, 0.1);
  }
  .keylock-btn:active {
    transform: translateY(0);
  }
  .keylock-btn svg {
    width: 18px;
    height: 18px;
    transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), color 0.25s ease;
  }
  .keylock-btn.locked {
    background: rgba(245, 158, 11, 0.16);
    border-color: rgba(245, 158, 11, 0.55);
    color: #d97706;
    box-shadow: 0 0 0 1px rgba(245, 158, 11, 0.2), 0 3px 8px rgba(245, 158, 11, 0.25);
  }
  .keylock-btn.locked svg {
    color: #d97706;
  }
  .head-temp-row {
    display: flex;
    flex-direction: column;
    gap: 3px;
    align-items: flex-end;
    justify-content: flex-start;
  }
  .head-temp-row .temp-mini-cell {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 2.5px 8px;
    border-radius: 9px;
    font-size: 11px;
    white-space: nowrap;
    line-height: 1.15;
    min-width: 104px;
    box-sizing: border-box;
    justify-content: flex-start;
  }
  .head-temp-row .temp-mini-cell .temp-val {
    margin-left: auto;
    font-family: 'Roboto Mono', monospace;
    font-size: 12px;
    font-weight: 800;
    color: #1e293b;
  }
  .head-temp-row .temp-icon svg {
    width: 13px;
    height: 13px;
  }
  .head-temp-row .temp-label {
    font-size: 10px;
    font-weight: 600;
    color: #64748b;
  }
  .head-temp-row .temp-unit {
    font-size: 10px;
    color: #64748b;
  }
  @media (min-width: 601px) {
    .head-right {
      flex-direction: column;
      align-items: flex-end;
      gap: 4px;
    }
  }
  @media (max-width: 600px) {
    .head {
      align-items: flex-start;
    }
    .head-right {
      flex-direction: column;
      align-items: flex-end;
      gap: 3px;
    }
    .head-net-badges {
      display: flex;
      justify-content: flex-end;
      align-items: center;
      gap: 5px;
    }
    .head-temp-wrap {
      gap: 4px;
    }
    .keylock-btn {
      width: 32px;
      height: 34px;
      border-radius: 9px;
    }
    .keylock-btn svg {
      width: 16px;
      height: 16px;
    }
    .head-temp-row {
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
      align-items: flex-end;
      gap: 3px;
    }
    .head .title-top h1 {
      font-size: clamp(17px, 5vw, 22px);
    }
    .head-temp-row .temp-mini-cell {
      padding: 2px 6px;
      gap: 4px;
      min-width: 95px;
    }
    .head-temp-row .temp-label {
      font-size: 9px;
    }
    .head-temp-row .temp-val {
      font-size: 11px;
    }
    .head-temp-row .temp-unit {
      font-size: 9px;
    }
  }

  /* The alert is completely opaque, single line header, expands on click over lower blocks */
  .dash-grid{position:relative}
  .dash-col-left{position:relative}
  .dash-col-left > .alert{
    position:absolute;
    top:43%;
    left:0;
    right:0;
    width:auto;
    z-index:40;
    max-height:60%;
    overflow:hidden;
    margin:0;
    background:#ffffff !important;
    border:1px solid #ef4444;
    box-shadow:0 10px 25px -3px rgba(0,0,0,0.18),0 4px 6px -2px rgba(0,0,0,0.08);
  }
  .dash-col-left > .alert.warn{
    border-color:#f59e0b;
  }
  .dash-col-left > .alert.open{
    overflow-y:auto;
  }
  .dash-col-left > .alert .al-more{
    background:#ffffff;
    border-top:1px solid #fecaca;
    padding:10px 14px 12px;
    font-size:12px;
    line-height:1.45;
    color:#475569;
  }
  .dash-col-left > .alert.warn .al-more{
    border-top-color:#fde68a;
    color:#78350f;
  }
  @media (max-width:820px){
    .dash-col-left > .alert{top:100px;left:8px;right:8px;max-height:55%}
  }

  /* Gauge icons stay raised and prominent, while numbers and units are lowered */
  .gauges-expanded .gico,.gauges-expanded .gico svg{width:32px;height:32px}
  .gauges-expanded .gico{position:relative;top:-10px;margin-bottom:0}
  .gauges-expanded .gtxt{padding-top:14px}
  .gauges-expanded .gline{position:relative;top:8px}

  /* Presets follow the energy and output controls. */
  .quick[data-r="quickPresets"]{margin-top:-2px;min-height:44px}
  .quick[data-r="quickPresets"] .qt{font-size:11px}
  @media (max-width:600px){.quick[data-r="quickPresets"]{gap:4px;padding:5px 7px}.quick[data-r="quickPresets"] .qt{font-size:10px}.quick[data-r="quickPresets"] .pre{font-size:10px;padding:5px 3px}}

  /* Wide layout: metrics and V/A controls sit right under the PSU image; presets close the
     left column so their bottom lines up with the bottom of the protections panel. */
  @media (min-width: 821px){
    .dash-col-left > .ctl-stack{margin-top:0}
    .dash-col-left > .quick[data-r="quickPresets"]{margin-top:auto}
    .dash-col-right > .dash-prot-card{flex:1 1 auto;display:flex;flex-direction:column}
    .dash-col-right > .dash-prot-card .prot-badges-grid{flex:1 1 auto;align-items:stretch}
    .dash-col-right > .dash-prot-card .prot-badge{justify-content:center;gap:6px}
    .dash-col-right > .dash-prot-card .pb-lbl{font-size:13px}
    .dash-col-right > .dash-prot-card .pb-val{font-size:clamp(15px,1.5vw,20px)}
    .dash-col-right > .dash-prot-card .pb-cur{font-size:12.5px}
  }
  @container (min-width: 761px){
    .dash-col-left > .ctl-stack{margin-top:0}
    .dash-col-left > .quick[data-r="quickPresets"]{margin-top:auto}
    .dash-col-right > .dash-prot-card{flex:1 1 auto;display:flex;flex-direction:column}
    .dash-col-right > .dash-prot-card .prot-badges-grid{flex:1 1 auto;align-items:stretch}
    .dash-col-right > .dash-prot-card .prot-badge{justify-content:center;gap:6px}
    .dash-col-right > .dash-prot-card .pb-lbl{font-size:13px}
    .dash-col-right > .dash-prot-card .pb-val{font-size:clamp(15px,1.5vw,20px)}
    .dash-col-right > .dash-prot-card .pb-cur{font-size:12.5px}
  }
  /* ESP link lost: the last values stay visible but dimmed for a short grace period */
  .shell.stale .psu-cell,.shell.stale .gauges,.shell.stale .dash-stats-col,.shell.stale .info-row,.shell.stale .ctl .val{opacity:.5;transition:opacity .3s}
  .shell.stale .ctl,.shell.stale .pwr-cell,.shell.stale .quick,.shell.stale .sctl{pointer-events:none}
  /* Narrow screens: gauges scaled to the arc so values and icons stay inside it */
  @media (max-width:600px){
    .gauges-expanded{gap:8px;padding:10px 10px 10px}
    .gauges-expanded .gauge .gbox{max-width:170px}
    .gauges-expanded .gtxt{padding-top:16%;justify-content:center;gap:2px}
    .gauges-expanded .gico,.gauges-expanded .gico svg{width:18px;height:18px}
    .gauges-expanded .gico{position:static;top:auto;margin:0 0 2px}
    .gauges-expanded .gline{position:static;top:auto;gap:3px}
    .gauges-expanded .gauge .gnum{font-size:clamp(21px,6.6vw,28px);letter-spacing:-.01em}
    .gauges-expanded .gline .gunit,.gauges-expanded .gunit{font-size:clamp(12px,3.4vw,15px);margin:0}
    .gauges-expanded .gauge .gset{margin-top:4px;font-size:clamp(10px,2.9vw,12px);padding:3px 8px;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis;box-sizing:border-box}
    .gauges-expanded .gmode{font-size:12.5px;padding:5px 12px;margin-top:2px}
  }
  @container (max-width:560px){
    .gauges-expanded{gap:8px;padding:10px 10px 10px}
    .gauges-expanded .gauge .gbox{max-width:170px}
    .gauges-expanded .gtxt{padding-top:16%;justify-content:center;gap:2px}
    .gauges-expanded .gico,.gauges-expanded .gico svg{width:18px;height:18px}
    .gauges-expanded .gico{position:static;top:auto;margin:0 0 2px}
    .gauges-expanded .gline{position:static;top:auto;gap:3px}
    .gauges-expanded .gauge .gnum{font-size:clamp(21px,6.6cqi,28px);letter-spacing:-.01em}
    .gauges-expanded .gline .gunit,.gauges-expanded .gunit{font-size:clamp(12px,3.4cqi,15px);margin:0}
    .gauges-expanded .gauge .gset{margin-top:4px;font-size:clamp(10px,2.9cqi,12px);padding:3px 8px;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis;box-sizing:border-box}
    .gauges-expanded .gmode{font-size:12.5px;padding:5px 12px;margin-top:2px}
  }

  /* Quick settings: profile picker on the first row, presets below */
  .quick[data-r="quickPresets"]{flex-wrap:wrap;row-gap:6px;padding:8px 12px}
  .quick[data-r="quickPresets"] .qhead{display:flex;align-items:center;gap:8px;flex:1 1 100%;min-width:0}
  .quick[data-r="quickPresets"] .qpres{display:flex;gap:6px;flex:1 1 100%;min-width:0}
  .quick[data-r="quickPresets"] .qpres .pre{flex:1 1 0}
  .qprof-wrap{flex:1 1 auto;min-width:0;max-width:100%}
  .qprof-btn{height:30px;padding:0 10px;border-radius:11px;border:1px solid #cbdcef;background:#fff;font:600 12.5px system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;box-shadow:0 2px 5px rgba(50,70,110,.06)}
  .qprof-btn.act{border-color:#2b84ff;color:#0056d6;box-shadow:0 0 0 2px rgba(43,132,255,.18)}
  .qprof-btn:disabled{opacity:.6;cursor:default}
  @media (max-width:820px){.quick[data-r="quickPresets"]{overflow:visible;flex-wrap:wrap}}
  @container (max-width:760px){.quick[data-r="quickPresets"]{overflow:visible;flex-wrap:wrap}}
  @media (max-width:600px){.quick[data-r="quickPresets"]{padding:7px 9px}.quick[data-r="quickPresets"] .qt{font-size:11px}.qprof-btn{font-size:13px;height:32px}.quick[data-r="quickPresets"] .pre{font-size:11px;padding:5px 3px}}

  /* Profile editor and dialogs on phones: floating centered window with visible margins */
  .mcard{overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
  .modal{overscroll-behavior:contain}
  @media (max-width:600px){
    .modal{padding:14px 12px;align-items:center;justify-content:center}
    .modal .mcard,.mcard{max-width:calc(100vw - 24px);width:100%;margin:auto;max-height:calc(100dvh - 36px);border-radius:24px;padding:0 14px;
      box-shadow:0 20px 50px rgba(15,28,52,.45),0 0 0 1px rgba(255,255,255,.8);
      background:linear-gradient(180deg,#ffffff 0%,#f3f8fd 100%)}
    .mcard > .mhead{position:sticky;top:0;z-index:3;margin:0 -16px 12px;padding:14px 16px 10px;background:rgba(255,255,255,.97);gap:10px}
    .mhead h3{font-size:17px;line-height:1.25;min-width:0}
    .mhead .x{flex:none;width:32px;height:32px}
    .fields{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px;margin-bottom:14px}
    .mhead + .fields{grid-template-columns:minmax(0,1fr) 108px}
    .fields label{min-width:0;font-size:11.5px;justify-content:flex-end;gap:5px}
    .fields select,.fields input{width:100%;min-width:0;box-sizing:border-box;font-size:16px;padding:9px 10px;text-overflow:ellipsis}
    .seg{margin-bottom:14px}
    .seg button{padding:9px 6px;font-size:13.5px}
    .mcard h4{margin:14px 0 6px}
    .ptable{grid-template-columns:1fr;padding:4px 12px;gap:0}
    .ptable.pedit > div.prow{grid-template-columns:minmax(0,1fr) auto 26px;padding:6px 0}
    .prow .pin input{width:84px;font-size:16px;padding:5px 7px}
    .prow .preset{width:26px;height:26px}
    .checks li{align-items:flex-start;font-size:12.5px;line-height:1.35}
    .confirm{font-size:12.5px;line-height:1.4}
    .confirm input{flex:none;width:18px;height:18px;margin:1px 0 0}
    .mcard > .mfoot{position:sticky;bottom:0;z-index:3;margin:14px -16px 0;padding:10px 16px calc(10px + env(safe-area-inset-bottom,0px));
      background:rgba(255,255,255,.97);display:flex;flex-wrap:wrap;gap:8px;justify-content:stretch!important}
    .mcard > .mfoot button{flex:1 1 0;min-width:0;padding:11px 6px;font-size:13.5px;line-height:1.2;white-space:normal}
    .mcard > .mfoot button.primary:nth-child(n+4){flex:1 1 100%}
    .confirm-card .confirm-body,.param-info-body{padding-bottom:4px}
  }



  /* Custom Dropdown Popover matching Panel Glassmorphic Design */
  .c-dropdown-popover {
    position: fixed;
    inset: 0;
    display: none;
    z-index: 100005;
    pointer-events: auto;
  }
  .c-dropdown-popover.show {
    display: block;
  }
  .c-popover-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(15, 23, 42, 0.45);
  }
  .c-popover-menu {
    position: fixed;
    z-index: 100006;
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.98) 0%, rgba(243, 248, 254, 0.98) 100%);
    border: 1px solid rgba(255, 255, 255, 0.95);
    box-shadow: 0 16px 36px rgba(15, 30, 60, 0.22), 0 0 0 1px rgba(200, 220, 245, 0.6);
    border-radius: 18px;
    overflow: hidden;
    max-height: 320px;
    display: flex;
    flex-direction: column;
    animation: popoverScale 0.18s cubic-bezier(0.16, 1, 0.3, 1);
    box-sizing: border-box;
  }
  @keyframes popoverScale {
    0% { opacity: 0; transform: scale(0.95) translateY(-4px); }
    100% { opacity: 1; transform: scale(1) translateY(0); }
  }
  .c-popover-menu.centered {
    position: fixed !important;
    top: 50% !important;
    left: 50% !important;
    bottom: auto !important;
    right: auto !important;
    transform: translate(-50%, -50%) !important;
    width: min(440px, calc(100vw - 32px)) !important;
    max-height: min(480px, calc(100dvh - 48px)) !important;
    border-radius: 24px !important;
    box-shadow: 0 24px 60px rgba(15, 28, 52, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.95) !important;
    animation: popoverCenterZoom 0.2s cubic-bezier(0.16, 1, 0.3, 1) !important;
  }
  @keyframes popoverCenterZoom {
    0% { opacity: 0; transform: translate(-50%, -50%) scale(0.92); }
    100% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
  }
  .psu-mode-badge {
    transition: opacity 0.2s ease;
  }
  .c-popover-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 12px;
    border-bottom: 1px solid rgba(226, 232, 240, 0.8);
    background: rgba(255, 255, 255, 0.7);
  }
  .c-popover-title {
    font-size: 11px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: #64748b;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .c-popover-close {
    width: 24px;
    height: 24px;
    border-radius: 7px;
    border: none;
    background: rgba(148, 163, 184, 0.15);
    color: #475569;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: 700;
    transition: all 0.15s ease;
  }
  .c-popover-close:hover {
    background: #ef4444;
    color: #ffffff;
  }
  .c-popover-list {
    overflow-y: auto;
    padding: 6px;
    display: flex;
    flex-direction: column;
    gap: 3px;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
  }
  .c-popover-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 10px;
    border-radius: 11px;
    border: none;
    background: transparent;
    cursor: pointer;
    font-size: 13px;
    font-weight: 600;
    color: #1e293b;
    text-align: left;
    transition: all 0.15s ease;
    gap: 8px;
  }
  .c-popover-item:hover, .c-popover-item:focus {
    background: rgba(2, 132, 199, 0.08);
    color: #0284c7;
  }
  .c-popover-item.act {
    background: linear-gradient(135deg, rgba(2, 132, 199, 0.14), rgba(14, 165, 233, 0.1));
    color: #0369a1;
    font-weight: 700;
  }
  .c-pop-label {
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .c-pop-sub {
    font-size: 10.5px;
    color: #64748b;
    background: rgba(255, 255, 255, 0.7);
    padding: 2px 6px;
    border-radius: 6px;
    border: 1px solid rgba(226, 232, 240, 0.8);
  }
  .c-pop-check {
    color: #0284c7;
    display: flex;
    align-items: center;
    flex: none;
  }
  .c-pop-check svg {
    width: 15px;
    height: 15px;
  }

  /* Custom Select Buttons across the Card */
  .c-select-btn {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    width: 100%;
    box-sizing: border-box;
    padding: 7px 11px;
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.9);
    border: 1px solid #cbdcef;
    color: #1e293b;
    font-size: 13.5px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
    box-shadow: 0 2px 5px rgba(50, 70, 110, 0.06);
  }
  .c-select-btn:hover {
    border-color: #38bdf8;
    background: #ffffff;
  }
  .c-select-val {
    flex: 1;
    text-align: left;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .c-select-arrow {
    flex: none;
    color: #0066cc;
    display: flex;
    align-items: center;
    transition: transform 0.2s ease;
  }
  .c-select-arrow svg {
    width: 13px;
    height: 13px;
  }



  /* Info row under the PSU: input voltage, charge counter (Ah), on-time */
  .info-row{grid-template-columns:repeat(3,minmax(0,1fr))}
  .info-row > .info-cell{flex:1 1 0;min-width:0}
  .ah-cell .info-icon{color:#d97706}
  .info-row > .info-cell{padding:7px 9px;gap:5px}
  .info-row > .info-cell .info-label{font-size:10px;letter-spacing:.02em}
  .info-row > .info-cell .info-val{font-size:13.5px}

  /* Profile caption sits between the front feet of the PSU picture
     (feet centre is ~59% of the image width; the picture is at most 480px wide) */
  .psu-prof-caption{left:calc(50% + min(9%, 43px));max-width:min(48%, 240px)}
  .psu-prof-caption:hover{transform:translateX(-50%) translateY(-1px)}
  .psu-prof-caption.hidden{display:none}

  /* Status line (ESP offline, no PSU reply, fault, heat) takes the caption's place;
     its head stays in that spot and the details open downwards over the blocks below */
  .psu-cell-large > .alert{
    position:absolute;top:calc(100% - 34px);bottom:auto;left:calc(50% + min(9%, 43px));right:auto;
    transform:translateX(-50%);width:max-content;max-width:min(92%, 380px);min-width:0;
    margin:0;z-index:40;order:initial;border-radius:14px;overflow:hidden;
    background:#ffffff !important;border:1px solid #ef4444;
    box-shadow:0 10px 25px -3px rgba(0,0,0,.18),0 4px 6px -2px rgba(0,0,0,.08)
  }
  .psu-cell-large > .alert.warn{border-color:#f59e0b}
  .psu-cell-large > .alert .al-head{padding:5px 8px 5px 10px;gap:7px}
  .psu-cell-large > .alert .al-txt{font-size:12px}
  .psu-cell-large > .alert .al-info{width:20px;height:20px}
  .psu-cell-large > .alert .al-info svg{width:13px;height:13px}
  .psu-cell-large > .alert.open{width:min(92%, 380px);max-height:260px;overflow-y:auto}
  .psu-cell-large > .alert .al-more{background:#ffffff;border-top:1px solid #fecaca;padding:8px 12px 10px;font-size:12px;line-height:1.45;color:#475569;white-space:normal}
  .psu-cell-large > .alert.warn .al-more{border-top-color:#fde68a;color:#78350f}

  /* Quick settings replace the power/energy tiles and match the ON/OFF block height */
  .dash-sub-row > .quick[data-r="quickPresets"]{
    height:140px;margin:0;align-self:center;display:flex;flex-direction:column;flex-wrap:nowrap;
    align-items:stretch;justify-content:space-between;gap:8px;padding:10px 12px;overflow:visible;min-width:0
  }
  .dash-sub-row > .quick[data-r="quickPresets"]{order:0}
  .dash-sub-row > .pwr-cell{order:1}
  .dash-sub-row > .quick[data-r="quickPresets"] .qhead{flex:none;width:100%;justify-content:flex-start}
  .dash-sub-row > .quick[data-r="quickPresets"] .qprof-wrap{flex:1 1 auto}
  .dash-sub-row > .quick[data-r="quickPresets"] .qprof-btn{width:100%}
  .dash-sub-row > .quick[data-r="quickPresets"] .qpres{flex:1 1 auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(52px,1fr));gap:6px;align-content:stretch}
  .dash-sub-row > .quick[data-r="quickPresets"] .qpres .pre{height:100%;min-height:30px;display:flex;flex-direction:column;align-items:center;justify-content:center}
  /* left column ends with the V/A controls, their bottom aligned with the protections panel */
  @media (min-width: 821px){.dash-col-left > .ctl-stack{margin-top:auto}}
  @container (min-width: 761px){.dash-col-left > .ctl-stack{margin-top:auto}}
  @media (max-width: 820px){.dash-sub-row > .quick[data-r="quickPresets"]{height:130px}}
  @container (max-width: 760px){.dash-sub-row > .quick[data-r="quickPresets"]{height:130px}}
  @media (max-width: 600px){.dash-sub-row > .quick[data-r="quickPresets"] .qt{font-size:0;gap:0}.dash-sub-row > .quick[data-r="quickPresets"] .qt svg{width:14px;height:14px}.dash-sub-row > .quick[data-r="quickPresets"] .qprof-btn{height:28px;font-size:12px}.dash-sub-row > .quick[data-r="quickPresets"]{height:116px;padding:7px 8px;gap:5px}.dash-sub-row > .quick[data-r="quickPresets"] .qpres{grid-template-columns:repeat(2,minmax(0,1fr));gap:4px}.dash-sub-row > .quick[data-r="quickPresets"] .qpres .pre{min-height:0;font-size:10.5px;padding:2px}}
  @container (max-width: 560px){.dash-sub-row > .quick[data-r="quickPresets"] .qt{font-size:0;gap:0}.dash-sub-row > .quick[data-r="quickPresets"] .qt svg{width:14px;height:14px}.dash-sub-row > .quick[data-r="quickPresets"] .qprof-btn{height:28px;font-size:12px}.dash-sub-row > .quick[data-r="quickPresets"]{height:116px;padding:7px 8px;gap:5px}.dash-sub-row > .quick[data-r="quickPresets"] .qpres{grid-template-columns:repeat(2,minmax(0,1fr));gap:4px}.dash-sub-row > .quick[data-r="quickPresets"] .qpres .pre{min-height:0;font-size:10.5px;padding:2px}}

  /* Module key lock: icon plus a "Keys" label so it is clear what is locked */
  .keylock-btn{width:auto;padding:0 10px;gap:5px}
  .keylock-btn .keylock-ico{display:inline-flex}
  .keylock-lbl{font-size:11px;font-weight:800;letter-spacing:.02em;white-space:nowrap}
  @media (max-width: 600px){.keylock-btn{width:auto;padding:0 7px;gap:3px}.keylock-lbl{font-size:10px}}


  /* ON/OFF button and V/I knob on the PSU picture lock or unlock the module keys */
  .psu-hit{cursor:pointer;outline:none}
  .psu-hit:hover{fill:#ffffff;fill-opacity:.06}

  /* Narrow layouts: PSU picture and everything under it sit closer to the header */
  @container (max-width: 760px){.dash-col-left > .psu-cell-large{margin-top:-14px}}

  /* "Auto" cell under the temperatures: same size as a temperature cell, switch-like state */
  .head-temp-row .auto-cell{cursor:pointer;font:inherit;text-align:left;color:#334155;transition:background .2s,border-color .2s}
  .head-temp-row .auto-cell .temp-icon{color:#64748b}
  .auto-cell .auto-sw{margin-left:auto;position:relative;flex:none;width:22px;height:12px;border-radius:7px;background:rgba(100,116,139,.35);transition:background .2s}
  .auto-cell .auto-knob{position:absolute;top:2px;left:2px;width:8px;height:8px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(15,23,42,.3);transition:transform .2s}
  .head-temp-row .auto-cell.on{background:rgba(34,197,94,.14);border-color:rgba(34,197,94,.45)}
  .head-temp-row .auto-cell.on .temp-icon,.head-temp-row .auto-cell.on .temp-label{color:#15803d}
  .auto-cell.on .auto-sw{background:#22c55e}
  .auto-cell.on .auto-knob{transform:translateX(10px)}
  .head-temp-row .auto-cell.wait{background:rgba(245,158,11,.14);border-color:rgba(245,158,11,.5)}
  .head-temp-row .auto-cell.wait .temp-icon,.head-temp-row .auto-cell.wait .temp-label{color:#b45309}
  .auto-cell.wait .auto-sw{background:#f59e0b;animation:autoWait 1.6s ease-in-out infinite}
  @keyframes autoWait{50%{opacity:.45}}
  @media (prefers-reduced-motion: reduce){.auto-cell.wait .auto-sw{animation:none}}
  .head-temp-row .auto-cell.na{opacity:.55}
  .shell.ro .auto-cell{pointer-events:none}

  /* Narrow layouts: values in the cells under the PSU picture are centred and stay inside the cell */
  @media (max-width: 600px){
    .info-row > .info-cell{justify-content:center;padding:6px 6px}
    .info-row > .info-cell .info-label{flex:0 1 auto}
    .info-row > .info-cell .info-main{margin-left:0;flex:1 1 100%;justify-content:center;min-width:0}
    .info-row > .info-cell .info-val{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  }
  @container (max-width: 560px){
    .info-row > .info-cell{flex-wrap:wrap;row-gap:2px;justify-content:center;padding:6px 6px}
    .info-row > .info-cell .info-label{flex:0 1 auto}
    .info-row > .info-cell .info-main{margin-left:0;flex:1 1 100%;justify-content:center;min-width:0}
    .info-row > .info-cell .info-val{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  }
  /* Battery over the PSU illustration */
  .psu-bat{cursor:pointer}
  .psusvg.with-bat{margin-left:-4px;width:calc(100% + 4px)}
  .psu-bat-seg{fill:#9fb4d6;fill-opacity:.12;transition:fill .4s,fill-opacity .4s}
  .psu-bat.lvl-ok .psu-bat-seg.on{fill:#6ef53b;fill-opacity:1}
  .psu-bat.lvl-mid .psu-bat-seg.on{fill:#fbbf24;fill-opacity:1}
  .psu-bat.lvl-low .psu-bat-seg.on{fill:#f87171;fill-opacity:1}
  .psu-bat.lvl-na .psu-bat-seg.on{fill:#94a3b8;fill-opacity:.6}
  .psu-bat .psu-bat-bolt{display:none}
  .psu-bat.charging .psu-bat-bolt{display:inline;animation:psuBatBolt 1.2s ease-in-out infinite}
  .psu-bat .psu-bat-seg.chg,.psu-bat .psu-bat-seg.wave{fill:#6ef53b}
  .psu-bat.lvl-mid .psu-bat-seg.chg,.psu-bat.lvl-mid .psu-bat-seg.wave{fill:#fbbf24}
  .psu-bat.lvl-low .psu-bat-seg.chg,.psu-bat.lvl-low .psu-bat-seg.wave{fill:#f87171}
  .psu-bat .psu-bat-down{display:none}
  .psu-bat.discharging .psu-bat-down{display:inline;animation:batDown 1.4s ease-in-out infinite}
  .psu-bat.discharging .psu-bat-rim{stroke:#f59e0b}
  .psu-bat.charging .psu-bat-rim{stroke:#4ade80}
  .psu-bat.charging .psu-bat-rim{animation:psuBatRim 2.4s ease-in-out infinite}
  .psu-bat.lvl-low:not(.charging) #psu-bat-soc{animation:psuBatBolt 1.6s ease-in-out infinite;fill:#fecaca}
  @keyframes psuBatNext{0%,100%{fill-opacity:.15}50%{fill-opacity:1}}
  @keyframes psuBatRim{0%,100%{stroke-opacity:.55}50%{stroke-opacity:1}}
  @keyframes psuBatBolt{0%,100%{opacity:1}50%{opacity:.35}}
  @media (prefers-reduced-motion:reduce){.psu-bat *{animation:none!important}}
  /* Battery page */
  .bpage{display:flex;flex-direction:column;gap:14px;width:100%}
  .bh-card{padding:12px 16px 14px;border-radius:22px;display:flex;flex-direction:column;gap:10px}
  .bh-head{margin-bottom:0;gap:10px;min-width:0}
  .bh-title{min-width:0;flex:1 1 auto}
  .bh-title .prot-card-title{flex:none}
  .bh-sub{font-size:12px;font-weight:600;color:#64748b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;margin-left:4px}
  .bh-pill{display:inline-flex;align-items:center;gap:6px;font-family:inherit;cursor:pointer;flex-shrink:0;line-height:1.4}
  .bh-pill i{width:7px;height:7px;border-radius:50%;background:currentColor}
  .bh-pill.bad i{animation:bhBlink 1.2s ease-in-out infinite}
  .bh-hero{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:8px;align-items:center}
  .bh-gauge{min-width:0;width:100%;max-width:250px;justify-self:center}
  .bh-gauge .gbox{max-width:250px}
  .bh-gauge .gtxt{padding-top:6%}
  .bh-gauge .gico,.bh-gauge .gico svg{width:24px;height:24px}
  .bh-gauge .gnum{font-size:clamp(28px,4.6cqi,44px);font-variant-numeric:tabular-nums}
  .bh-gauge .gunit{font-size:clamp(15px,2cqi,20px);font-weight:800}
  .bh-gauge .gset{font-size:12.5px;font-weight:700;color:#475569}
  .bh-tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
  .bh-tile,.bh-cells{background:rgba(255,255,255,.65);border:1px solid rgba(226,232,240,.9);border-radius:16px;min-width:0;box-sizing:border-box}
  .bh-tile{display:flex;flex-direction:column;gap:6px;padding:10px 12px}
  .bh-th{display:flex;align-items:center;gap:6px;min-width:0}
  .bh-ico{display:inline-flex;flex:none}.bh-ico .bic{width:16px;height:16px}
  .bh-lbl{font-size:10.5px;font-weight:800;color:#64748b;text-transform:uppercase;letter-spacing:.04em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .bh-tv{display:flex;align-items:baseline;gap:4px;min-width:0}
  .bh-tv span{font-family:'Roboto Mono',monospace;font-size:20px;font-weight:800;color:#0f172a;line-height:1.1;font-variant-numeric:tabular-nums;white-space:nowrap}
  .bh-tv small{font-size:12px;font-weight:700;color:#64748b;white-space:nowrap}
  .bh-cells{display:flex;flex-direction:column;gap:8px;padding:10px 12px}
  .bh-cells-h{margin-bottom:0}
  .bh-cells-h .prot-card-icon .bic{width:16px;height:16px}
  .bh-cells-h b{font-family:'Roboto Mono',monospace;font-size:12px;font-weight:800;color:#0f172a;white-space:nowrap}
  .bh-chips{display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:6px}
  .bh-chip{padding:5px 2px;border-radius:12px;background:rgba(255,255,255,.8);border:1px solid rgba(226,232,240,.9);color:#0f172a;font-family:'Roboto Mono',monospace;font-size:12px;font-weight:800;text-align:center;font-variant-numeric:tabular-nums}
  .bh-chips.many .bh-chip{font-size:10.5px;padding:4px 1px}
  .bh-chip.hi{border-color:#0284c7;color:#0369a1;background:rgba(2,132,199,.08)}
  .bh-chip.lo{border-color:#f59e0b;color:#b45309;background:rgba(245,158,11,.1)}
  .bh-chip.none{color:#94a3b8}
  .bh-bal{height:6px;border-radius:999px;background:#dbe3f0;overflow:hidden}
  .bh-bal i{display:block;height:100%;width:0;border-radius:inherit;background:linear-gradient(90deg,#12b455,#5fdc8c);transition:width .8s ease}
  .bh-bal i.warn{background:linear-gradient(90deg,#f59e0b,#fbbf24)}.bh-bal i.bad{background:linear-gradient(90deg,#dc2626,#f87171)}
  .bh-card.off .gnum,.bh-card.off .bh-tv span,.bh-card.off .bh-cells-h b,.bh-card.off .gico{color:#94a3b8;filter:none}
  .bh-card.off .bh-ico,.bh-card.off .bh-cells-h .prot-card-icon{filter:grayscale(1);opacity:.55}
  @container (max-width:620px){
    .bh-card{padding:10px 12px 12px}
    .bh-tiles{grid-template-columns:repeat(2,minmax(0,1fr))}
    .bh-tv span{font-size:17px}
    .bh-sub{display:none}
  }
  @container (max-width:380px){.bh-hero{grid-template-columns:minmax(0,1fr)}.bh-gauge{max-width:220px}}
  .bh-art{position:relative;min-width:0}
  .bh-art::after{content:'';position:absolute;left:12%;right:8%;bottom:2%;height:10%;border-radius:50%;background:radial-gradient(closest-side,rgba(15,40,90,.28),transparent);z-index:-1}
  .ba-svg{display:block;width:100%;height:auto;overflow:visible;filter:drop-shadow(0 0 18px rgba(74,222,128,.18))}
  .bh-card.chg .ba-svg{filter:drop-shadow(0 0 22px rgba(74,222,128,.38))}
  .ba-screen text{font-variant-numeric:tabular-nums}
  .ba-soc,.ba-val{fill:#fff}.ba-soc-l{fill:#f8fafc}.ba-lbl{fill:#cbd5e1}
  .ba-spec{fill:#cbd5e1;letter-spacing:1px}.ba-screen.off .ba-spec{fill:#64748b}
  .ba-div{stroke:#3b82f6;stroke-opacity:.55;stroke-width:4}
  .ba-bar{fill:#0b1d3f;stroke:#4ade80;stroke-width:5;stroke-opacity:.8}
  .ba-seg{fill:#9fb4d6;fill-opacity:.1;transition:fill .4s,fill-opacity .4s}
  .ba-cell-cap{fill:#4ade80;fill-opacity:.85}.ba-cell-body{fill:#0b1d3f;stroke:#4ade80;stroke-width:7}
  .ba-fill{fill:#5ee636}.ba-bolt{fill:#f0fdf4;fill-opacity:.95}
  .ba-ico{fill:#38bdf8}.ba-ico-o{fill:none;stroke:#38bdf8;stroke-width:6}.ba-ico-t{fill:#38bdf8}
  .ba-screen.lvl-ok .ba-seg.on{fill:#7cf545;fill-opacity:1}
  .ba-screen.lvl-mid .ba-seg.on{fill:#fbbf24;fill-opacity:1}.ba-screen.lvl-mid .ba-fill{fill:#fbbf24}
  .ba-screen.lvl-mid .ba-bar,.ba-screen.lvl-mid .ba-cell-body{stroke:#fbbf24}.ba-screen.lvl-mid .ba-cell-cap{fill:#fbbf24}
  .ba-screen.lvl-low .ba-seg.on{fill:#f87171;fill-opacity:1}.ba-screen.lvl-low .ba-fill{fill:#f87171}
  .ba-screen.lvl-low .ba-bar,.ba-screen.lvl-low .ba-cell-body{stroke:#f87171}.ba-screen.lvl-low .ba-cell-cap{fill:#f87171}
  .ba-screen.lvl-na .ba-bar,.ba-screen.lvl-na .ba-cell-body{stroke:#64748b}.ba-screen.lvl-na .ba-cell-cap{fill:#64748b}
  .ba-screen.off .ba-soc,.ba-screen.off .ba-val,.ba-screen.off .ba-soc-l{fill:#64748b}
  .ba-screen.off .ba-ico,.ba-screen.off .ba-ico-t{fill:#475569}.ba-screen.off .ba-ico-o{stroke:#475569}
  .ba-screen .ba-seg.chg,.ba-screen .ba-seg.wave{fill:#7cf545}
  .ba-screen.lvl-mid .ba-seg.chg,.ba-screen.lvl-mid .ba-seg.wave{fill:#fbbf24}.ba-screen.lvl-low .ba-seg.chg,.ba-screen.lvl-low .ba-seg.wave{fill:#f87171}
  .ba-screen .ba-bolt{opacity:0;transition:opacity .3s}
  .ba-screen.charging .ba-bolt{opacity:1;animation:psuBatBolt 1.2s ease-in-out infinite}
  .ba-screen.discharging .ba-soc-l{fill:#fde68a}.ba-screen.charging .ba-soc-l{fill:#bbf7d0}.ba-screen.idle .ba-soc-l{fill:#cbd5e1}
  /* charge run: segment k of m animated ones lights at step k and stays lit until the column is full */
  ${(() => { let k = ''; for (let m = 1; m <= 10; m++) for (let i = 0; i < m; i++) {
    const n = m + 2, on = (i / n) * 100, end = ((m + 1) / n) * 100, r = 2.5;
    k += `@keyframes batFill-${m}-${i}{0%{fill-opacity:.1}${on > 0 ? `${on.toFixed(2)}%{fill-opacity:.1}` : ''}${Math.min(on + r, end).toFixed(2)}%,${end.toFixed(2)}%{fill-opacity:1}${Math.min(100, end + r).toFixed(2)}%,100%{fill-opacity:.1}}\n`;
  } return k; })()}
  @keyframes batDip{0%,100%{fill-opacity:1}12%{fill-opacity:.35}28%{fill-opacity:1}}
  @keyframes batDipTop{0%,100%{fill-opacity:1}12%{fill-opacity:.08}30%{fill-opacity:1}}
  @keyframes batSegBlink{0%,100%{fill-opacity:1}50%{fill-opacity:.15}}
  @keyframes batSegWave{0%{fill-opacity:.08}25%,55%{fill-opacity:.85}80%,100%{fill-opacity:.08}}
  @keyframes batSegDrain{0%,100%{fill-opacity:1}50%{fill-opacity:.3}}
  .bh-card.dis .ba-svg{filter:drop-shadow(0 0 22px rgba(245,158,11,.32))}
  .bh-card.idle .ba-svg{filter:drop-shadow(0 0 16px rgba(59,130,246,.18))}
  .bh-mode{display:inline-flex;align-items:center;gap:5px;padding:3px 10px 3px 8px;border-radius:999px;font-size:12px;font-weight:800;line-height:1.4;white-space:nowrap;flex-shrink:0;border:1px solid transparent}
  .bh-mode-ico{display:inline-flex}.bh-mode-ico:empty{display:none}
  .bh-mode.m-chg{color:#15803d;background:rgba(34,197,94,.12);border-color:rgba(34,197,94,.35)}
  .bh-mode.m-chg .bh-mode-ico{animation:bhBlink 1.2s ease-in-out infinite}
  .bh-mode.m-dis{color:#b45309;background:rgba(245,158,11,.12);border-color:rgba(245,158,11,.38)}
  .bh-mode.m-dis .bh-mode-ico{animation:batDown 1.4s ease-in-out infinite}
  .bh-mode.m-idle{color:#475569;background:rgba(100,116,139,.1);border-color:rgba(100,116,139,.28)}
  .bh-mode.m-na{display:none}
  @keyframes batDown{0%,100%{transform:translateY(-1px)}50%{transform:translateY(2px)}}
  @container (min-width:1000px){
    .bh-card{display:grid;grid-template-columns:minmax(0,1.75fr) minmax(0,1fr);column-gap:16px;row-gap:10px;align-items:center}
    .bh-card > .bh-head,.bh-card > .bh-cells{grid-column:1 / -1}
    .bh-tiles{grid-template-columns:repeat(2,minmax(0,1fr));align-self:center}
    .bh-tile{padding:12px 14px}
    .bh-tv span{font-size:22px}
  }
  @keyframes bhBlink{0%,100%{opacity:1}50%{opacity:.35}}
  @keyframes bhGlow{0%,100%{box-shadow:0 6px 18px rgba(15,40,90,.14)}50%{box-shadow:0 0 0 6px rgba(74,222,128,.25),0 6px 22px rgba(34,197,94,.35)}}
  @media (prefers-reduced-motion:reduce){.bh-card *,.ba-screen *{animation:none!important}}
  .bat-note{margin:0 0 10px;padding:10px 12px;border-radius:14px;background:rgba(10,124,255,.08);color:#1e3a8a;font-size:13px;line-height:1.45}
  .bat-note.warn{background:#fff7ed;border:1px solid #fed7aa;color:#9a3412;display:flex;flex-direction:column;gap:8px;align-items:flex-start}
  .bat-link{display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:12px;background:#0a7cff;color:#fff;font-weight:700;font-size:13px;text-decoration:none}
  .bat-link svg{width:16px;height:16px;flex-shrink:0}
  .bat-list{display:flex;flex-direction:column;gap:8px;margin-bottom:6px}
  .bat-item{display:flex;align-items:center;gap:10px;width:100%;padding:10px 12px;border-radius:14px;border:1px solid rgba(148,180,220,.55);background:rgba(255,255,255,.7);color:#0f172a;font:inherit;font-size:14px;font-weight:700;text-align:left;cursor:pointer;box-sizing:border-box}
  .bat-item:disabled{cursor:default;opacity:.7}
  .bat-item.act{border-color:#0a7cff;background:rgba(10,124,255,.1);box-shadow:0 0 0 2px rgba(10,124,255,.18)}
  .bat-item-ico{display:inline-flex;color:#12b455}.bat-item-ico svg{width:20px;height:20px}
  .bat-item-name{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .bat-item-soc{color:#475569;font-variant-numeric:tabular-nums}
  .bat-item-chk{display:inline-flex;width:18px;color:#0a7cff}.bat-item-chk svg{width:18px;height:18px}
  .bat-hint{margin:8px 0 0;color:#64748b;font-size:12px;line-height:1.4}
  .nav button .nl-s{display:none}
  @media (max-width: 820px){.nav{grid-template-columns:repeat(5,1fr)}}
  @container (max-width: 760px){.nav{grid-template-columns:repeat(5,1fr)}}
  @media (max-width: 480px){
    .nav button .ni{display:none}
    .nav button .nl.has-s{display:none}
    .nav button .nl-s{display:block;font-size:11px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  }
  @container (max-width: 440px){
    .nav button .ni{display:none}
    .nav button .nl.has-s{display:none}
    .nav button .nl-s{display:block;font-size:11px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  }

  /* "Keys" button: bottom edge level with the Auto cell */
  .head-temp-wrap{align-items:flex-end}

  /* Narrow layouts: the status line sits 5px lower; expanded it is centred across the card width */
  @media (max-width: 820px){
    .psu-cell-large > .alert{top:calc(100% - 29px)}
    .psu-cell-large > .alert.open{left:50%}
  }
  @container (max-width: 760px){
    .psu-cell-large > .alert{top:calc(100% - 29px)}
    .psu-cell-large > .alert.open{left:50%}
  }

  /* Card content keeps its own stacking order, so nothing on the dashboard scrolls over the
     Home Assistant top bar; dialogs, menus and toasts live outside .wrap and stay on top */
  .wrap{isolation:isolate}

  /* the card is hidden (background tab, scrolled away): every animation stops */
  ha-card.anim-paused *,ha-card.anim-paused *::before,ha-card.anim-paused *::after{animation-play-state:paused!important}
  /* settings: fields that belong to a switch sit under it, indented */
  .srow.sdep{padding-left:14px;border-left:2px solid rgba(10,124,255,.25)}
  .srow[hidden]{display:none!important}
  .sgrp-h{display:flex;align-items:center;gap:8px}
  .sgrp-h .sinfo-btn{margin-left:2px}
  .psu-prof-caption.dis{opacity:.55}
  /* back to top */
  .to-top{position:fixed;right:16px;bottom:calc(18px + env(safe-area-inset-bottom,0px));z-index:7;width:46px;height:46px;border-radius:50%;border:0;
    display:flex;align-items:center;justify-content:center;color:#fff;cursor:pointer;background:linear-gradient(135deg,#0084ff 0%,#0050c8 100%);
    box-shadow:0 6px 18px rgba(0,80,200,.35);opacity:0;transform:translateY(16px);pointer-events:none;transition:opacity .2s,transform .2s}
  .to-top.show{opacity:1;transform:none;pointer-events:auto}
  /* the active page scrolls inside the card: the button sits on the card's bottom-right corner */
  .to-top.in{position:absolute;right:14px;bottom:14px}
  :host{display:block;position:relative}
  /* the last block of a page is never hidden under the bottom edge or the "to top" button */
  .page{box-sizing:border-box;scroll-padding-bottom:72px}
  @media (max-width: 820px){.page[data-page="profiles"].act{min-height:0}}
  @container (max-width: 760px){.page[data-page="profiles"].act{min-height:0}}
  .page.act::after{content:"";display:block;flex:none;height:calc(56px + env(safe-area-inset-bottom,0px))}
  /* narrow screens: every page scrolls inside the card like Settings, so the top navigation stays put */
  @media (max-width: 820px){
    .page{max-height:var(--page-max,calc(100dvh - 120px));overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}
  }
  @container (max-width: 760px){
    .page{max-height:var(--page-max,calc(100dvh - 120px));overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}
  }
  /* home header: Mains, temperatures and Auto have one width */
  .head-net-badges .srcb,.head-temp-row .temp-mini-cell{width:112px;min-width:0;box-sizing:border-box}
  @media (max-width: 600px){.head-net-badges .srcb,.head-temp-row .temp-mini-cell{width:100px}}
  .prot-card-title-row .sinfo-btn{margin-left:4px}
  `;


  // === Module: psu-3d.js ===
  // AI NOTICE: Read AGENTS.md before making any changes.
  // === Module: src/psu-3d.js ===
  const PSU_3D_IMAGE_BASE64 = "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";

  /* Screen of the illustration in image pixels (image is 1400x700) */
  const PSU_SCREEN = { x: 424, y: 102, w: 574, h: 356 };
  /* ON/OFF button of the illustration: centre and radius of the backlit ring */
  const PSU_BTN = { cx: 1165, cy: 386, r: 66 };

  function psuFmt(kind, n) {
    if (!Number.isFinite(n)) return kind === 'p' ? '--.-' : '--.--';
    if (kind === 'p') return n < 100 ? n.toFixed(2) : n < 1000 ? n.toFixed(1) : n.toFixed(0);
    return n.toFixed(2);
  }

  function psuEsc(x) {
    return String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  }

  /* V/I knob of the illustration: centre and radius of the knob face */
  const PSU_KNOB = { cx: 1170, cy: 214, r: 92 };
  /* The knob face is drawn in perspective: its centre sits right of the hit-area centre */
  const PSU_KNOB_LOCK_DX = 26;

  /* Padlock drawn over a control of the illustration while the module keys are locked */
  function psuLockSvg(visible, id = 'psu-btn-lock', c = PSU_BTN, k = 1, dx = 0) {
    const cx = c.cx + dx, cy = c.cy;
    const v = n => +(n * k).toFixed(1);
    return `<g id="${id}" class="psu-btn-lock" visibility="${visible ? 'visible' : 'hidden'}" pointer-events="none">
            <path d="M ${cx - v(16)} ${cy - v(4)} v -${v(12)} a ${v(16)} ${v(16)} 0 0 1 ${v(32)} 0 v ${v(12)}" fill="none" stroke="#f59e0b" stroke-width="${v(8)}" stroke-linecap="round" filter="url(#psu-glow-p)"/>
            <rect x="${cx - v(26)}" y="${cy - v(6)}" width="${v(52)}" height="${v(40)}" rx="${v(7)}" fill="#f59e0b" filter="url(#psu-glow-p)"/>
            <circle cx="${cx}" cy="${cy + v(10)}" r="${v(5)}" fill="#0b1220"/>
            <rect x="${cx - v(2.5)}" y="${cy + v(12)}" width="${v(5)}" height="${v(11)}" rx="${v(2)}" fill="#0b1220"/>
          </g>`;
  }

  /* Clickable areas over the ON/OFF button and the V/I knob: both lock or unlock the module keys */
  function psuKeyLockHits(title) {
    const tt = psuEsc(title || '');
    return [['psu-hit-btn', PSU_BTN], ['psu-hit-knob', PSU_KNOB]].map(([id, c]) =>
      `<circle id="${id}" class="psu-hit" data-action="toggle_key_lock" role="button" aria-label="${tt}" cx="${c.cx}" cy="${c.cy}" r="${c.r}" fill="#000" fill-opacity="0" pointer-events="all"><title>${tt}</title></circle>`
    ).join('\n        ');
  }

  /* Battery module attached to the left of the PSU front: its front face continues the PSU front plane
     (top at the PSU front edge, feet on the same floor line) and its left side recedes towards the same
     vanishing point as the PSU side wall, so the pair reads as one device. It lives inside the SVG; when it is
     shown the viewBox grows to the left and the picture is aligned to the left edge of its cell. */
  const PSU_BAT = { x: 40, y: 40, w: 312, h: 558 };
  const PSU_BAT_SEGS = 10;
  /* floor line of the PSU feet and vanishing point of the PSU side wall (image pixels) */
  const PSU_BAT_FLOOR = 644;
  const PSU_BAT_VP = { x: -734, y: 448 };
  /* depth of the battery as a share of the distance to the vanishing point */
  const PSU_BAT_DEPTH = 0.085;
  /* glass screen inside the pack and the segment column inside the screen */
  const PSU_BAT_WIN = { x: PSU_BAT.x + 28, y: PSU_BAT.y + 104, w: PSU_BAT.w - 56, h: PSU_BAT.h - 136 };
  const PSU_BAT_COL = { x: PSU_BAT_WIN.x + 30, y: PSU_BAT_WIN.y + 128, w: PSU_BAT_WIN.w - 60, h: PSU_BAT_WIN.h - 192 };
  /* capacity line under the segment column, as wide as the column */
  const PSU_BAT_AH_FONT = 30;
  /* viewBox of the picture with and without the battery */
  const PSU_VIEW = '0 0 1400 700';
  const PSU_VIEW_BAT = '-30 0 1430 700';

  function psuBatBack(x, y) {
    const f = PSU_BAT_DEPTH;
    return { x: x + (PSU_BAT_VP.x - x) * f, y: y + (PSU_BAT_VP.y - y) * f };
  }

  /* LiFePO4 module in the style of the PSU case: gunmetal front with chamfered frame, front terminals
     (minus black on the left, plus red on the right), a smart glass screen with a glowing segment column */
  function psuBatterySvg(data = {}) {
    const B = PSU_BAT, W = PSU_BAT_WIN, C = PSU_BAT_COL, cx = B.x + B.w / 2;
    const x0 = B.x, y0 = B.y, x1 = B.x + B.w, y1 = B.y + B.h, fl = PSU_BAT_FLOOR;
    const font = "-apple-system,'Segoe UI',Roboto,sans-serif";
    const txt = (id, y, size, weight, fill = '#ffffff') =>
      `<text id="${id}" x="${cx}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="${weight}" fill="${fill}" font-family="${font}" style="font-variant-numeric:tabular-nums"></text>`;
    const gap = 5, segH = (C.h - gap * (PSU_BAT_SEGS - 1)) / PSU_BAT_SEGS;
    /* segment 0 is the bottom one */
    const segs = Array.from({ length: PSU_BAT_SEGS }, (_, n) =>
      `<rect class="psu-bat-seg" data-seg="${n}" x="${C.x}" y="${(C.y + C.h - segH - n * (segH + gap)).toFixed(1)}" width="${C.w}" height="${segH.toFixed(1)}" rx="5"/>`).join('');
    const pt = p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    const bt = psuBatBack(x0, y0 + 14), bb = psuBatBack(x0, y1 - 6);
    /* front terminal like the PSU output jacks: knurled collar, coloured cap and a contact hole */
    const jack = (jx, jy, cap, capHi, ring) => `
              <circle cx="${jx}" cy="${jy + 3}" r="31" fill="#05080e" opacity="0.6"/>
              <circle cx="${jx}" cy="${jy}" r="29" fill="url(#psu-bat-nut)" stroke="#05080e" stroke-width="2"/>
              <circle cx="${jx}" cy="${jy}" r="22" fill="${cap}" stroke="${ring}" stroke-width="2"/>
              <path d="M ${jx - 15} ${jy - 9} a 18 18 0 0 1 22 -8" fill="none" stroke="${capHi}" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
              <circle cx="${jx}" cy="${jy}" r="9" fill="#0b0f15" stroke="#9ca3af" stroke-width="2.5"/>
              <circle cx="${jx}" cy="${jy}" r="3.5" fill="#d1a14a"/>`;
    const foot = (fx, w) => `<path d="M ${fx} ${y1 - 2} H ${fx + w} V ${fl - 12} q 0 12 -12 12 H ${fx + 12} q -12 0 -12 -12 Z" fill="url(#psu-bat-foot)" stroke="#05080e" stroke-width="2"/>`;
    return `
          <g id="psu-bat" class="psu-bat lvl-na" visibility="${data.show ? 'visible' : 'hidden'}" data-action="nav" data-go="battery" role="button" cursor="pointer">
            <defs>
              <linearGradient id="psu-bat-body" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#4a5368"/><stop offset="12%" stop-color="#3a4256"/>
                <stop offset="70%" stop-color="#2b3242"/><stop offset="100%" stop-color="#1f2531"/>
              </linearGradient>
              <linearGradient id="psu-bat-bevel" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="#8e97ae"/><stop offset="30%" stop-color="#5f687e"/><stop offset="100%" stop-color="#3b4356"/>
              </linearGradient>
              <linearGradient id="psu-bat-side" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="#3f4d6e"/><stop offset="100%" stop-color="#5a6a90"/>
              </linearGradient>
              <linearGradient id="psu-bat-foot" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#1a1d22"/><stop offset="100%" stop-color="#050607"/>
              </linearGradient>
              <linearGradient id="psu-bat-nut" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#d1d5db"/><stop offset="50%" stop-color="#6b7280"/><stop offset="100%" stop-color="#374151"/>
              </linearGradient>
              <linearGradient id="psu-bat-glass" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#103a7e"/><stop offset="55%" stop-color="#08214f"/><stop offset="100%" stop-color="#04112c"/>
              </linearGradient>
              <linearGradient id="psu-bat-sheen" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#ffffff" stop-opacity="0.16"/><stop offset="42%" stop-color="#ffffff" stop-opacity="0.04"/><stop offset="43%" stop-color="#ffffff" stop-opacity="0"/>
              </linearGradient>
              <radialGradient id="psu-bat-floor" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0%" stop-color="#020617" stop-opacity="0.5"/><stop offset="100%" stop-color="#020617" stop-opacity="0"/>
              </radialGradient>
              <filter id="psu-bat-glow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
              </filter>
            </defs>
            <!-- contact shadow on the floor -->
            <ellipse cx="${cx - 14}" cy="${fl + 2}" rx="${B.w * 0.62}" ry="14" fill="url(#psu-bat-floor)"/>
            <!-- left side wall receding to the PSU vanishing point, with its rear foot -->
            <path d="M ${(bb.x + 2).toFixed(1)} ${(bb.y - 4).toFixed(1)} h 40 v ${(fl - 30 - bb.y).toFixed(1)} q 0 10 -10 10 h -20 q -10 0 -10 -10 Z" fill="url(#psu-bat-foot)" stroke="#05080e" stroke-width="1.5"/>
            <polygon points="${pt({ x: x0, y: y0 + 14 })} ${pt(bt)} ${pt(bb)} ${pt({ x: x0, y: y1 - 6 })}" fill="url(#psu-bat-side)" stroke="#0b1020" stroke-width="2" stroke-linejoin="round"/>
            ${[0.3, 0.42, 0.54, 0.66].map(k => { const fy = y0 + 14 + (y1 - y0 - 20) * k, by = bt.y + (bb.y - bt.y) * k; return `<path d="M ${(x0 - 9).toFixed(1)} ${(fy - 2).toFixed(1)} L ${(bt.x + 9).toFixed(1)} ${(by + 1).toFixed(1)}" stroke="#25304a" stroke-width="7" stroke-linecap="round"/>`; }).join('')}
            ${foot(x0 + 26, 96)}${foot(x1 - 122, 96)}
            <!-- front: chamfered gunmetal frame like the PSU front -->
            <path d="M ${x0 + 22} ${y0} H ${x1} V ${y1} H ${x0 + 22} L ${x0} ${y1 - 22} V ${y0 + 22} Z" fill="url(#psu-bat-bevel)" stroke="#0b1020" stroke-width="2.5" stroke-linejoin="round"/>
            <path d="M ${x0 + 30} ${y0 + 12} H ${x1 - 4} V ${y1 - 12} H ${x0 + 30} L ${x0 + 14} ${y1 - 28} V ${y0 + 28} Z" fill="url(#psu-bat-body)"/>
            <path d="M ${x0 + 24} ${y0 + 3} H ${x1 - 2}" stroke="#d6dcea" stroke-opacity="0.7" stroke-width="2"/>
            <!-- seam where the module meets the PSU -->
            <path d="M ${x1 - 1} ${y0 + 2} V ${y1}" stroke="#0b1020" stroke-width="4"/>
            <!-- terminals: minus black on the left, plus red on the right -->
            ${jack(x0 + 92, y0 + 56, '#16181d', '#6b7280', '#05080e')}
            ${jack(x1 - 76, y0 + 56, '#c81e1e', '#fca5a5', '#7f1d1d')}
            <text x="${x0 + 44}" y="${y0 + 68}" text-anchor="middle" font-size="34" font-weight="700" fill="#e2e8f0" font-family="${font}">−</text>
            <text x="${x1 - 124}" y="${y0 + 68}" text-anchor="middle" font-size="34" font-weight="700" fill="#e2e8f0" font-family="${font}">+</text>
            <!-- smart glass screen -->
            <rect x="${W.x - 7}" y="${W.y - 7}" width="${W.w + 14}" height="${W.h + 14}" rx="18" fill="#05080e" stroke="#4b5568" stroke-width="2"/>
            <rect class="psu-bat-rim" x="${W.x - 2}" y="${W.y - 2}" width="${W.w + 4}" height="${W.h + 4}" rx="14" fill="none" stroke="#3b9bff" stroke-width="3" filter="url(#psu-bat-glow)"/>
            <rect x="${W.x}" y="${W.y}" width="${W.w}" height="${W.h}" rx="12" fill="url(#psu-bat-glass)"/>
            <path class="psu-bat-bolt" d="M ${cx + 6} ${W.y + 10} l -15 21 h 10 l -5 17 l 17 -24 h -10 z" fill="#facc15" stroke="#713f12" stroke-width="2" stroke-linejoin="round"/>
            <path class="psu-bat-down" d="M ${cx} ${W.y + 12} v 26 M ${cx - 11} ${W.y + 28} l 11 11 l 11 -11" fill="none" stroke="#fbbf24" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
            ${txt('psu-bat-soc', W.y + 106, 76, 900)}
            <g class="psu-bat-segs" filter="url(#psu-bat-glow)">${segs}</g>
            ${txt('psu-bat-ah', C.y + C.h + 44, PSU_BAT_AH_FONT, 800, '#bfdbfe')}
            <rect x="${W.x}" y="${W.y}" width="${W.w}" height="${W.h}" rx="12" fill="url(#psu-bat-sheen)" pointer-events="none"/>
          </g>`;
  }

  function psuBatFmt(n, d) { return Number.isFinite(n) ? n.toFixed(d) : '—'; }

  /* Battery overlay update: b = { show, soc, ah, ahTotal, v, i, charging, discharging, units } */
  function updatePsuBattery(get, b) {
    const g = get('psu-bat');
    if (!g) return;
    const show = !!(b && b.show);
    const vis = show ? 'visible' : 'hidden';
    if (g.getAttribute('visibility') !== vis) g.setAttribute('visibility', vis);
    const svg = g.ownerSVGElement;
    if (svg && svg.getAttribute) {
      const vb = show ? PSU_VIEW_BAT : PSU_VIEW, par = show ? 'xMinYMid meet' : 'xMidYMid meet';
      if (svg.getAttribute('viewBox') !== vb) svg.setAttribute('viewBox', vb);
      if (svg.getAttribute('preserveAspectRatio') !== par) svg.setAttribute('preserveAspectRatio', par);
      if (svg.classList) svg.classList.toggle('with-bat', show);
    }
    if (!show) return;
    const U = b.units || {};
    const soc = Number.isFinite(b.soc) ? clamp(b.soc, 0, 100) : NaN;
    const lvl = !Number.isFinite(soc) ? 'na' : soc <= 20 ? 'low' : soc <= 50 ? 'mid' : 'ok';
    const discharging = !b.charging && (b.discharging || (Number.isFinite(b.i) && b.i < -BAT_IDLE_A));
    const mode = b.charging ? ' charging' : discharging ? ' discharging' : Number.isFinite(soc) ? ' idle' : '';
    const set = (el, k, v) => { if (el && el.getAttribute(k) !== v) el.setAttribute(k, v); };
    set(g, 'class', `psu-bat lvl-${lvl}${mode}`);
    if (typeof g.querySelectorAll === 'function') batSegStates(g.querySelectorAll('.psu-bat-seg'), 'psu-bat-seg', PSU_BAT_SEGS, soc, !!b.charging, discharging);
    const text = (id, s) => { const el = get(id); if (el && el.textContent !== s) el.textContent = s; };
    text('psu-bat-soc', Number.isFinite(soc) ? `${Math.round(soc)}%` : '--%');
    const ah = psuBatFmt(b.ah, Number.isFinite(b.ah) && b.ah >= 100 ? 0 : 1);
    text('psu-bat-ah', Number.isFinite(b.ahTotal) ? `${ah} / ${psuBatFmt(b.ahTotal, b.ahTotal >= 100 ? 0 : 1)} ${U.ah || 'Ah'}` : `${ah} ${U.ah || 'Ah'}`);
    psuBatFitWidth(get('psu-bat-ah'), PSU_BAT_COL.w);
  }

  /* scales the font of a line so its width matches the segment column */
  function psuBatFitWidth(el, width) {
    if (!el || typeof el.getComputedTextLength !== 'function') return;
    const key = `${el.textContent}|${width}`;
    if (el.__fit === key) return;
    el.setAttribute('font-size', PSU_BAT_AH_FONT);
    let len = 0;
    try { len = el.getComputedTextLength(); } catch (_) { len = 0; }
    if (!(len > 0)) return;          /* not laid out yet (hidden): try again on the next update */
    el.setAttribute('font-size', clamp(PSU_BAT_AH_FONT * width / len, 14, 54).toFixed(1));
    el.__fit = key;
  }

  function renderPsu3D(data = {}) {
    const S = PSU_SCREEN;
    const padY = 16;
    const availH = S.h - padY * 2;
    const rowH = availH / 3;
    const isOnline = data.espOnline !== false;
    /* units on the LCD follow the card language (В / А / Вт in Ukrainian) */
    const U = Object.assign({ v: 'В', i: 'А', p: 'Вт' }, data.units || {});

    const rows = [
      { k: 'v', unit: 'V', mode: 'cv', color: '#60a5fa', glow: '#38bdf8', unitCol: '#38bdf8' },
      { k: 'i', unit: 'A', mode: 'cc', color: '#4ade80', glow: '#22c55e', unitCol: '#4ade80' },
      { k: 'p', unit: 'W', mode: '', color: '#fbbf24', glow: '#f59e0b', unitCol: '#fbbf24' }
    ].map((item, n) => {
      const rowY = S.y + padY + rowH * n;
      const textY = (rowY + rowH * 0.76).toFixed(1);
      const val = psuFmt(item.k, isOnline ? data[item.k] : NaN);
      const profSlot = isOnline && (data.profileSlot || (data.profile ? (data.profile.slot || 'M0') : '')) || '';
      return `
        <g class="psu-row-${item.k}">
          ${item.mode ? `<!-- Stabilization indicator: letters only without contour or background -->
          <g id="psu-mode-${item.mode}" class="psu-mode-badge" visibility="${isOnline && data.on && data.mode === item.mode ? 'visible' : 'hidden'}">
            <text x="${S.x + 36}" y="${(rowY + rowH * 0.68).toFixed(1)}" text-anchor="start" font-size="44" font-weight="900" fill="${item.color}"
              filter="url(#psu-glow-${item.k})" letter-spacing="2"
              font-family="'Roboto Mono','DejaVu Sans Mono',ui-monospace,monospace">${item.mode.toUpperCase()}</text>
          </g>` : `<!-- Active profile slot indicator on bottom-left of screen (e.g. M0) -->
          <g id="psu-profile-slot" class="psu-mode-badge" visibility="${profSlot ? 'visible' : 'hidden'}">
            <text id="psu-prof-text" x="${S.x + 36}" y="${(rowY + rowH * 0.68).toFixed(1)}" text-anchor="start" font-size="44" font-weight="900" fill="${item.color}"
              filter="url(#psu-glow-${item.k})" letter-spacing="2"
              font-family="'Roboto Mono','DejaVu Sans Mono',ui-monospace,monospace">${profSlot}</text>
          </g>`}

          <!-- Digital 7-seg faint background ghost -->
          <text x="${S.x + S.w - 110}" y="${textY}" text-anchor="end" font-size="108" font-weight="900" fill="${item.color}" fill-opacity="0.04"
            font-family="'Roboto Mono','DejaVu Sans Mono',monospace" letter-spacing="-3">88.88</text>

          <!-- Live value with drop-shadow glow -->
          <text id="psu-${item.k}" x="${S.x + S.w - 110}" y="${textY}" text-anchor="end" font-size="108" font-weight="800" fill="${item.color}"
            filter="url(#psu-glow-${item.k})"
            font-family="'Roboto Mono','DejaVu Sans Mono',ui-monospace,monospace" letter-spacing="-3" style="font-variant-numeric:tabular-nums">${val}</text>

          <!-- Unit -->
          <text class="psu-unit" x="${S.x + S.w - 92}" y="${textY}" font-size="${String(U[item.k]).length > 1 ? 52 : 64}" font-weight="800" fill="${item.unitCol}" fill-opacity="0.92"
            font-family="-apple-system,'Segoe UI',Roboto,sans-serif">${psuEsc(U[item.k])}</text>
        </g>`;
    }).join('');

    const sep = [1, 2].map(n => {
      const y = (S.y + padY + rowH * n).toFixed(1);
      return `<line x1="${S.x + 20}" x2="${S.x + S.w - 20}" y1="${y}" y2="${y}" stroke="url(#psu-sep-grad)" stroke-width="1.8"/>`;
    }).join('');

    return `
      <div class="psu-wrapper">
        <svg class="psu-svg-element psusvg${data.battery && data.battery.show ? ' with-bat' : ''}" viewBox="${data.battery && data.battery.show ? PSU_VIEW_BAT : PSU_VIEW}" preserveAspectRatio="${data.battery && data.battery.show ? 'xMinYMid' : 'xMidYMid'} meet" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="XY6020L">
          <defs>
            <linearGradient id="psu-lcd-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#081426"/>
              <stop offset="50%" stop-color="#030a17"/>
              <stop offset="100%" stop-color="#01050d"/>
            </linearGradient>
            <linearGradient id="psu-glass-glare" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#ffffff" stop-opacity="0.14"/>
              <stop offset="36%" stop-color="#ffffff" stop-opacity="0.03"/>
              <stop offset="37%" stop-color="#ffffff" stop-opacity="0"/>
              <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
            </linearGradient>
            <linearGradient id="psu-sep-grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#1e3a66" stop-opacity="0.1"/>
              <stop offset="20%" stop-color="#2563eb" stop-opacity="0.6"/>
              <stop offset="50%" stop-color="#38bdf8" stop-opacity="0.8"/>
              <stop offset="80%" stop-color="#2563eb" stop-opacity="0.6"/>
              <stop offset="100%" stop-color="#1e3a66" stop-opacity="0.1"/>
            </linearGradient>
            <filter id="psu-glow-v" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="0" stdDeviation="3.5" flood-color="#38bdf8" flood-opacity="0.45"/>
            </filter>
            <filter id="psu-glow-i" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="0" stdDeviation="3.5" flood-color="#22c55e" flood-opacity="0.45"/>
            </filter>
            <filter id="psu-glow-p" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="0" stdDeviation="3.5" flood-color="#f59e0b" flood-opacity="0.45"/>
            </filter>
            <filter id="psu-btn-unlit" filterUnits="userSpaceOnUse" x="${PSU_BTN.cx - PSU_BTN.r - 4}" y="${PSU_BTN.cy - PSU_BTN.r - 4}" width="${PSU_BTN.r * 2 + 8}" height="${PSU_BTN.r * 2 + 8}" color-interpolation-filters="sRGB">
              <feColorMatrix type="saturate" values="0"/>
              <feComponentTransfer>
                <feFuncR type="table" tableValues="0 0.27 0.34 0.4"/>
                <feFuncG type="table" tableValues="0 0.27 0.34 0.4"/>
                <feFuncB type="table" tableValues="0 0.29 0.37 0.44"/>
              </feComponentTransfer>
            </filter>
            <radialGradient id="psu-btn-fade">
              <stop offset="0.8" stop-color="#fff"/>
              <stop offset="1" stop-color="#fff" stop-opacity="0"/>
            </radialGradient>
            <mask id="psu-btn-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1400" height="700">
              <circle cx="${PSU_BTN.cx}" cy="${PSU_BTN.cy}" r="${PSU_BTN.r}" fill="url(#psu-btn-fade)"/>
            </mask>
          </defs>
          <image id="psu-img" href="data:image/webp;base64,${PSU_3D_IMAGE_BASE64}" width="1400" height="700" />
          <!-- Output off: the ON/OFF button of the illustration loses its backlight -->
          <g class="psu-btn-off" mask="url(#psu-btn-mask)"${data.on === true ? ' style="display:none"' : ''}>
            <use href="#psu-img" filter="url(#psu-btn-unlit)"/>
          </g>
          ${psuBatterySvg({ show: !!(data.battery && data.battery.show) })}
          ${psuLockSvg(data.keyLocked === true)}
          ${psuLockSvg(data.keyLocked === true, 'psu-knob-lock', PSU_KNOB, 1.5, PSU_KNOB_LOCK_DX)}
          <g class="lcd-live-layer${isOnline ? '' : ' offline'}">
            <!-- Screen Outer Bezel & Inset Shadow -->
            <rect x="${S.x}" y="${S.y}" width="${S.w}" height="${S.h}" rx="12" fill="#020610" stroke="#172b48" stroke-width="2.5"/>
            <rect x="${S.x + 2}" y="${S.y + 2}" width="${S.w - 4}" height="${S.h - 4}" rx="10" fill="url(#psu-lcd-bg)"/>
            ${sep}
            ${rows}
            <!-- Authentic Screen Glass Glare Reflection -->
            <polygon points="${S.x},${S.y} ${S.x + S.w},${S.y} ${S.x + S.w},${S.y + S.h * 0.42} ${S.x},${S.y + S.h * 0.68}" fill="url(#psu-glass-glare)" pointer-events="none"/>
          </g>
          ${psuKeyLockHits(data.lockTitle)}
        </svg>
      </div>
    `;
  }

  /* Always shows measured values (Vout/Iout/Pout sensors); placeholders when unavailable */
  function updatePsu3D(root, s) {
    if (!root || !s) return;
    const isOnline = s.espOnline !== false;
    for (const k of ['v', 'i', 'p']) {
      const el = root.getElementById ? root.getElementById(`psu-${k}`) : root.querySelector(`#psu-${k}`);
      const txt = psuFmt(k, isOnline ? s[k] : NaN);
      if (el && el.textContent !== txt) el.textContent = txt;
    }
    const get = id => (root.getElementById ? root.getElementById(id) : root.querySelector(`#${id}`));
    for (const m of ['cv', 'cc']) {
      const el = get(`psu-mode-${m}`);
      const vis = isOnline && s.on && s.mode === m ? 'visible' : 'hidden';
      if (el && el.getAttribute('visibility') !== vis) el.setAttribute('visibility', vis);
    }
    const profSlot = isOnline && (s.profileSlot || (s.profile ? (s.profile.slot || 'M0') : '')) || '';
    const profEl = get('psu-prof-text');
    if (profEl && profEl.textContent !== profSlot) profEl.textContent = profSlot;
    const profBadge = get('psu-profile-slot');
    if (profBadge) {
      const vis = profSlot ? 'visible' : 'hidden';
      if (profBadge.getAttribute('visibility') !== vis) profBadge.setAttribute('visibility', vis);
    }
    for (const id of ['psu-btn-lock', 'psu-knob-lock']) {
      const lock = get(id);
      if (!lock) continue;
      const vis = s.keyLocked === true ? 'visible' : 'hidden';
      if (lock.getAttribute('visibility') !== vis) lock.setAttribute('visibility', vis);
    }
    if (typeof s.lockTitle === 'string') {
      for (const id of ['psu-hit-btn', 'psu-hit-knob']) {
        const hit = get(id);
        if (!hit) continue;
        if (hit.getAttribute('aria-label') !== s.lockTitle) hit.setAttribute('aria-label', s.lockTitle);
        const tEl = hit.querySelector ? hit.querySelector('title') : null;
        if (tEl && tEl.textContent !== s.lockTitle) tEl.textContent = s.lockTitle;
      }
    }
    updatePsuBattery(get, s.battery);
    const btn = root.querySelector ? root.querySelector('.psu-btn-off') : null;
    const disp = isOnline && s.on ? 'none' : '';
    if (btn && btn.__disp !== disp) { btn.__disp = disp; btn.style.display = disp; }
    const layer = root.querySelector ? root.querySelector('.lcd-live-layer') : null;
    if (layer) {
      layer.classList.toggle('offline', !isOnline);
    }
  }

  if (typeof window !== 'undefined') {
    window.renderPsu3D = renderPsu3D;
    window.updatePsu3D = updatePsu3D;
  }


  // === Module: telemetry.js ===
  // AI NOTICE: Read AGENTS.md before making any changes.
  // === Module: src/telemetry.js ===
  function gaugeSvg(id, c1, c2) {
    /* 220° arc, open at the bottom; dash length is a fraction of ARC_LEN */
    const d = 'M49.79 152.83 A96 96 0 1 1 230.21 152.83';
    return `
  <svg viewBox="32 10 216 158" class="gsvg" aria-hidden="true">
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


  // === Module: battery-art.js ===
  // AI NOTICE: Read AGENTS.md before making any changes.
  /* ------------------------------------------------------------------ */
  /*  Battery tab artwork: illustrated pack with a live SVG screen       */
  /* ------------------------------------------------------------------ */
  /* The picture has an empty glass screen; live values are drawn over it in SVG.
     The screen is laid out flat (BAT_ART_FLAT) and every group is mapped onto the screen of the picture:
     its vertical edges are vertical, the top and bottom edges converge slightly (perspective), so each group
     gets the local affine transform of that mapping at its own centre and nothing drifts off the glass. */
  const BAT_ART_IMAGE_BASE64 = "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";
  const BAT_ART_VIEW = { w: 1485, h: 1122 };
  const BAT_ART_FLAT = { w: 900, h: 540 };
  /* screen of the picture in viewBox units: left/right x, top/bottom y at the left and at the right edge */
  const BAT_ART_SCREEN = { xl: 396, xr: 1294, tl: 411, tr: 326, bl: 954, br: 862 };
  const BAT_ART_SEGS = 10;

  function batArtMap(fx, fy) {
    const S = BAT_ART_SCREEN, F = BAT_ART_FLAT, u = fx / F.w, v = fy / F.h;
    const top = S.tl + (S.tr - S.tl) * u, h = (S.bl - S.tl) + ((S.br - S.tr) - (S.bl - S.tl)) * u;
    return { x: S.xl + (S.xr - S.xl) * u, y: top + v * h };
  }

  /* local affine transform of the flat-to-screen mapping around (cx, cy);
     alongBottom: horizontal lines run exactly parallel to the bottom edge of the screen (level bar) */
  function batArtAt(cx, cy, alongBottom) {
    const S = BAT_ART_SCREEN, F = BAT_ART_FLAT, v = cy / F.h, u = cx / F.w;
    const a = (S.xr - S.xl) / F.w;
    const b = alongBottom ? (S.br - S.bl) / F.w : ((S.tr - S.tl) + v * ((S.br - S.tr) - (S.bl - S.tl))) / F.w;
    const d = ((S.bl - S.tl) + ((S.br - S.tr) - (S.bl - S.tl)) * u) / F.h;
    const p = batArtMap(cx, cy);
    const e = p.x - a * cx, f = p.y - b * cx - d * cy;
    return `matrix(${a.toFixed(4)} ${b.toFixed(4)} 0 ${d.toFixed(4)} ${e.toFixed(1)} ${f.toFixed(1)})`;
  }

  function batteryArtSvg() {
    const V = BAT_ART_VIEW;
    const font = "-apple-system,'Segoe UI',Roboto,sans-serif";
    const bar = { x: 46, y: 392, w: 520, h: 84 };
    const segGap = 8, segW = (bar.w - 28 - (BAT_ART_SEGS - 1) * segGap) / BAT_ART_SEGS;
    const segs = Array.from({ length: BAT_ART_SEGS }, (_, n) =>
      `<rect class="ba-seg" data-seg="${n}" x="${(bar.x + 14 + n * (segW + segGap)).toFixed(1)}" y="${bar.y + 14}" width="${segW.toFixed(1)}" height="${bar.h - 28}" rx="10"/>`).join('');
    const row = (k, y, icon) => `
          <g class="ba-row ba-row-${k}" transform="${batArtAt(760, y)}">
            ${icon}
            <text class="ba-val" data-ba="${k}" x="${642 + 62}" y="${y + 6}" font-size="54" font-weight="800" font-family="${font}"><tspan class="n">—</tspan><tspan class="u" font-size="32" font-weight="700" dx="10"></tspan></text>
            <text class="ba-lbl" data-ba-l="${k}" x="${642 + 64}" y="${y + 46}" font-size="26" font-weight="600" font-family="${font}"></text>
          </g>`;
    const ix = 642 + 20;
    return `
      <svg class="ba-svg" viewBox="0 0 ${V.w} ${V.h}" preserveAspectRatio="xMidYMid meet" role="img" aria-hidden="true">
        <defs>
          <filter id="ba-glow" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          <clipPath id="ba-cell-clip"><rect id="ba-cell-fill" x="58" y="116" width="72" height="0" rx="10"/></clipPath>
        </defs>
        <image href="data:image/webp;base64,${BAT_ART_IMAGE_BASE64}" width="${V.w}" height="${V.h}"/>
        <g class="ba-screen lvl-na" id="ba-screen">
          <!-- mini battery -->
          <g class="ba-cell" transform="${batArtAt(94, 150)}"><g transform="translate(0 -62)">
            <rect x="76" y="84" width="36" height="16" rx="5" class="ba-cell-cap"/>
            <rect x="44" y="98" width="100" height="224" rx="22" class="ba-cell-body"/>
            <g clip-path="url(#ba-cell-clip)"><rect x="58" y="112" width="72" height="196" class="ba-fill" filter="url(#ba-glow)"/></g>
            <path class="ba-bolt" d="M104 140 l-34 62 h26 l-11 56 l40 -74 h-26 z"/>
          </g></g>
          <!-- nominal voltage and capacity, state of charge -->
          <text class="ba-spec" data-ba="spec" transform="${batArtAt(364, 100)}" x="364" y="112" text-anchor="middle" font-size="44" font-weight="800" font-family="${font}"></text>
          <text class="ba-soc" data-ba="soc" transform="${batArtAt(364, 210)}" x="364" y="264" text-anchor="middle" font-size="150" font-weight="900" font-family="${font}" letter-spacing="-4">—</text>
          <!-- charging / discharging: as wide as the level bar and parallel to it -->
          <text class="ba-soc-l" data-ba="state" transform="${batArtAt(bar.x + bar.w / 2, 330, true)}" x="${bar.x + bar.w / 2}" y="354" text-anchor="middle" font-size="60" font-weight="800" font-family="${font}" data-w="${bar.w}"></text>
          <!-- segmented level bar -->
          <g transform="${batArtAt(bar.x + bar.w / 2, bar.y + bar.h / 2, true)}">
            <rect x="${bar.x}" y="${bar.y}" width="${bar.w}" height="${bar.h}" rx="26" class="ba-bar"/>
            <g class="ba-segs" filter="url(#ba-glow)">${segs}</g>
          </g>
          <line transform="${batArtAt(608, 272)}" x1="608" y1="72" x2="608" y2="472" class="ba-div"/>
          ${row('v', 132, `<path class="ba-ico" transform="translate(${ix} 132)" d="M8 -42 l-28 48 h20 l-8 40 l32 -52 h-20 z"/>`)}
          ${row('i', 272, `<g transform="translate(${ix} 272)"><circle class="ba-ico-o" cx="0" cy="-10" r="26"/><text class="ba-ico-t" x="0" y="2" text-anchor="middle" font-size="32" font-weight="900" font-family="${font}">A</text></g>`)}
          ${row('t', 412, `<g transform="translate(${ix} 412)"><path class="ba-ico-o" d="M-9 -44 a9 9 0 0 1 18 0 v42 a18 18 0 1 1 -18 0 z"/><circle class="ba-ico" cx="0" cy="14" r="9"/></g>`)}
        </g>
      </svg>`;
  }

  /* b: batteryState() result plus { configured }; L: labels */
  function updateBatteryArt(root, b, L) {
    const scr = root && root.querySelector('#ba-screen');
    if (!scr) return;
    const ok = !!(b && b.available);
    const soc = ok && Number.isFinite(b.soc) ? clamp(b.soc, 0, 100) : NaN;
    const lvl = !Number.isFinite(soc) ? 'na' : soc <= 20 ? 'low' : soc <= 50 ? 'mid' : 'ok';
    const mode = !ok ? '' : b.charging ? ' charging' : b.discharging ? ' discharging' : ' idle';
    const cls = `ba-screen lvl-${lvl}${mode}${ok ? '' : ' off'}`;
    if (scr.getAttribute('class') !== cls) scr.setAttribute('class', cls);
    const txt = (sel, s) => { const el = scr.querySelector(sel); if (el && el.textContent !== s) el.textContent = s; };
    const nu = (k, n, d, u) => {
      const el = scr.querySelector(`[data-ba="${k}"]`); if (!el) return;
      const has = ok && Number.isFinite(n), a = el.querySelector('.n'), c = el.querySelector('.u');
      const sn = has ? n.toFixed(d) : '—', su = has ? u : '';
      if (a && a.textContent !== sn) a.textContent = sn;
      if (c && c.textContent !== su) c.textContent = su;
    };
    txt('[data-ba="soc"]', Number.isFinite(soc) ? `${Math.round(soc)}%` : '—%');
    batArtFitState(scr.querySelector('[data-ba="state"]'), !ok ? L.na : b.charging ? L.charging : b.discharging ? L.discharging : (L.idle || L.soc));
    txt('[data-ba="spec"]', (b && b.spec) || '');
    nu('v', b && b.v, 1, L.v);
    nu('i', b && Number.isFinite(b.i) ? Math.abs(b.i) : NaN, 1, L.a);
    nu('t', b && b.temp, 0, '°C');
    txt('[data-ba-l="v"]', L.lv); txt('[data-ba-l="i"]', L.li); txt('[data-ba-l="t"]', L.lt);
    batSegStates(scr.querySelectorAll('.ba-seg'), 'ba-seg', BAT_ART_SEGS, soc, ok && b.charging, ok && b.discharging);
    const fr = root.querySelector('#ba-cell-fill'), h = Number.isFinite(soc) ? 196 * soc / 100 : 0;
    if (fr) { fr.setAttribute('y', (308 - h).toFixed(1)); fr.setAttribute('height', h.toFixed(1)); }
  }

  /* State label stretched to the width of the level bar (data-w): the font size is picked from the length of the text,
     textLength makes the width exact; short words are spread by letter spacing instead of wide glyphs. */
  function batArtFitState(el, s) {
    if (!el) return;
    if (el.textContent !== s) el.textContent = s;
    const w = +el.getAttribute('data-w') || 520, len = Math.max(1, [...s].length);
    const fs = Math.max(34, Math.min(72, w / (len * 0.62)));
    const fit = len * 0.62 * fs >= w * 0.8;
    const attrs = { 'font-size': fs.toFixed(1), textLength: s ? String(w) : '', lengthAdjust: fit ? 'spacingAndGlyphs' : 'spacing' };
    for (const k in attrs) {
      if (!attrs[k]) { el.removeAttribute(k); continue; }
      if (el.getAttribute(k) !== attrs[k]) el.setAttribute(k, attrs[k]);
    }
  }

  /* Segment classes and animation of a level bar (n = 0 is the lowest segment). Lit segments follow the charge.
     Charging: starting at the segment being filled, the empty segments light up one after another from the bottom
     up, the full column holds for a moment, then the run starts again (keyframes batFill-m-k, see styles).
     Discharging: a dimming wave runs down through the lit segments, starting with the top one, which fades the most. */
  const BAT_FILL_STEP = 0.4;
  const BAT_DIP_STEP = 0.22;
  function batSegStates(list, base, count, soc, charging, discharging) {
    const has = Number.isFinite(soc);
    const lit = has ? Math.min(count, Math.ceil(soc / (100 / count) - 0.001)) : 0;
    const cur = has ? Math.min(count - 1, Math.floor(soc / (100 / count))) : -1;
    const top = lit - 1, m = count - cur;
    (list || []).forEach((el, i) => {
      const n = el.dataset && el.dataset.seg !== undefined ? +el.dataset.seg : (+el.getAttribute('data-seg') || i);
      let c = base + (n < lit ? ' on' : '');
      let anim = '';
      if (charging && has && n >= cur) {
        c += n === cur ? ' chg' : ' wave';
        anim = `batFill-${m}-${n - cur} ${((m + 2) * BAT_FILL_STEP).toFixed(2)}s linear infinite`;
      } else if (discharging && has && n <= top) {
        if (n === top) c += ' drain';
        anim = `${n === top ? 'batDipTop' : 'batDip'} ${(lit * BAT_DIP_STEP + 1.4).toFixed(2)}s ease-in-out ${((top - n) * BAT_DIP_STEP).toFixed(2)}s infinite`;
      }
      if (el.getAttribute('class') !== c) el.setAttribute('class', c);
      if (el.style && el.style.animation !== anim) el.style.animation = anim;
    });
  }


  // === Module: battery.js ===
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
  const BAT_KEYS = ['soc', 'voltage', 'current', 'power', 'charging', 'stored_ah', 'design_ah', 'temperature', 'cycles', 'energy', 'runtime', 'delta', 'problem'];
  /* BMS_BLE-HA sensor key (translation_key / last segment of unique_id) -> card key */
  const BMS_TKEY = {
    battery_level: 'soc', voltage: 'voltage', current: 'current', power: 'power', battery_charging: 'charging',
    cycle_charge: 'stored_ah', design_capacity: 'design_ah', temperature: 'temperature', cycles: 'cycles',
    cycle_energy: 'energy', runtime: 'runtime', delta_voltage: 'delta', delta_cell_voltage: 'delta', problem: 'problem'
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
        ['cycles', 'sensor', e => /(^|_)cycles?($|_)/.test(e.obj) && !/cap|charge|energy/.test(e.obj)],
        ['charging', 'binary_sensor', e => /charging/.test(e.obj)],
        ['soc', 'sensor', e => e.dc === 'battery'],
        ['voltage', 'sensor', e => e.dc === 'voltage' && !cellish(e.obj)],
        ['current', 'sensor', e => e.dc === 'current'],
        ['power', 'sensor', e => e.dc === 'power'],
        ['temperature', 'sensor', e => e.dc === 'temperature'],
        ['charging', 'binary_sensor', e => e.dc === 'battery_charging'],
        ['stored_ah', 'sensor', e => /^ah$/i.test(e.unit) && !/design/.test(e.obj)],
        ['delta', 'sensor', e => /delta/.test(e.obj)],
        ['energy', 'sensor', e => e.dc === 'energy_storage' || (/(cycle|stored)_(energy|capacity)/.test(e.obj) && /wh$/i.test(e.unit))],
        ['runtime', 'sensor', e => e.dc === 'duration' || /runtime/.test(e.obj)],
        ['problem', 'binary_sensor', e => e.dc === 'problem' || /problem/.test(e.obj)]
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
    const unit = id => String(hass?.states?.[id]?.attributes?.unit_of_measurement || '').toLowerCase();
    /* stored energy in kWh: from the BMS, otherwise Ah x V */
    let kwh = bmsNum(hass, e.energy);
    if (Number.isFinite(kwh)) { const u = unit(e.energy); kwh = u === 'kwh' ? kwh : u === 'mwh' ? kwh * 1000 : kwh / 1000; }
    else if (Number.isFinite(ah) && Number.isFinite(v)) kwh = ah * v / 1000;
    /* runtime in hours; Home Assistant may already convert the BMS seconds */
    let runH = bmsNum(hass, e.runtime);
    if (Number.isFinite(runH)) { const u = unit(e.runtime); runH = u === 'h' ? runH : u === 'min' ? runH / 60 : u === 'd' ? runH * 24 : runH / 3600; }
    /* individual cells: attribute of the delta voltage sensor */
    const dst = e.delta ? hass?.states?.[e.delta] : null;
    const rawCells = dst && Array.isArray(dst.attributes?.cell_voltages) ? dst.attributes.cell_voltages : [];
    const cells = rawCells.map(Number).filter(n => Number.isFinite(n) && n > 0);
    let delta = bmsNum(hass, e.delta);
    if (!Number.isFinite(delta) && cells.length > 1) delta = Math.max(...cells) - Math.min(...cells);
    const prs = e.problem ? String(hass?.states?.[e.problem]?.state || '').toLowerCase() : '';
    return {
      soc, v, i, p, ah, ahTotal: design, charging, discharging,
      temp: bmsNum(hass, e.temperature), cycles: bmsNum(hass, e.cycles),
      kwh, runH, cells, delta, problem: prs === 'on',
      available: Number.isFinite(soc) || Number.isFinite(v)
    };
  }

  /* Chemistry and voltage window of the pack: config first, then cell voltages, then LiFePO4 */
  function batteryChem(b, chem) {
    let c = String(chem || '').trim();
    if (!c) {
      const top = b.cells && b.cells.length ? Math.max(...b.cells) : NaN;
      c = Number.isFinite(top) && top > 3.75 ? 'Li-ion' : 'LiFePO4';
    }
    const lfp = /lfp|lifepo/i.test(c), lead = /lead|agm|gel|pb|свинц/i.test(c);
    const cell = lfp ? [2.8, 3.65, 3.2] : lead ? [1.75, 2.45, 2.0] : [3.0, 4.2, 3.7];
    let n = b.cells && b.cells.length ? b.cells.length : (Number.isFinite(b.v) ? Math.max(1, Math.round(b.v / cell[2])) : 0);
    return { name: c, cells: n, vmin: n * cell[0], vmax: n * cell[1], vnom: n * cell[2] };
  }

  function batFmtHours(h, hu, mu) {
    if (!Number.isFinite(h) || h < 0) return '—';
    if (h >= 100) return `${Math.round(h)} ${hu}`;
    if (h >= 1) return `${h.toFixed(1)} ${hu}`;
    return `${Math.round(h * 60)} ${mu}`;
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


  // === Module: card.js ===
  // AI NOTICE: Read AGENTS.md before making any changes.
  // === Module: src/card.js ===
  /* ------------------------------------------------------------------ */
  /*  Card                                                               */
  /* ------------------------------------------------------------------ */
  /* profile parameters the user can correct by hand after the automatic calculation */
  const PM_FIELDS = [
    { k: 'v', l: 'p_v', u: 'v', d: 2, st: 0.01, e: 'voltage_set' }, { k: 'i', l: 'p_i', u: 'a', d: 2, st: 0.01, e: 'current_set' },
    { k: 'ovp', l: 'p_ovp', u: 'v', d: 1, st: 0.1, e: 'ovp' }, { k: 'ocp', l: 'p_ocp', u: 'a', d: 1, st: 0.1, e: 'ocp' },
    { k: 'otp', l: 'p_otp', u: 'deg', d: 0, st: 1, e: 'otp' }, { k: 'oah', l: 'p_oah', u: 'ah_unit', d: 1, st: 0.1, e: 'oah' },
    { k: 'ohpH', l: 'p_ohp_h', u: 'hours', d: 0, st: 1, e: 'ohp_h' }, { k: 'ohpM', l: 'p_ohp_m', u: 'min', d: 0, st: 1, e: 'ohp_m' },
    { k: 'cutI', l: 'p_cut_i', u: 'a', d: 2, st: 0.01, e: 'cutoff_current' }, { k: 'cutS', l: 'p_cut_s', u: 'sec', d: 0, st: 1, e: 'cutoff_delay' }
  ];

  class HaSmartChargerCard extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this._cfg = null; this._hass = null; this._built = false; this._r = {};
      this._samples = []; this._events = []; this._tab = 'chart'; this._lockedV = true; this._lockedA = true;
      this._drag = {}; this._hold = {}; this._prev = null; this._histLoaded = false; this._lastChart = 0; this._lastSample = 0;
      this._pm = null; this._profile = null; this._soft = false; this._toastTimer = null; this._autoLockTimer = null; this._resolvedEntities = {};
      this._batUser = null; this._batUserLoaded = false; this._batSig = ''; this._batEntsCache = null;
      this._page = 'home'; this._cData = {}; this._cLoaded = ''; this._cLoading = false; this._lastCDraw = 0; this._cHover = null; this._setSig = '';
    }

    /* ---- Lovelace API ---- */
    setConfig(config) {
      if (!config || typeof config !== 'object') throw new Error('ha-smart-charger: invalid configuration');
      this._cfg = { ...config, entities: { ...DEFAULT_ENTITIES, ...(config.entities || {}) } };
      this._userEntities = { ...(config.entities || {}) }; this._resolvedEntities = {};
      this._lang = I18N[this._cfg.language] ? this._cfg.language : 'uk';
      this._ro = this._cfg.read_only === true; /* optional display-only mode */
      this._key = `ha-smart-charger:${this._cfg.name || 'XY6020L'}`;
      this._minutes = clamp(Number(this._cfg.chart_minutes) || 40, 10, 240);
      this._lockedV = this._load('lock_v', this._load('lock', true));
      this._lockedA = this._load('lock_a', this._load('lock', true));
      this._soft = this._load('soft', false);
      this._profile = this._load('profile', null);
      this._events = this._load('events', []);
      this._cSel = this._load('csel', ['voltage', 'current', 'power']);
      this._cWin = CHART_WINS.includes(this._load('cwin', 60)) ? this._load('cwin', 60) : 60; this._cView = null; this._cDrag = null; this._cPtrs = new Map();
      /* battery choice from the Battery tab: local copy for an instant first paint, Home Assistant user data is the source */
      this._batUser = this._load('battery', null); this._batUserLoaded = false; this._batEntsCache = null; this._batSig = '';
      this._build();
      this._update();
    }
    /* Re-render only when one of the card's own entities changed: Home Assistant replaces the
       state object of an entity only when that entity changes, so a reference check is enough. */
    set hass(hass) {
      const prev = this._hass; this._hass = hass;
      this._ensureBatUser();
      this._ensureProfiles();
      if (!this._built) return;
      if (prev && !this._changed(prev, hass)) return;
      /* a hidden card (closed/background tab, scrolled away) is not redrawn: the newest state is
         applied once it becomes visible again */
      if (!this._active()) { this._dirty = true; return; }
      this._update(); this._loadHistory();
    }
    /* visible = the browser tab is shown and the card is on screen */
    _active() {
      const hidden = typeof document !== 'undefined' && document.hidden === true;
      return !hidden && this._inView !== false;
    }
    _applyActive() {
      const on = this._active();
      /* every CSS animation of the card stops while it is not visible */
      const card = this._r?.haCard || (this._r && (this._r.haCard = this.shadowRoot.querySelector('ha-card')));
      card?.classList?.toggle('anim-paused', !on);
      if (on && this._dirty && this._built && this._hass) {
        this._dirty = false;
        this._update(); this._loadHistory();
        if (this._page === 'home') this._drawChart(true);
      }
    }
    _watchIds() {
      const now = Date.now();
      if (this._watch && now - this._watchT < ENT_RETRY_MS && this._watchPage === this._page) return this._watch;
      const ids = new Set();
      for (const k of new Set([...Object.keys(DEFAULT_ENTITIES), ...Object.keys(ENTITY_CODES)])) {
        const id = this._ent(k); if (id) ids.add(id);
      }
      if (this._page === 'settings') for (const id of this._deviceEntities()) ids.add(id);
      for (const id of Object.values(this._batEnts())) if (id) ids.add(id);
      if (this._page === 'battery') for (const d of bmsDevices(this._hass)) { const id = bmsEntities(this._hass, d.id).soc; if (id) ids.add(id); }
      this._watch = [...ids]; this._watchT = now; this._watchPage = this._page;
      return this._watch;
    }
    _changed(prev, next) {
      const a = prev.states, b = next.states;
      if (!a || !b || prev.entities !== next.entities || prev.language !== next.language) { this._watch = null; return true; }
      if (a === b) return false;
      for (const id of this._watchIds()) if (a[id] !== b[id]) return true;
      return false;
    }
    getCardSize() { return 12; }
    getGridOptions() { return { columns: 12, rows: 'auto', min_columns: 6 }; }
    static getStubConfig() { return { type: 'custom:ha-smart-charger', name: 'XY6020L' }; }
    static getConfigElement() { return document.createElement('ha-smart-charger-editor'); }
    connectedCallback() {
      /* time-based parts (samples, session timer, offline grace) refresh even when no entity changes */
      clearInterval(this._timer);
      this._timer = setInterval(() => {
        if (!this._active()) { this._dirty = true; return; }
        this._update(); if (Date.now() - this._lastChart > 9000) this._drawChart(true);
      }, 5000);
      this._visFn = () => { this._applyActive(); if (!document.hidden) this._ensureProfiles(true); };
      document.addEventListener('visibilitychange', this._visFn);
      this._io?.disconnect(); this._io = null;
      if (typeof IntersectionObserver !== 'undefined') {
        this._io = new IntersectionObserver(es => {
          const e = es[es.length - 1]; if (!e) return;
          this._inView = e.isIntersecting; this._applyActive();
        });
        this._io.observe(this);
      }
      /* an expanded alert collapses on any tap, inside or outside the card */
      this._docDown = e => { if (this._alertOpen && !e.composedPath().includes(this._r.alertHead)) this._setAlertOpen(false); };
      document.addEventListener('pointerdown', this._docDown, true);
      /* a finger can leave the card before it is lifted, so the end of a slider drag is also caught on the window */
      if (typeof window !== 'undefined' && window.addEventListener) {
        window.addEventListener('pointerup', this._dragEndFn(), true);
        window.addEventListener('pointercancel', this._dragEndFn(), true);
      }
      if (this._built) this._observeLayout();
      /* "to top" button: appears while the page is scrolled up after scrolling down far enough,
         hides while scrolling down and near the top. Home Assistant scrolls either the window or a
         view container, so the scrolling element is taken from the event. */
      window.removeEventListener('scroll', this._scrollFn, true);
      this._scrollFn = e => {
        const el = e.currentTarget && e.currentTarget.nodeType === 1 ? e.currentTarget
          : (e.target && e.target.nodeType === 1 ? e.target : (document.scrollingElement || document.documentElement));
        if (!el.contains || !(el.contains(this) || this.shadowRoot.contains(el) || el === document.scrollingElement || el === document.documentElement)) return;
        if (el.classList?.contains('page') && !el.classList.contains('act')) return;
        const y = el.scrollTop || 0, last = this._scrollY ?? y; this._scrollY = y; this._scrollEl = el;
        const btn = this._r.toTop; if (!btn) return;
        let show = btn.classList.contains('show');
        if (y < 160) show = false; else if (y < last - 4) show = true; else if (y > last + 4) show = false;
        btn.classList.toggle('in', !!el.classList?.contains('page'));
        btn.classList.toggle('show', show);
      };
      window.addEventListener('scroll', this._scrollFn, { capture: true, passive: true });
      /* pages that scroll inside the card get exactly the height left on screen, so nothing is cut off */
      window.removeEventListener('resize', this._fitFn);
      this._fitFn = () => { cancelAnimationFrame(this._fitRaf); this._fitRaf = requestAnimationFrame(() => this._fitPages()); };
      window.addEventListener('resize', this._fitFn, { passive: true });
      window.visualViewport?.addEventListener('resize', this._fitFn, { passive: true });
      /* ha-bms-ble-card may be loaded after this card: refresh the Battery tab once it is defined */
      if (typeof customElements !== 'undefined' && customElements.whenDefined) {
        customElements.whenDefined(BMS_CARD_TAG).then(() => { this._batSig = ''; if (this._page === 'battery') this._renderBattery(); }).catch(() => {});
      }
    }
    disconnectedCallback() {
      clearInterval(this._timer);
      for (const k of ['v', 'i']) if (this._q?.[k]) this._flushSet(k, true); /* do not lose a queued setpoint */
      if (this._dragEnd && typeof window !== 'undefined' && window.removeEventListener) {
        window.removeEventListener('pointerup', this._dragEnd, true);
        window.removeEventListener('pointercancel', this._dragEnd, true);
      }
      document.removeEventListener('pointerdown', this._docDown, true);
      if (this._scrollFn) window.removeEventListener('scroll', this._scrollFn, true);
      if (this._fitFn) { window.removeEventListener('resize', this._fitFn); window.visualViewport?.removeEventListener('resize', this._fitFn); }
      if (this._visFn) document.removeEventListener('visibilitychange', this._visFn);
      this._io?.disconnect(); this._io = null; this._inView = undefined;
      this._ro_obs?.disconnect(); this._ro_obs = null;
    }

    _dragEndFn() {
      return this._dragEnd || (this._dragEnd = () => {
        for (const k of ['v', 'i']) if (this._drag[k]) this._hold[k] = Date.now();
        this._drag = {};
      });
    }

    /* ---- helpers ---- */
    _t(k, p) {
      let s = (I18N[this._lang] || I18N.uk)[k] ?? I18N.uk[k] ?? k;
      if (p) for (const [a, b] of Object.entries(p)) s = s.replace(`{${a}}`, b);
      return s;
    }
    _load(k, d) { try { const v = localStorage.getItem(`${this._key}:${k}`); return v === null ? d : JSON.parse(v); } catch (_) { return d; } }
    _save(k, v) {
      try { localStorage.setItem(`${this._key}:${k}`, JSON.stringify(v)); } catch (_) { /* storage unavailable */ }
    }
    _profKey() { return `ha-smart-charger-profiles:${this._cfg?.name || 'XY6020L'}`; }
    /* Profiles live in Home Assistant user data (the same list on every device and browser);
       localStorage keeps a copy for the first paint. A change is never written as a whole cached list:
       it is queued as an operation (put/del/mark), and every write re-reads the list from Home Assistant
       and applies the queued operations on top, so a stale tab or device cannot wipe profiles saved
       elsewhere, and a profile saved before the first load finished is not lost. */
    _applyProfOps(list, ops) {
      let out = Array.isArray(list) ? list.filter(x => x && x.id && x.slot) : [];
      for (const o of Array.isArray(ops) ? ops : []) {
        if (!o) continue;
        if (o.op === 'put' && o.rec && o.rec.id) {
          const n = out.findIndex(x => x.id === o.rec.id);
          if (n >= 0) out[n] = o.rec; else out.push(o.rec);
        } else if (o.op === 'del') out = out.filter(x => x.id !== o.id);
        else if (o.op === 'mark') out = out.map(x => (x.id === o.id ? { ...x, written: true, writtenAt: o.at } : x));
      }
      return out;
    }
    _profPending() { const q = this._load('profiles_pending', []); return Array.isArray(q) ? q : []; }
    _profOp(op) {
      this._save('profiles', this._applyProfOps(this._profiles(), [op]));
      this._save('profiles_pending', [...this._profPending(), op]);
      this._flushProfiles();
    }
    _remoteProfiles(r) { return r && r.value && Array.isArray(r.value.list) ? r.value.list.filter(x => x && x.id && x.slot) : null; }
    /* writes queued profile changes to Home Assistant: read the latest list, apply the queue, write back */
    _flushProfiles() {
      if (this._profFlushing || !this._cfg || !this._hass?.callWS) return;
      const q = this._profPending(); if (!q.length) return;
      this._profFlushing = true;
      const key = this._profKey();
      this._hass.callWS({ type: 'frontend/get_user_data', key }).then(r => {
        if (key !== this._profKey()) throw new Error('card renamed');
        const remote = this._remoteProfiles(r);
        const list = this._applyProfOps(remote || this._profiles(), q);
        return this._hass.callWS({ type: 'frontend/set_user_data', key, value: { list } }).then(() => list);
      }).then(list => {
        const rest = this._profPending().slice(q.length);
        this._save('profiles_pending', rest);
        this._save('profiles', this._applyProfOps(list, rest));
        this._profSyncFail = false; this._profFlushing = false;
        this._profSig = '';
        if (this._built && this._page === 'profiles') this._renderProfiles();
        if (rest.length) this._flushProfiles();
      }).catch(() => {
        this._profFlushing = false;
        /* the change stays in this browser and in the queue; say so once and retry */
        if (!this._profSyncFail && this._built) this._toast(this._t('pf_sync_fail'));
        this._profSyncFail = true;
        clearTimeout(this._profFlushT);
        this._profFlushT = setTimeout(() => this._flushProfiles(), 15000);
      });
    }
    /* (re)loads profiles from Home Assistant: on start, when the tab becomes visible again and when the
       Profiles page opens. Profiles saved earlier only in this browser are merged in once. */
    _ensureProfiles(force) {
      if (this._profLoading || !this._cfg || !this._hass?.callWS) return;
      if (!force && (this._profLoaded || Date.now() < (this._profRetry || 0))) return;
      if (force && Date.now() - (this._profAt || 0) < 3000) return;
      this._profLoading = true; this._profAt = Date.now();
      const key = this._profKey();
      this._hass.callWS({ type: 'frontend/get_user_data', key }).then(r => {
        this._profLoading = false;
        if (key !== this._profKey()) return;
        const remote = this._remoteProfiles(r);
        const pending = this._profPending();
        let list = remote ? remote.slice() : this._profiles();
        if (!this._load('profiles_synced', false)) {
          for (const x of this._profiles()) {
            if (list.some(y => y.id === x.id || y.slot === x.slot)) continue;
            list.push(x); pending.push({ op: 'put', rec: x });
          }
          if (!remote && list.length) for (const x of list) if (!pending.some(o => o.rec && o.rec.id === x.id)) pending.push({ op: 'put', rec: x });
          this._save('profiles_synced', true);
        }
        this._profLoaded = true;
        this._save('profiles', this._applyProfOps(list, pending));
        this._save('profiles_pending', pending);
        if (pending.length) this._flushProfiles();
        this._profSig = '';
        if (this._built) { this._update(); if (this._page === 'profiles') this._renderProfiles(); }
      }).catch(() => { this._profLoading = false; this._profRetry = Date.now() + 30000; });
    }
    _ent(k) {
      const states = this._hass?.states;
      if (!states) return null;
      const explicit = this._cfg?.entities?.[k];
      const userSet = this._cfg?.entities && Object.prototype.hasOwnProperty.call(this._userEntities || {}, k);
      if (explicit && userSet && states[explicit]) return explicit;
      const cached = this._resolvedEntities[k];
      if (cached && cached.id && states[cached.id]) return cached.id;
      const fallback = explicit ? String(explicit).replace(/^text_sensor\./, 'sensor.') : null;
      if (explicit && states[explicit]) { this._resolvedEntities[k] = { id: explicit, t: Date.now() }; return explicit; }
      /* a missing entity is searched again only every ENT_RETRY_MS, not on every render */
      if (cached && !cached.id && Date.now() - cached.t < ENT_RETRY_MS) return fallback;
      const id = this._findEntity(k);
      this._resolvedEntities[k] = { id, t: Date.now() };
      return id || fallback;
    }

    /* Finds an entity by domain and the trailing "(Code)" in its name, then by object_id suffix.
       Prefers entities of the configured device and the shortest id. */
    _findEntity(k) {
      const spec = ENTITY_CODES[k]; const states = this._hass?.states;
      if (!spec || !states) return null;
      const [domain, codes, slugs] = spec;
      const dev = String(this._cfg.device || 'xy6020l').toLowerCase();
      let best = null, bestScore = -1;
      for (const id of Object.keys(states)) {
        if (!id.startsWith(`${domain}.`)) continue;
        const obj = id.slice(domain.length + 1);
        const fn = String(states[id].attributes?.friendly_name || '');
        const code = this._code(fn);
        let score = -1;
        if (code && codes.includes(code)) score = 4;
        else if (slugs.some(x => obj === `${dev}_${x}`)) score = 4;
        else if (obj.startsWith(`${dev}_`) && slugs.some(x => obj.endsWith(`_${x}`))) score = 2;
        if (score < 0) continue;
        if (obj.startsWith(dev) || fn.toLowerCase().startsWith(dev)) score += 2;
        if (score > bestScore || (score === bestScore && id.length < best.length)) { best = id; bestScore = score; }
      }
      return best;
    }
    _code(name) { const m = String(name || '').match(/\(([^()]+)\)\s*$/); return m ? m[1].trim().toLowerCase() : null; }
    _st(k) { const id = this._ent(k); return id ? this._hass?.states?.[id] : undefined; }
    _ok(k) { const s = this._st(k); return !!s && !BAD_STATES.includes(String(s.state).toLowerCase()); }
    /* A HA button entity stays "unknown" until its first press, so only "unavailable" makes it unusable. */
    _btnOk(k) { const s = this._st(k); return !!s && String(s.state).toLowerCase() !== 'unavailable'; }
    _raw(k) { return this._ok(k) ? this._eff(this._ent(k)) : null; }
    /* Pending targets: after a command the card shows the requested state at once and keeps it
       for a short time. The ESP publishes the new value immediately, but a Modbus read that was
       already in flight can report the old value once more; without this hold the button or the
       setpoint jumps back and the next tap is computed from the old value. */
    _eff(id) {
      const st = this._hass?.states?.[id]; if (!st) return null;
      const real = String(st.state), p = this._pendSt?.[id];
      if (!p) return real;
      const now = Date.now();
      if (now > p.until || BAD_STATES.includes(real.toLowerCase())) { delete this._pendSt[id]; return real; }
      const same = p.num ? Math.abs(Number(real) - Number(p.v)) < 0.0051 : real === p.v;
      if (same && !p.seen) { p.seen = true; p.until = Math.min(p.until, now + PEND_CONFIRM_MS); }
      return p.v;
    }
    _expect(id, value, num) {
      if (!id) return;
      this._pendSt = this._pendSt || {};
      this._pendSt[id] = { v: String(value), num: !!num, until: Date.now() + PEND_MS, seen: false };
      clearTimeout(this._pendTimer);
      this._pendTimer = setTimeout(() => this._refreshNow(), PEND_MS + 60);
    }
    _unexpect(id) { if (this._pendSt?.[id]) { delete this._pendSt[id]; this._refreshNow(); } }
    _refreshNow() { this._update(); if (this._page === 'settings') this._updateSettings(); }
    _n(k) { const r = this._raw(k); if (r === null) return NaN; const n = Number(r); return Number.isFinite(n) ? n : NaN; }
    /* value Home Assistant actually reports, without a pending target: used to verify writes */
    _nReal(k) { if (!this._ok(k)) return NaN; const n = Number(this._st(k).state); return Number.isFinite(n) ? n : NaN; }
    _setpointMax(kind) {
      const key = kind === 'v' ? 'voltage_set' : 'current_set';
      const cfgKey = kind === 'v' ? 'max_v' : 'max_i';
      const fallback = kind === 'v' ? 24 : 20;
      const entityMax = Number(this._attr(key, 'max'));
      const cfgMax = Number(this._cfg?.[cfgKey]);
      const deviceMax = Number.isFinite(entityMax) && entityMax > 0 ? entityMax : fallback;
      return Math.min(deviceMax, Number.isFinite(cfgMax) && cfgMax > 0 ? cfgMax : deviceMax);
    }
    _attr(k, a) { return this._st(k)?.attributes?.[a]; }
    _f(n, d = 2) { return Number.isFinite(n) ? n.toFixed(d) : '—'; }
    _txt(el, s) { if (el && el.textContent !== s) el.textContent = s; }
    /* write-only-if-changed DOM helpers: an update touches only what really changed,
       so the browser does not restyle or repaint untouched parts of the card */
    _prop(el, k, v) { if (el && el[k] !== v) el[k] = v; }
    _cls(el, c) { if (el && el.className !== c) el.className = c; }
    _setAttr(el, k, v) { if (el && el.getAttribute(k) !== v) el.setAttribute(k, v); }
    _css(el, k, v) {
      if (!el) return;
      const c = el.__css || (el.__css = {});
      if (c[k] !== v) { c[k] = v; el.style.setProperty(k, v); }
    }
    _html(el, h) { if (el && el.__html !== h) { el.__html = h; el.innerHTML = h; } }
    _call(domain, service, data) {
      if (!this._hass) return Promise.reject(new Error('no hass'));
      if (this._stale) { this._toast(this._t('esp_off')); return Promise.reject(new Error('esp offline')); }
      const id = data?.entity_id;
      let target = null, num = false;
      if (typeof id === 'string') {
        if (service === 'turn_on' || service === 'turn_off') target = service === 'turn_on' ? 'on' : 'off';
        else if (service === 'set_value' && Number.isFinite(Number(data.value))) { target = Number(data.value); num = true; }
        else if (service === 'select_option' && data.option !== undefined) target = data.option;
      }
      if (target !== null) { this._expect(id, target, num); this._refreshNow(); }
      let res;
      try { res = Promise.resolve(this._hass.callService(domain, service, data)); } catch (err) { res = Promise.reject(err); }
      return target === null ? res : res.catch(err => { this._unexpect(id); throw err; });
    }
    _setNumber(key, value) {
      const id = this._ent(key);
      if (!id || !this._ok(key) || value === null || value === '' || !Number.isFinite(Number(value))) return Promise.resolve(false);
      return this._call('number', 'set_value', { entity_id: id, value: Number(value) }).then(() => true);
    }

    _scheduleAutoLock() {
      if (this._autoLockTimer) clearTimeout(this._autoLockTimer);
      this._autoLockTimer = setTimeout(() => {
        if (!this._lockedV || !this._lockedA) {
          this._toggleLock(true);
        }
      }, 15000);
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
      const link = this._raw('link');
      const hasLiveSignals = this._ok('voltage') || this._ok('output') || this._ok('voltage_set');
      const st = this._raw('esp_status');
      const espOnline = st !== null ? st === 'on' : ['voltage', 'output', 'voltage_set', 'link'].some(k => this._ok(k));
      const online = espOnline && (link !== null ? (link === 'on' || hasLiveSignals) : hasLiveSignals);
      const prot = espOnline ? this._raw('protection') : null;
      const normal = prot !== null && ['норма', 'normal', 'ok', 'none'].includes(prot.toLowerCase());
      const on = espOnline && this._raw('output') === 'on';

      if (!espOnline) {
        return {
          v: NaN, i: NaN, p: NaN, on: false, online: false, espOnline: false,
          prot: null, protKnown: false, fault: false,
          temp: NaN, tempEsp: NaN, vs: NaN, is: NaN
        };
      }

      const v = this._n('voltage'), i = this._n('current'), p = this._n('power');
      return {
        v, i, p, on, online, espOnline, prot, protKnown: prot !== null, fault: prot !== null && !normal,
        temp: this._n('temperature'), tempEsp: this._n('temp_esp'), vs: this._n('voltage_set'), is: this._n('current_set')
      };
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
        ['home', 'nav_home', 'home'], ['chart', 'nav_charts', 'charts'], ['profiles', 'nav_profiles', 'profiles'],
        ['gear', 'nav_settings', 'settings'], ['battery', 'nav_battery', 'battery']
      ];
      /* narrow screens hide the icons and use short labels where the full one does not fit */
      const navShort = { settings: 'nav_settings_s', battery: 'nav_battery_s' };
      const navHtml = nav.map(([ic, lb, go]) =>
        `<button class="${go === this._page ? 'active' : ''}" data-action="nav" data-go="${go}" ${go === 'soon' ? `aria-disabled="true" title="${esc(t('nav_soon'))}"` : `title="${esc(t(lb))}"`}><span class="ni">${ICON[ic]}</span><span class="nl${navShort[go] ? ' has-s' : ''}">${esc(t(lb))}</span>${navShort[go] ? `<span class="nl-s">${esc(t(navShort[go]))}</span>` : ''}</button>`).join('');
      const mnavHtml = nav.slice(0, 5).map(([ic, lb, go]) =>
        `<button class="${go === this._page ? 'active' : ''}" data-action="nav" data-go="${go}">${esc(t(lb))}</button>`).join('');
      const name = this._cfg.name || 'XY6020L';
      const wins = CHART_WINS.map(w => `<button class="tab ${w === this._cWin ? 'act' : ''}" data-action="cwin" data-win="${w}">${esc(t(`w${w}`))}</button>`).join('');

      this.shadowRoot.innerHTML = `<style>${STYLE}</style>
  <ha-card><div class="wrap"><div class="shell${this._ro ? ' ro' : ''}" data-r="shell">
    <aside class="side"><nav class="nav">${navHtml}</nav></aside>
    <main class="main">
      <div class="mnav">${mnavHtml}</div>

    <div class="page act" data-page="home">
      <section class="dash-grid" data-r="dashGrid">
        <div class="dash-col dash-col-left">
          <header class="head" data-r="head">
            <div class="title">
              <div class="title-top">
                <h1>${esc(name)}</h1>
                <span class="espb off" data-r="espBadge">${esc(t('esp32'))}<span class="net">${ICON.wifi}</span></span>
              </div>
              <p>${esc(t('sub'))}</p>
            </div>
            <div class="head-right">
              <div class="head-net-badges">
                <span class="srcb off" data-r="srcBadge" title="${esc(t('src_title'))}"><span class="src-ico" data-r="srcIco">${ICON.plug}</span><span class="src-lbl" data-r="srcLbl">—</span></span>
              </div>
              <div class="head-temp-wrap">
                <button type="button" class="glass keylock-btn" data-action="toggle_key_lock" data-r="keyLockBtn" aria-label="${esc(t('key_lock_title_off'))}" title="${esc(t('key_lock_title_off'))}">
                  <span class="keylock-ico" data-r="keyLockIco">${ICON.unlock}</span><span class="keylock-lbl">${esc(t('key_lock_lbl'))}</span>
                </button>
                <div class="head-temp-row">
                  <span class="glass temp-mini-cell" title="${esc(t('s_tesp'))}"><span class="temp-icon">${ICON.chip}</span><span class="temp-label">${esc(t('lbl_temp_esp'))}</span><span class="temp-val" data-r="espTempVal">—</span><span class="temp-unit">°C</span></span>
                  <span class="glass temp-mini-cell" title="${esc(t('s_tin'))}"><span class="temp-icon">${ICON.thermo}</span><span class="temp-label">${esc(t('lbl_temp_psu'))}</span><span class="temp-val" data-r="psuTempVal">—</span><span class="temp-unit">°C</span></span>
                  <button type="button" class="glass temp-mini-cell auto-cell" data-action="toggle_auto_on" data-r="autoCell" aria-pressed="false" title="${esc(t('auto_title_off'))}"><span class="temp-icon">${ICON.autoOn}</span><span class="temp-label">${esc(t('auto_lbl'))}</span><span class="auto-sw" aria-hidden="true"><span class="auto-knob"></span></span></button>
                </div>
              </div>
            </div>
          </header>

          <div class="psu-cell psu-cell-large">
            ${renderPsu3D({ units: { v: t('v'), i: t('a'), p: t('w') }, lockTitle: t('key_lock_title_off') })}
            <button type="button" class="psu-prof-caption" data-action="open-qp-drop" data-r="psuProfCaption" title="${esc(t('qp_label'))}">
              <span class="psu-prof-ico">${ICON.profiles}</span>
              <span class="psu-prof-text" data-r="psuProfText">—</span>
            </button>
            <div class="alert" data-r="alert">
              <div class="al-head" data-action="alert-toggle" data-r="alertHead" role="button" tabindex="0" aria-expanded="false">
                <span class="ai">${ICON.cross}</span><span class="al-txt" data-r="alertTxt"></span>
                <button class="al-btn" data-action="clear" data-r="alertBtn">${esc(t('reset_prot'))}</button>
                <button class="al-btn" data-action="prot-fix" data-r="alertFix" style="display:none">${esc(t('pw_fix'))}</button>
                <span class="al-info" title="${esc(t('alert_more'))}">${ICON.info}</span>
              </div>
              <div class="al-more" data-r="alertMore"></div>
            </div>
          </div>

          <div class="ctl-stack">
            <div class="info-row">
            <div class="glass info-cell vin-cell" data-r="vinCell">
              <span class="info-icon">${ICON.plug}</span>
              <span class="info-label" title="${esc(t('lbl_vin'))}">${esc(t('lbl_vin_s'))}</span>
              <span class="info-main"><span class="info-val" data-r="vinVal">—</span><span class="info-unit">${esc(t('v'))}</span></span>

            </div>
            <div class="glass info-cell ah-cell" data-r="ahCell">
              <span class="info-icon">${ICON.battery}</span>
              <span class="info-label" title="${esc(t('lbl_ah_t'))}">${esc(t('lbl_ah'))}</span>
              <span class="info-main"><span class="info-val" data-r="ahVal">—</span><span class="info-unit">${esc(t('ahs'))}</span></span>
            </div>
            <div class="glass info-cell ontime-cell" data-r="onTimeCell">
              <span class="info-icon">${ICON.timer}</span>
              <span class="info-label" title="${esc(t('lbl_ontime'))}">${esc(t('lbl_ontime_c'))}</span>
              <span class="info-main"><span class="info-val" data-r="onTimeVal">—</span></span>
            </div>
          </div>

          <div class="glass ctl ctlV" data-r="ctlV">
            <div class="ch"><span class="i ib">${ICON.bolt}</span><span class="ct">${esc(t('voltage'))}</span>
              <button class="lockb lockb-v" data-action="lock_v" data-r="lockVBtn"></button>
              <span class="val" data-r="vVal">—</span></div>
            <div class="sl">
              <button class="rb" data-action="vminus" data-r="vm" aria-label="−">${ICON.minus}</button>
              <input type="range" data-slider="v" data-r="vSlider" min="0" max="24" step="0.1" value="0" aria-label="${esc(t('voltage'))}">
              <button class="rb" data-action="vplus" data-r="vp" aria-label="+">${ICON.plus}</button>
            </div>
          </div>

          <div class="glass ctl ctlA" data-r="ctlA">
            <div class="ch"><span class="i ig">${ICON.pulse}</span><span class="ct">${esc(t('current'))}</span>
              <button class="lockb lockb-a" data-action="lock_a" data-r="lockABtn"></button>
              <span class="val" data-r="aVal">—</span></div>
            <div class="sl">
              <button class="rb" data-action="iminus" data-r="im" aria-label="−">${ICON.minus}</button>
              <input type="range" data-slider="i" data-r="aSlider" min="0" max="20" step="0.05" value="0" aria-label="${esc(t('current'))}">
              <button class="rb" data-action="iplus" data-r="ip" aria-label="+">${ICON.plus}</button>
            </div>
          </div>
          </div>
        </div>

        <div class="dash-col dash-col-right">
          <div class="glass gauges gauges-expanded">
            <div class="gauge g-v">
              <div class="gbox">${gaugeSvg('gv', '#1b6dff', '#3fa9ff')}
                <div class="gtxt"><span class="gico">${ICON.bolt}</span><span class="gline"><span class="gnum" data-r="gvNum">—</span><span class="gunit">V</span></span></div>
              </div>
              <div class="gset" data-r="gvSet"></div>
            </div>
            <div class="gauge g-a">
              <div class="gbox">${gaugeSvg('ga', '#12b455', '#5fdc8c')}
                <div class="gtxt"><span class="gico">${ICON.pulse}</span><span class="gline"><span class="gnum" data-r="gaNum">—</span><span class="gunit">A</span></span></div>
              </div>
              <div class="gset" data-r="gaSet"></div>
            </div>
            <div class="gmode" data-r="gMode"></div>
          </div>

          <div class="dash-sub-row">
            <div class="glass quick" data-r="quickPresets"><div class="qhead"><span class="qt">${ICON.bolt}${esc(t('quick'))}</span>
              <div class="qprof-wrap"><button type="button" class="c-select-btn qprof-btn" data-action="open-qp-drop" data-r="qProfBtn" aria-label="${esc(t('qp_label'))}"><span class="c-select-val" data-r="qProfVal">${esc(t('qp_choose'))}</span><span class="c-select-arrow">${ICON.chevronDown}</span></button></div></div>
              <div class="qpres">${presetBtns}</div></div>

            <div class="glass pwr-cell">
              <button class="real-pwr-btn" data-action="toggle-power" data-r="pwrToggleBtn" aria-label="${esc(t('on_btn'))}" title="${esc(t('on_btn'))}">
                <div class="btn-bezel"><div class="btn-face"><span class="btn-icon">${ICON.power}</span></div></div>
              </button>
              <span class="pwr-status-text" data-r="pwrStatusText" style="display:none"></span>
            </div>
          </div>

          <div class="glass dash-prot-card" data-r="protCard">
            <div class="prot-card-head">
              <div class="prot-card-title-row">
                <span class="prot-card-icon">${ICON.shield}</span>
                <span class="prot-card-title">${esc(t('protections'))}</span>
                <button type="button" class="sinfo-btn" data-action="xy-info" aria-label="${esc(t('prot_info'))}" title="${esc(t('prot_info'))}">i</button>
              </div>
              <span class="prot-card-actions">
                <button class="prot-reset-btn" data-action="prot-reset" data-r="protResetBtn" hidden title="${esc(t('reset_prot'))}">${esc(t('reset_prot_short'))}</button>
                <span class="prot-card-status" data-r="protCardStatus">${esc(t('prot_ok'))}</span>
              </span>
            </div>
            <div class="prot-badges-grid">
              <div class="prot-badge" data-r="pbOvp" title="OVP (Over Voltage Protection)">
                <span class="pb-lbl">OVP</span>
                <span class="pb-val" data-r="pvOvp">—</span>
                <span class="pb-cur" data-r="pcOvp" title="${esc(t('pb_now'))}"></span>
              </div>
              <div class="prot-badge" data-r="pbOcp" title="OCP (Over Current Protection)">
                <span class="pb-lbl">OCP</span>
                <span class="pb-val" data-r="pvOcp">—</span>
                <span class="pb-cur" data-r="pcOcp" title="${esc(t('pb_now'))}"></span>
              </div>
              <div class="prot-badge" data-r="pbOpp" title="OPP (Over Power Protection)">
                <span class="pb-lbl">OPP</span>
                <span class="pb-val" data-r="pvOpp">—</span>
                <span class="pb-cur" data-r="pcOpp" title="${esc(t('pb_now'))}"></span>
              </div>
              <div class="prot-badge" data-r="pbOtp" title="OTP (Over Temperature Protection)">
                <span class="pb-lbl">OTP</span>
                <span class="pb-val" data-r="pvOtp">—</span>
                <span class="pb-cur" data-r="pcOtp" title="${esc(t('pb_now'))}"></span>
              </div>
              <div class="prot-badge" data-r="pbLvp" title="LVP (Low Voltage Protection)">
                <span class="pb-lbl">LVP</span>
                <span class="pb-val" data-r="pvLvp">—</span>
                <span class="pb-cur" data-r="pcLvp" title="${esc(t('pb_now'))}"></span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>

    <div class="page" data-page="charts">
      <section class="glass cpage">
        <div class="chead"><h3>${ICON.pulse}${esc(t('ch_title'))}</h3><div class="cwins">${wins}</div></div>
        <div class="csel" data-r="cSel"></div>
        <div class="ctools">
          <div class="czoom">
            <button class="zb" data-action="czoom" data-z="out" title="${esc(t('z_out'))}" aria-label="${esc(t('z_out'))}">−</button>
            <button class="zb" data-action="czoom" data-z="in" title="${esc(t('z_in'))}" aria-label="${esc(t('z_in'))}">+</button>
            <button class="zb" data-action="czoom" data-z="left" title="${esc(t('z_left'))}" aria-label="${esc(t('z_left'))}">‹</button>
            <button class="zb" data-action="czoom" data-z="right" title="${esc(t('z_right'))}" aria-label="${esc(t('z_right'))}">›</button>
            <button class="zb wide" data-action="czoom" data-z="reset" data-r="cReset">${esc(t('z_reset'))}</button>
          </div>
          <div class="crange" data-r="cRange"></div>
        </div>
        <div class="cbox">
          <svg class="bigchart" data-r="bigChart" viewBox="0 0 960 340" preserveAspectRatio="none" aria-hidden="true"></svg>
          <div class="ctip" data-r="cTip"></div>
        </div>
        <div class="cstats" data-r="cStats"></div>
        <div class="cnote" data-r="cNote">${esc(t('ch_hint'))}</div>
      </section>
    </div>

    <div class="page" data-page="profiles">
      <section class="ppage" data-r="profBody"></section>
    </div>

    <div class="page" data-page="settings">
      <section class="spage" data-r="setBody"></section>
    </div>

    <div class="page" data-page="battery">
      <section class="bpage" data-r="batBody"></section>
    </div>
    </main></div></div>
    <div class="modal" data-r="modal"></div><div class="c-dropdown-popover" data-r="dropPopover"></div><div class="toast" data-r="toast" role="status"></div>
  </ha-card><button type="button" class="to-top" data-action="to-top" data-r="toTop" aria-label="${esc(t('to_top'))}" title="${esc(t('to_top'))}"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M12 5.6 4.3 13.3l1.4 1.4L11 9.4V20h2V9.4l5.3 5.3 1.4-1.4z"/></svg></button>`;

      this._r = {}; this._pm = null; this._protSig = null; this._setSig = ''; this._cSelSig = '';
      this.shadowRoot.querySelectorAll('[data-r]').forEach(el => { this._r[el.dataset.r] = el; });
      /* pages scroll inside the card (the top panel stays put): the "to top" button follows the active page */
      this.shadowRoot.querySelectorAll('.page').forEach(pg => pg.addEventListener('scroll', e => this._scrollFn?.(e), { passive: true }));
      this._r.haCard = this.shadowRoot.querySelector('ha-card');
      this._r.gvArc = this.shadowRoot.querySelector('[data-r="gvArc"]');
      this._r.gaArc = this.shadowRoot.querySelector('[data-r="gaArc"]');
      this._bind();
      this._built = true;
      this._alertOpen = false; this._profSig = '';
      this._showPage(this._page);
      this._drawEvents();
      this._observeLayout();
      if (!this._active()) this._r.haCard?.classList?.add('anim-paused');
    }

    /* Wide layout: the top edge of the gauges block follows the top edge of the ESP32 badge */
    _observeLayout() {
      this._ro_obs?.disconnect();
      const main = this.shadowRoot.querySelector('.main');
      if (main && typeof ResizeObserver !== 'undefined') {
        this._ro_obs = new ResizeObserver(() => { this._alignTop(); this._fitFn?.(); });
        this._ro_obs.observe(main);
        const head = this.shadowRoot.querySelector('.head'); if (head) this._ro_obs.observe(head);
      }
      document.fonts?.ready?.then(() => this._alignTop());
      requestAnimationFrame(() => this._alignTop());
    }
    _fitPages() {
      const pg = this.shadowRoot.querySelector('.page.act'), card = this._r.haCard;
      if (!pg || !card) return;
      if (getComputedStyle(pg).overflowY !== 'auto') { this.style.removeProperty('--page-max'); return; }
      const vh = window.visualViewport?.height || window.innerHeight || 0;
      /* space under the page: the padding of its container and whatever the card draws below it */
      const main = pg.parentElement, r = pg.getBoundingClientRect();
      let below = (parseFloat(getComputedStyle(main).paddingBottom) || 0) + Math.max(0, card.getBoundingClientRect().bottom - main.getBoundingClientRect().bottom);
      for (let n = pg.nextElementSibling; n; n = n.nextElementSibling) if (!n.classList.contains('page')) below += n.getBoundingClientRect().height;
      const top = Math.min(Math.max(r.top, 0), vh * 0.6);
      const h = Math.max(260, Math.floor(vh - top - below - 8));
      if (Math.abs((this._pageMax || 0) - h) < 2) return;
      this._pageMax = h; this.style.setProperty('--page-max', `${h}px`);
    }
    _alignTop() {
      const col = this.shadowRoot.querySelector('.dash-col-right');
      const g = this.shadowRoot.querySelector('.gauges'), b = this._r.espBadge, grid = this._r.dashGrid;
      if (!col || !g || !b || !grid || this._page !== 'home') return;
      if (getComputedStyle(grid).display !== 'grid') { col.style.marginTop = ''; return; }
      const d = b.getBoundingClientRect().top - g.getBoundingClientRect().top;
      if (Math.abs(d) < 0.5) return;
      const cur = parseFloat(getComputedStyle(col).marginTop) || 0;
      col.style.marginTop = `${(cur + d).toFixed(1)}px`;
    }

    _bind() {
      const root = this.shadowRoot;
      root.addEventListener('click', e => {
        if (e.target === this._r.modal) { this._closeModal(); return; }
        const el = e.target.closest('[data-action]');
        if (!el || el.disabled) return;
        this._action(el.dataset.action, el, e);
      });
      root.addEventListener('input', e => {
        const t = e.target;
        if (t.dataset?.slider) this._sliderInput(t);
        if (t.dataset?.pm) this._pmInput(t);
        if (t.dataset?.sl) this._slCheck();
      });
      root.addEventListener('change', e => {
        const t = e.target;
        if (t.dataset?.slider) this._sliderCommit(t);
        if (t.dataset?.pm) this._pmInput(t);
        if (t.dataset?.action === 'soft') { this._soft = t.checked; this._save('soft', this._soft); }
        if (t.dataset?.cser) this._toggleSeries(t.dataset.cser, t.checked);
        if (t.dataset?.set) this._setChange(t);
        if (t.dataset?.qprof) this._quickProfile(t);
      });
      /* charts page: hover readout, drag-to-zoom, pan, pinch and wheel zoom */
      const cFrac = (svg, x) => {
        const b = svg.getBoundingClientRect(); if (!b.width) return 0;
        /* the plot area is the viewBox minus the axis margins (58 of 960 on each side) */
        return clamp(((x - b.left) / b.width * 960 - 58) / 844, 0, 1);
      };
      root.addEventListener('pointerdown', e => {
        const svg = e.target.closest?.('[data-r="bigChart"]'); if (!svg) return;
        this._cPtrs.set(e.pointerId, e.clientX);
        try { svg.setPointerCapture(e.pointerId); } catch (_) { /* optional */ }
        const f = cFrac(svg, e.clientX);
        if (this._cPtrs.size === 2) {
          const xs = [...this._cPtrs.values()];
          this._cDrag = { pinch: true, d0: Math.abs(xs[0] - xs[1]) || 1, at: cFrac(svg, (xs[0] + xs[1]) / 2), range: this._chartRange(Date.now()) };
          return;
        }
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        const pan = e.shiftKey || (e.pointerType !== 'mouse' && !!this._cView);
        this._cDrag = { pan, f0: f, f1: f, range: this._chartRange(Date.now()) };
        if (e.pointerType !== 'mouse' && !pan) { this._cHover = f; this._drawBig(true); }
      });
      root.addEventListener('pointermove', e => {
        const svg = e.target.closest?.('[data-r="bigChart"]'); if (!svg) return;
        const f = cFrac(svg, e.clientX), d = this._cDrag;
        if (this._cPtrs.has(e.pointerId)) this._cPtrs.set(e.pointerId, e.clientX);
        if (d?.pinch) {
          if (this._cPtrs.size < 2) return;
          const xs = [...this._cPtrs.values()], k = d.d0 / (Math.abs(xs[0] - xs[1]) || 1);
          this._cHover = null; this._zoomChart(k, d.at, d.range); return;
        }
        if (d?.pan) {
          const span = d.range.t1 - d.range.t0;
          this._setView(d.range.t0 - (f - d.f0) * span, d.range.t1 - (f - d.f0) * span);
          this._cHover = null; this._drawBig(true); return;
        }
        /* touch without zoom: the finger is a readout cursor, not a range selection */
        if (d && e.pointerType === 'mouse') d.f1 = f;
        this._cHover = f; this._drawBig(true);
      });
      const cUp = e => {
        if (!this._cPtrs.has(e.pointerId)) return;
        this._cPtrs.delete(e.pointerId);
        const d = this._cDrag; if (!d) return;
        if (d.pinch) { if (!this._cPtrs.size) this._cDrag = null; return; }
        this._cDrag = null;
        if (!d.pan && Math.abs(d.f1 - d.f0) > 0.012) {
          const span = d.range.t1 - d.range.t0, a = Math.min(d.f0, d.f1), b = Math.max(d.f0, d.f1);
          this._setView(d.range.t0 + a * span, d.range.t0 + b * span);
        }
        this._drawBig(true);
      };
      root.addEventListener('pointerup', cUp);
      root.addEventListener('pointercancel', cUp);
      root.addEventListener('pointerleave', e => {
        if (e.target?.dataset?.r === 'bigChart' && this._cHover !== null && !this._cDrag) { this._cHover = null; this._drawBig(true); }
      }, true);
      root.addEventListener('dblclick', e => {
        if (!e.target.closest?.('[data-r="bigChart"]')) return;
        this._cView = null; this._drawBig(true);
      });
      root.addEventListener('wheel', e => {
        const svg = e.target.closest?.('[data-r="bigChart"]'); if (!svg) return;
        e.preventDefault();
        const r = this._chartRange(Date.now()), span = r.t1 - r.t0;
        const horiz = Math.abs(e.deltaX) > Math.abs(e.deltaY);
        if (e.shiftKey || horiz) {
          const dx = (horiz ? e.deltaX : e.deltaY) / 600;
          this._setView(r.t0 + dx * span, r.t1 + dx * span);
          this._drawBig(true); return;
        }
        this._zoomChart(e.deltaY > 0 ? 1.25 : 0.8, cFrac(svg, e.clientX));
      }, { passive: false });
      root.addEventListener('pointerdown', e => { if (e.target.dataset?.slider) this._drag[e.target.dataset.slider] = true; });
      root.addEventListener('pointerup', this._dragEndFn());
      root.addEventListener('pointercancel', this._dragEndFn());
      root.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
          if (this._r.dropPopover?.classList.contains('show')) { this._closeCustomDropdown(); return; }
          if (this._r.modal?.classList.contains('show')) { this._closeModal(); return; }
        }
        if ((e.key === 'Enter' || e.key === ' ') && e.target === this._r.alertHead) { e.preventDefault(); this._setAlertOpen(!this._alertOpen); }
      });
      root.addEventListener('focusin', e => {
        const t = e.target;
        if (t && t.matches && t.matches('.mcard input, .mcard select, .mcard textarea')) {
          setTimeout(() => {
            t.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }, 120);
        }
      });
    }

    /* ---- actions ---- */
    _action(a, el) {
      if (this._ro && !['tab', 'nav', 'modal-close', 'cwin', 'czoom', 'param-info', 'confirm-unlock', 'alert-toggle', 'bat-pick', 'bat-clear', 'bat-show', 'bat-sel'].includes(a)) return undefined; /* read-only: no service calls */
      switch (a) {
        case 'toggle-power': return this._togglePower();
        case 'on': return this._turnOn();
        case 'off': return this._turnOff();
        case 'clear': return this._press('clear_protection');
        case 'prot-fix': return this._showPage('settings');
        case 'slot-edit': return this._openSlotEdit(el.dataset.eid);
        case 'sl-save': return this._slSave();
        case 'prot-reset': return this._askResetProtection();
        case 'toggle_key_lock': return this._toggleKeyLock();
        case 'toggle_auto_on': return this._toggleAutoOn();
        case 'bat-pick': return this._setBattery({ device_id: el.dataset.dev });
        case 'bat-clear': return this._setBattery({ device_id: '' });
        case 'bat-show': return this._setBattery({ show: !this._batCfg().show });
        case 'bat-sel': return this._r.batBody?.querySelector('.bat-sel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        case 'lock': return (this._lockedV || this._lockedA) ? this._showUnlockConfirm('both') : this._toggleLock(true);
        case 'lock_v': return this._lockedV ? this._showUnlockConfirm('v') : this._toggleLockV(true);
        case 'lock_a': return this._lockedA ? this._showUnlockConfirm('a') : this._toggleLockA(true);
        case 'confirm-unlock': {
          const target = el.dataset.target;
          if (target === 'v') this._toggleLockV(false);
          else if (target === 'a') this._toggleLockA(false);
          else this._toggleLock(false);
          this._scheduleAutoLock();
          return this._closeModal();
        }
        case 'param-info': return this._showParamInfo(el.dataset.code, el.dataset.eid);
        case 'xy-info': return this._showXyInfo();
        case 'ss-slot': return this._ssSlotDrop(el);
        case 'ss-save': return this._ssSave();
        case 'to-top': return this._toTop();
        case 'vminus': return this._step('voltage_set', 'v', -1);
        case 'vplus': return this._step('voltage_set', 'v', 1);
        case 'iminus': return this._step('current_set', 'i', -1);
        case 'iplus': return this._step('current_set', 'i', 1);
        case 'preset': return this._preset(Number(el.dataset.preset));
        case 'open-qp-drop': return this._openQuickProfileDropdown(el);
        case 'open-pm-drop': return this._openPmDropdown(el, el.dataset.k);
        case 'open-setting-drop': return this._openSettingDropdown(el);
        case 'close-cpopover': return this._closeCustomDropdown();
        case 'cpop-item': return this._cpopSelectCb ? this._cpopSelectCb(el.dataset.val) : undefined;
        case 'charge': return this._openProfile({ chem: el.dataset.chem });
        case 'alert-toggle': return this._setAlertOpen(!this._alertOpen);
        case 'confirm-ok': { const cb = this._confirmCb; this._closeModal(); return cb ? cb() : undefined; }
        case 'pf-new': return this._openProfile({});
        case 'pf-open': { const pr = this._profiles().find(x => x.id === el.dataset.id); return pr ? this._openProfile(pr) : undefined; }
        case 'pf-del': return this._deleteProfile(el.dataset.id);
        case 'pf-load': return this._loadProfile(el.dataset.id);
        case 'pm-reset': if (this._pm) { delete this._pm.ov[el.dataset.k]; this._pmRefresh(); } return undefined;
        case 'pm-reset-all': if (this._pm) { this._pm.ov = {}; this._pmRefresh(); } return undefined;
        case 'pm-ow-yes': { const pm = this._pm; if (!pm) return undefined; const on = pm.ask === 'on'; pm.ask = null; pm.owOk = true; return this._applyProfile(on); }
        case 'pm-ow-no': if (this._pm) { this._pm.ask = null; this._pmRefresh(); } return undefined;
        case 'pm-save': return this._pmSave();
        case 'tab': return this._setTab(el.dataset.tab);
        case 'nav': return this._nav(el.dataset.go);
        case 'modal-close': return this._closeModal();
        case 'cwin': return this._setWin(Number(el.dataset.win));
        case 'czoom': {
          const z = el.dataset.z;
          if (z === 'in') return this._zoomChart(0.5);
          if (z === 'out') return this._zoomChart(2);
          if (z === 'left' || z === 'right') { const r = this._chartRange(Date.now()), d = (r.t1 - r.t0) * (z === 'left' ? -0.4 : 0.4); this._setView(r.t0 + d, r.t1 + d); return this._drawBig(true); }
          this._cView = null; return this._drawBig(true);
        }
        case 'set-toggle': return this._setToggle(el.dataset.eid);
        case 'set-press': return this._setPress(el.dataset.eid);
        case 'set-step': return this._setStep(el.dataset.eid, Number(el.dataset.dir));
        case 'pm-chem': return this._openProfile({ ...this._pm, chem: el.dataset.chem, cfg: null, target: null, rate: null, ov: {} });
        case 'pm-apply': return this._applyProfile(false);
        case 'pm-apply-on': return this._applyProfile(true);
        default: return undefined;
      }
    }
    _askResetProtection() {
      const s = this._state();
      if (!s.espOnline || !s.fault || !this._btnOk('clear_protection')) return undefined;
      const x = s.prot ? this._stateText(s.prot) : 'FAULT';
      return this._confirmAsk(this._t('confirm_reset_prot_msg', { x }), this._t('reset_prot'), () => {
        const id = this._ent('clear_protection'); if (!id || !this._btnOk('clear_protection')) return undefined;
        return this._call('button', 'press', { entity_id: id }).then(() => this._toast(this._t('set_saved', { x: this._t('reset_prot') })), () => this._toast(this._t('toast_err')));
      }, true, this._t('confirm_reset_prot_title'));
    }
    _press(key) {
      const id = this._ent(key); if (!id || !this._ok(key)) return;
      this._call('button', 'press', { entity_id: id }).catch(() => this._toast(this._t('toast_err')));
    }
    _togglePower() {
      const s = this._state();
      if (s.on) {
        return this._turnOff();
      } else {
        return this._turnOn();
      }
    }

    _turnOn() {
      const s = this._state();
      // The card writes to the ESPHome output switch. PSU Modbus telemetry may be offline
      // while the ESP remains reachable, so do not block power-on on s.online alone.
      if (!s.espOnline) return this._toast(this._t('toast_offline'));
      if (s.fault) return this._toast(this._t('toast_fault'));
      if (this._profile) {
        this._toggleLock(true);
        if (this._ok('key_lock')) {
          this._call('switch', 'turn_on', { entity_id: this._ent('key_lock') }).catch(() => {});
        }
      }
      const soft = this._ok('soft_start_on') ? !['Вимкнено', 'off', 'unknown', 'unavailable'].includes(String(this._raw('soft_start_on'))) : this._soft;
      if (soft && this._ok('soft_start')) return this._press('soft_start');
      const id = this._ent('output'); if (!id) return;
      return this._call('switch', 'turn_on', { entity_id: id }).catch(() => this._toast(this._t('toast_err')));
    }
    _turnOff() {
      const id = this._ent('output'); if (!id) return;
      return this._call('switch', 'turn_off', { entity_id: id }).catch(() => this._toast(this._t('toast_err')));
    }
    _toggleLockV(force) {
      if (typeof force === 'boolean' && force === this._lockedV) return;
      this._lockedV = typeof force === 'boolean' ? force : !this._lockedV;
      this._save('lock_v', this._lockedV);
      this._log(this._t(this._lockedV ? 'ev_lock_v_on' : 'ev_lock_v_off'));
      if (!this._lockedV) this._scheduleAutoLock();
      else if (this._lockedA && this._autoLockTimer) { clearTimeout(this._autoLockTimer); this._autoLockTimer = null; }
      this._update();
    }
    _toggleLockA(force) {
      if (typeof force === 'boolean' && force === this._lockedA) return;
      this._lockedA = typeof force === 'boolean' ? force : !this._lockedA;
      this._save('lock_a', this._lockedA);
      this._log(this._t(this._lockedA ? 'ev_lock_a_on' : 'ev_lock_a_off'));
      if (!this._lockedA) this._scheduleAutoLock();
      else if (this._lockedV && this._autoLockTimer) { clearTimeout(this._autoLockTimer); this._autoLockTimer = null; }
      this._update();
    }
    _toggleLock(force) {
      const target = typeof force === 'boolean' ? force : (!this._lockedV || !this._lockedA);
      this._toggleLockV(target);
      this._toggleLockA(target);
      if (!target) this._scheduleAutoLock();
      else if (this._autoLockTimer) { clearTimeout(this._autoLockTimer); this._autoLockTimer = null; }
    }
    _toggleKeyLock(force) {
      const id = this._ent('key_lock');
      const isModuleLocked = this._moduleLocked();
      const target = typeof force === 'boolean' ? force : !isModuleLocked;
      if (!target) {
        const msg = this._t('confirm_unlock_module_msg');
        const btn = this._t('confirm_unlock_btn');
        return this._confirmAsk(msg, btn, () => {
          /* physical PSU buttons only: the card V/A sliders keep their own lock */
          if (id && this._ok('key_lock')) {
            this._call('switch', 'turn_off', { entity_id: id }).catch(() => this._toast(this._t('toast_err')));
          } else this._keyLockedLocal = false;
          this._toast(this._t('toast_module_unlocked'));
          this._update();
        }, false);
      } else {
        /* "Buttons" controls only the physical PSU buttons; the card V/A sliders lock on their own */
        if (id && this._ok('key_lock')) {
          this._call('switch', 'turn_on', { entity_id: id }).catch(() => this._toast(this._t('toast_err')));
        } else this._keyLockedLocal = true;
        this._toast(this._t('toast_module_locked'));
        this._update();
      }
    }
    /* "Auto": with current firmware the ESP "Auto restart" switch (output back on after a delay once
       input power returns, only if it was on when power was lost); older firmware falls back to the
       PSU's own Power-on output. Turning it on asks for confirmation. */
    _autoKey() { return this._ok('auto_restart') ? 'auto_restart' : 'power_on_output'; }
    _autoDelay() { const d = this._n('auto_restart_delay'); return Number.isFinite(d) ? String(Math.round(d)) : '5'; }
    _autoT(k) { return this._autoKey() === 'auto_restart' ? this._t(k + '_esp', { x: this._autoDelay() }) : this._t(k); }
    _autoOn() { return this._raw(this._autoKey()) === 'on'; }
    _toggleAutoOn() {
      const key = this._autoKey();
      const id = this._ent(key);
      if (!id || !this._ok(key)) return this._toast(this._t('auto_na'));
      if (this._autoOn()) {
        this._call('switch', 'turn_off', { entity_id: id }).then(() => this._toast(this._t('toast_auto_off'))).catch(() => this._toast(this._t('toast_err')));
        return undefined;
      }
      return this._confirmAsk(this._autoT('confirm_auto_msg'), this._t('confirm_auto_btn'), () => {
        this._call('switch', 'turn_on', { entity_id: id }).then(() => this._toast(this._t('toast_auto_on'))).catch(() => this._toast(this._t('toast_err')));
      }, false);
    }
    _updateAutoOn() {
      const el = this._r.autoCell;
      if (!el) return;
      const ok = this._ok(this._autoKey());
      const on = ok && this._autoOn();
      const wait = on && this._autoKey() === 'auto_restart' && this._raw('auto_pending') === 'on';
      el.classList.toggle('on', on);
      el.classList.toggle('wait', wait);
      el.classList.toggle('na', !ok);
      this._setAttr(el, 'aria-pressed', on ? 'true' : 'false');
      let title = !ok ? this._t('auto_na') : this._autoT(on ? 'auto_title_on' : 'auto_title_off');
      if (wait) title += ' ' + this._t('auto_wait_esp', { x: this._autoDelay() });
      if (el.title !== title) el.title = title;
    }
    _moduleLocked() {
      return this._ok('key_lock') ? (this._raw('key_lock') === 'on') : this._keyLockedLocal !== false;
    }
    _updateKeyLock(s) {
      const btn = this._r.keyLockBtn;
      if (!btn) return;
      const isModuleLocked = this._moduleLocked();
      btn.classList.toggle('locked', !!isModuleLocked);
      const title = this._t(isModuleLocked ? 'key_lock_title_on' : 'key_lock_title_off');
      this._prop(btn, 'title', title);
      this._setAttr(btn, 'aria-label', title);
      if (this._keyLockIcoSig !== isModuleLocked) {
        this._keyLockIcoSig = isModuleLocked;
        const icoEl = this._r.keyLockIco || btn.querySelector('.keylock-ico');
        if (icoEl) icoEl.innerHTML = isModuleLocked ? ICON.lock : ICON.unlock;
      }
    }
    _guard(kind) {
      const s = this._state();
      const isLocked = (kind === 'i' || kind === 'a') ? this._lockedA : kind === 'v' ? this._lockedV : (this._lockedV || this._lockedA);
      if (isLocked) {
        const msg = (kind === 'i' || kind === 'a') ? this._t('toast_locked_a') : kind === 'v' ? this._t('toast_locked_v') : this._t('toast_locked');
        this._toast(msg);
        return false;
      }
      if (!s.espOnline) { this._toast(this._t('toast_offline')); return false; }
      return true;
    }
    _step(key, kind, dir) {
      if (!this._guard(kind)) return;
      const step = kind === 'v' ? 0.1 : 0.05;
      const max = this._setpointMax(kind);
      const cur = Number(this._q?.[kind]?.value ?? this._drag[`val${kind}`] ?? this._n(key));
      if (!Number.isFinite(cur)) return;
      let next;
      if (kind === 'v') {
        next = clamp(Math.round((cur + dir * step) * 10) / 10, 0, max);
        next = Number(next.toFixed(1));
      } else {
        next = clamp(Math.round((cur + dir * step) * 20) / 20, 0, max);
        next = Number(next.toFixed(2));
      }
      this._scheduleAutoLock();
      this._queueSet(kind, next, STEP_SEND_MS, STEP_MAX_WAIT_MS);
    }
    /* Main V/I controls do not write on every tap or slider move: the requested value is shown at
       once and sent to the PSU as one command when the user pauses (fewer Modbus writes, no queue
       of stale values, no Auto OVP write per tap). */
    _queueSet(kind, value, delay, maxWait) {
      const q = this._q || (this._q = {});
      const now = Date.now();
      const e = q[kind] || (q[kind] = { first: now });
      e.value = value;
      clearTimeout(e.timer);
      const wait = maxWait ? Math.max(0, Math.min(delay, e.first + maxWait - now)) : delay;
      e.timer = setTimeout(() => this._flushSet(kind), wait);
      this._showSet(kind, value);
    }
    _flushSet(kind, now) {
      const e = this._q?.[kind]; if (!e) return;
      clearTimeout(e.timer);
      if (!now && this._drag[kind]) { e.timer = setTimeout(() => this._flushSet(kind), SLIDER_SEND_MS); return; } /* still dragging */
      delete this._q[kind];
      this._hold[kind] = Date.now();
      if (!this._guard(kind)) { if (this._update) this._update(true); return; }
      this._setNumber(kind === 'v' ? 'voltage_set' : 'current_set', e.value).catch(() => this._toast(this._t('toast_err')));
    }
    _cancelQueued() {
      for (const k of ['v', 'i']) { const e = this._q?.[k]; if (e) { clearTimeout(e.timer); delete this._q[k]; } }
    }
    _showSet(kind, v) {
      const r = this._r || {};
      const sl = r[kind === 'v' ? 'vSlider' : 'aSlider'];
      const dec = kind === 'v' ? 1 : 2;
      if (sl) {
        const max = Number(sl.max) || this._setpointMax(kind);
        if (!this._drag[kind]) this._prop(sl, 'value', v.toFixed(dec));
        this._css(sl, '--p', `${clamp(v / max * 100, 0, 100)}%`);
      }
      this._txt(r[kind === 'v' ? 'vVal' : 'aVal'], `${v.toFixed(dec)} ${this._t(kind === 'v' ? 'v' : 'a')}`);
    }
    _sliderInput(el) {
      const kind = el.dataset.slider;
      if (kind === 'v' ? this._lockedV : this._lockedA) {
        const cur = Number(this._drag[`val${kind}`] ?? this._n(kind === 'v' ? 'voltage_set' : 'current_set'));
        if (Number.isFinite(cur)) el.value = cur.toFixed(kind === 'v' ? 1 : 2);
        this._guard(kind);
        return;
      }
      let v = Number(el.value);
      if (kind === 'v') {
        v = clamp(Math.round(v * 10) / 10, 0, this._setpointMax(kind));
        el.value = v.toFixed(1);
      } else {
        v = clamp(Math.round(v * 20) / 20, 0, this._setpointMax(kind));
        el.value = v.toFixed(2);
      }
      this._drag[`val${kind}`] = v;
      const max = Number(el.max) || (kind === 'v' ? 24 : 20);
      el.style.setProperty('--p', `${clamp(v / max * 100, 0, 100)}%`);
      this._scheduleAutoLock();
      this._txt(this._r[kind === 'v' ? 'vVal' : 'aVal'], `${v.toFixed(kind === 'v' ? 1 : 2)} ${this._t(kind === 'v' ? 'v' : 'a')}`);
    }
    _sliderCommit(el) {
      const kind = el.dataset.slider;
      const key = kind === 'v' ? 'voltage_set' : 'current_set';
      let val = Number(el.value);
      if (kind === 'v') {
        val = clamp(Math.round(val * 10) / 10, 0, this._setpointMax(kind));
      } else {
        val = clamp(Math.round(val * 20) / 20, 0, this._setpointMax(kind));
      }
      this._scheduleAutoLock();
      delete this._drag[`val${kind}`]; this._drag[kind] = false; this._hold[kind] = Date.now();
      if (!Number.isFinite(val) || !this._ent(key)) return;
      if (!this._guard(kind)) { this._cancelQueued(); this._update(true); return; }
      this._queueSet(kind, val, SLIDER_SEND_MS);
    }
    async _preset(n) {
      if (!this._guard('v') || !this._guard('i')) return;
      this._scheduleAutoLock();
      const x = (this._cfg.presets || DEFAULT_PRESETS)[n]; if (!x) return;
      this._cancelQueued();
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
      return this._showPage(go);
    }
    _showPage(page) {
      this._r.toTop?.classList.remove('show'); this._scrollY = 0;
      this._page = ['home', 'charts', 'profiles', 'settings', 'battery'].includes(page) ? page : 'home';
      if (this._page === 'profiles') this._ensureProfiles(true);
      this.shadowRoot.querySelectorAll('.page').forEach(el => el.classList.toggle('act', el.dataset.page === this._page));
      this.shadowRoot.querySelectorAll('.nav button, .mnav button').forEach(b => b.classList.toggle('active', b.dataset.go === this._page));
      if (this._page === 'charts') { this._renderSeriesPicker(); this._loadChartHistory(); this._drawBig(true); }
      if (this._page === 'settings') { this._setSig = ''; this._updateSettings(); }
      if (this._page === 'profiles') { this._profSig = ''; this._renderProfiles(); }
      if (this._page === 'battery') { this._batSig = ''; this._watch = null; this._renderBattery(); }
      if (this._page === 'home') { this._drawChart(true); requestAnimationFrame(() => this._alignTop()); }
      this._pageMax = 0; this._fitFn?.();
    }

    /* transitions: events, auto-lock, charging session.
       While the ESP is offline the output state is unknown, not "off": the last known
       output/protection state is kept, so a link drop neither ends a charging session
       nor drops the active profile; it is re-evaluated once the ESP is back. */
    _trackTransitions(s) {
      const t = k => this._t(k), prev = this._prev;
      this._prev = {
        on: s.espOnline ? s.on : (prev ? prev.on : false), online: s.online,
        prot: s.espOnline ? s.prot : (prev ? prev.prot : null), fault: s.espOnline ? s.fault : !!prev?.fault
      };
      if (!prev) return;
      if (s.espOnline && prev.on !== s.on) {
        this._log(t(s.on ? 'ev_on' : 'ev_off'));
        if (s.on) {
          if (this._cfg.auto_lock !== false && (!this._lockedV || !this._lockedA)) this._toggleLock(true);
          if (this._profile) {
            this._toggleLock(true);
            if (this._ok('key_lock')) {
              this._call('switch', 'turn_on', { entity_id: this._ent('key_lock') }).catch(() => {});
            }
            if (!this._profile.started) { this._profile.started = Date.now(); this._save('profile', this._profile); }
          }
        } else if (this._profile?.started) {
          this._log(t('ev_charge_end')); this._profile = null; this._save('profile', null);
        }
      }
      if (prev.online !== s.online) this._log(t(s.online ? 'ev_link_ok' : 'ev_link_lost'), s.online ? '' : 'bad');
      if (s.espOnline && prev.prot !== s.prot && s.protKnown) {
        if (s.fault) this._log(t('ev_fault', { x: this._stateText(s.prot) }), 'bad');
        else if (prev.fault) this._log(t('ev_clear'));
      }
    }

    /* ---- main update ---- */
    _update(force) {
      if (!this._built || !this._hass) return;
      const r = this._r, t = k => this._t(k), s = this._state();
      const presets = this._cfg.presets || DEFAULT_PRESETS;
      const maxV = this._setpointMax('v'), maxI = this._setpointMax('i');
      /* short ESP link drop: keep the last values (dimmed, controls blocked) for offline_grace seconds
         instead of blanking the whole card; after that the usual offline placeholders are shown */
      const tNow = Date.now(), grace = clamp(Number(this._cfg.offline_grace ?? 20), 0, 300) * 1000;
      if (s.espOnline) { this._seenOnline = true; this._offSince = 0; }
      else if (this._seenOnline && !this._offSince) this._offSince = tNow;
      const stale = !s.espOnline && this._seenOnline && grace > 0 && tNow - this._offSince < grace;
      if (this._stale !== stale) { this._stale = stale; r.shell.classList.toggle('stale', stale); }
      if (stale) {
        r.espBadge.classList.add('off'); this._prop(r.espBadge, 'title', t('esp_off'));
        return;
      }
      this._trackTransitions(s);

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
      (r.wrap || (r.wrap = this.shadowRoot.querySelector('.wrap')))?.classList.toggle('is-on', s.on);
      if (r.ctlV) r.ctlV.classList.toggle('locked', this._lockedV);
      if (r.ctlA) r.ctlA.classList.toggle('locked', this._lockedA);

      /* header: ESP32 badge with network icon */
      r.espBadge.classList.toggle('off', !s.espOnline);
      this._prop(r.espBadge, 'title', t(s.espOnline ? 'esp_on' : 'esp_off'));
      if (r.srcBadge) {
        r.srcBadge.classList.toggle('off', !s.espOnline);
        if (!s.espOnline) {
          if (r.srcLbl) this._txt(r.srcLbl, '—');
          this._html(r.srcIco, ICON.plug);
          this._cls(r.srcBadge, 'srcb off');
          this._prop(r.srcBadge, 'title', t('src_offline'));
        } else {
          /* the XY6020L is powered only from the mains PSU: online means mains is present */
          if (r.srcLbl) this._txt(r.srcLbl, t('src_mains'));
          this._html(r.srcIco, ICON.plug);
          this._cls(r.srcBadge, 'srcb mains');
          this._prop(r.srcBadge, 'title', `${t('src_title')}: ${t('src_mains')}`);
        }
      }
      const fanState = this._raw('fan');
      this._txt(r.fanLbl, fanState ? fanState : t('auto'));
      if (r.lockVBtn) {
        r.lockVBtn.classList.toggle('unlocked', !this._lockedV);
        const lockVHtml = `${this._lockedV ? ICON.lock : ICON.unlock}<span class="lockb-lbl"><span class="lockb-unit">V</span><span class="lockb-txt"> ${esc(t(this._lockedV ? 'lock_on' : 'lock_off'))}</span></span>`;
        this._html(r.lockVBtn, lockVHtml);
        this._prop(r.lockVBtn, 'title', t(this._lockedV ? 'lock_v_title_on' : 'lock_v_title_off'));
      }
      if (r.lockABtn) {
        r.lockABtn.classList.toggle('unlocked', !this._lockedA);
        const lockAHtml = `${this._lockedA ? ICON.lock : ICON.unlock}<span class="lockb-lbl"><span class="lockb-unit">A</span><span class="lockb-txt"> ${esc(t(this._lockedA ? 'lock_on' : 'lock_off'))}</span></span>`;
        this._html(r.lockABtn, lockAHtml);
        this._prop(r.lockABtn, 'title', t(this._lockedA ? 'lock_a_title_on' : 'lock_a_title_off'));
      }
      const spd = !Number.isFinite(s.temp) || s.temp < 35 ? 4 : s.temp < 50 ? 2 : 1;
      this._css(r.fanRot, '--fs', `${spd}s`);

      /* Active profile resolution */
      const matchProf = this._matchedProfile();
      const activeProf = matchProf ? this._profile : null;
      const fwProg = this._ok('act_prog') ? String(this._raw('act_prog') || '').trim() : '';
      const profSlot = matchProf ? matchProf.slot : (/^M\d$/.test(fwProg) ? fwProg : '');
      const profName = matchProf ? matchProf.name : '';

      /* PSU display + gauges */
      updatePsu3D(this.shadowRoot, {
        v: s.v,  // Measured live voltage on PSU terminals
        i: s.i,  // Measured live current on PSU terminals
        p: s.p,  // Measured live power on PSU terminals
        espOnline: s.espOnline,
        mode: !s.on ? '' : /^CC/i.test(String(this._raw('mode') || '')) ? 'cc' : /^CV/i.test(String(this._raw('mode') || '')) ? 'cv' : 'cv',
        on: s.on,
        profileSlot: profSlot,
        keyLocked: this._moduleLocked(),
        lockTitle: this._t(this._moduleLocked() ? 'key_lock_title_on' : 'key_lock_title_off'),
        battery: this._batOverlay()
      });

      if (r.psuProfText) {
        const txt = matchProf ? `${profSlot}${profName ? ` · ${profName}` : ''}` : (profSlot && profSlot !== 'M0' ? profSlot : this._t(this._profiles().length ? 'qp_manual' : 'qp_none'));
        this._txt(r.psuProfText, txt);
      }
      this._updateKeyLock(s);
      this._updateAutoOn();

      /* Live temperatures under PSU */
      const tempPsu = this._n('temperature');
      const tempEsp = s.espOnline ? this._n('temp_esp') : NaN;
      if (r.psuTempVal) {
        this._txt(r.psuTempVal, Number.isFinite(tempPsu) ? tempPsu.toFixed(1) : '—');
        r.psuTempVal.closest('.temp-mini-cell')?.classList.toggle('warn', Number.isFinite(tempPsu) && tempPsu >= 55);
        r.psuTempVal.closest('.temp-mini-cell')?.classList.toggle('hot', Number.isFinite(tempPsu) && tempPsu >= 65);
      }
      if (r.espTempVal) {
        this._txt(r.espTempVal, s.espOnline && Number.isFinite(tempEsp) ? tempEsp.toFixed(1) : '—');
        r.espTempVal.closest('.temp-mini-cell')?.classList.toggle('warn', s.espOnline && Number.isFinite(tempEsp) && tempEsp >= 65);
        r.espTempVal.closest('.temp-mini-cell')?.classList.toggle('hot', s.espOnline && Number.isFinite(tempEsp) && tempEsp >= 75);
      }
      this._txt(r.gvNum, s.espOnline ? this._f(s.v, 2) : '—');
      this._txt(r.gaNum, s.espOnline ? this._f(s.i, 2) : '—');
      this._txt(r.gvSet, s.espOnline && Number.isFinite(s.vs) ? `${t('set')}: ${this._f(s.vs, 2)} ${t('v')}` : '—');
      this._txt(r.gaSet, s.espOnline && Number.isFinite(s.is) ? `${t('set')}: ${this._f(s.is, 2)} ${t('a')}` : '—');
      this._arc(r.gvArc, s.espOnline ? s.v / maxV : 0);
      this._arc(r.gaArc, s.espOnline ? s.i / maxI : 0);
      /* what the PSU is regulating right now: CV (voltage) or CC (current) */
      const modeRaw = String(this._raw('mode') || '');
      const mode = !s.on ? 'off' : /^CC/i.test(modeRaw) ? 'cc' : /^CV/i.test(modeRaw) ? 'cv' : '';
      if (r.gMode) {
        if (!s.espOnline) {
          const html = `<span class="dot"></span>—`;
          this._html(r.gMode, html);
          this._cls(r.gMode, 'gmode off');
        } else {
          const html = mode ? `<span class="dot"></span>${esc(t('reg_' + mode))}` : '';
          this._html(r.gMode, html);
          this._cls(r.gMode, `gmode ${mode}`);
        }
      }
      r.gvSet?.classList.toggle('reg', mode === 'cv');
      r.gaSet?.classList.toggle('reg', mode === 'cc');

      /* charge counter (Ah) in the info row under the PSU */
      const ah = s.espOnline ? this._n('session_ah') : NaN;
      if (r.ahVal) this._txt(r.ahVal, Number.isFinite(ah) ? ah.toFixed(2) : '—');

      /* input voltage, output on-time and load */
      if (!s.espOnline) {
        this._txt(r.vinVal, '—');
        this._txt(r.onTimeVal, '—');
      } else {
        const vin = this._n('vin');
        this._txt(r.vinVal, Number.isFinite(vin) ? vin.toFixed(2) : '—');
        const lvpN = this._n('lvp');
        r.vinCell?.classList.toggle('hot', Number.isFinite(vin) && Number.isFinite(lvpN) && lvpN > 0 && vin <= lvpN + 0.3);
        const onRaw = this._raw('on_time');
        this._txt(r.onTimeVal, onRaw !== null ? onRaw : (s.on ? '—' : t('ontime_off')));
      }

      /* controls */
      for (const [kind, key, max, step, dec, valEl, sl, m, p, u] of [
        ['v', 'voltage_set', maxV, 0.1, 1, r.vVal, r.vSlider, r.vm, r.vp, t('v')],
        ['i', 'current_set', maxI, 0.05, 2, r.aVal, r.aSlider, r.im, r.ip, t('a')]]) {
        const dis = (kind === 'v' ? this._lockedV : this._lockedA) || !s.espOnline;
        const val = s[kind === 'v' ? 'vs' : 'is'];
        this._prop(sl, 'max', String(max)); this._prop(sl, 'step', String(step));
        this._prop(sl, 'disabled', dis); this._prop(m, 'disabled', dis); this._prop(p, 'disabled', dis);
        if (!this._drag[kind] && this._drag[`val${kind}`] === undefined && !this._q?.[kind] && Date.now() - (this._hold[kind] || 0) > 1500) {
          if (!s.espOnline) {
            this._prop(sl, 'value', '0');
            this._css(sl, '--p', '0%');
            this._txt(valEl, '—');
          } else {
            let shown = Number.isFinite(val) ? val : 0;
            if (kind === 'v') shown = clamp(Math.round(shown * 10) / 10, 0, max);
            else shown = clamp(Math.round(shown * 20) / 20, 0, max);
            if (Number(sl.value) !== shown || force) sl.value = String(shown);
            this._css(sl, '--p', `${clamp(shown / max * 100, 0, 100)}%`);
            this._txt(valEl, `${shown.toFixed(dec)} ${u}`);
          }
        }
      }
      /* Realistic single power pushbutton with backlight */
      if (r.pwrToggleBtn) {
        r.pwrToggleBtn.classList.toggle('is-on', s.on);
        this._prop(r.pwrToggleBtn, 'disabled', !s.on && (!s.espOnline || s.fault));
        const lbl = s.on ? t('off_btn') : t('on_btn');
        if (r.pwrToggleBtn.title !== lbl) { r.pwrToggleBtn.title = lbl; r.pwrToggleBtn.setAttribute('aria-label', lbl); }
      }
      if (r.pwrStatusText) {
        this._txt(r.pwrStatusText, !s.espOnline ? '—' : (s.on ? t('psu_is_on') : t('psu_is_off')));
        this._cls(r.pwrStatusText, `pwr-status-text ${!s.espOnline ? 'offline' : (s.on ? 'is-on' : 'is-off')}`);
      }
      this._prop(r.onBtn, 'disabled', s.on || !s.espOnline || s.fault);
      this._prop(r.offBtn, 'disabled', !s.on);
      this._prop(r.softChk, 'checked', this._soft); this._prop(r.softChk, 'disabled', !this._ok("soft_start"));
      this.shadowRoot.querySelectorAll('.pre').forEach(b => {
        const x = presets[Number(b.dataset.preset)];
        b.classList.toggle('act', !!x && Math.abs(s.vs - x.voltage) < 0.005 && Math.abs(s.is - x.currentValue) < 0.005);
        this._prop(b, 'disabled', this._lockedV || this._lockedA || !s.espOnline);
      });

      this._updateQuickProfiles(s);
      this._updateAlerts(s); this._updateProtections(s);
      this._sampleSeries(now);
      if (this._page === 'home') { this._drawChart(); if (this._tab === 'stats') this._drawStats(); }
      if (this._page === 'charts') this._drawBig();
      if (this._page === 'settings') this._updateSettings();
      if (this._page === 'profiles') this._renderProfiles();
      if (this._page === 'battery') this._renderBattery();
      if (this._pm) this._pmRefresh();
    }

    _arc(el, f) {
      if (!el) return;
      const v = clamp(Number.isFinite(f) ? f : 0, 0, 1) * ARC_LEN;
      this._setAttr(el, 'stroke-dasharray', `${v.toFixed(1)} 1000`); this._css(el, 'opacity', v > 1 ? '1' : '0');
    }

    _updateAlerts(s) {
      const r = this._r; let msg = '', more = '', warn = false, btn = false, fix = false;
      const otp = this._n('otp');
      if (!s.online) {
        msg = this._t(s.espOnline ? 'alert_modbus_s' : 'alert_offline_s');
        more = this._t(s.espOnline ? 'alert_modbus_d' : 'alert_offline_d');
      }
      else if (s.fault) { msg = this._t('alert_fault', { x: this._stateText(s.prot) }); more = this._t('alert_fault_d', { x: this._stateText(s.prot) }); btn = this._ok('clear_protection'); }
      else if (this._raw('input_ov') === 'on') {
        const vin = this._n('vin'), mx = this._n('input_max');
        msg = this._t('alert_inov_s');
        more = this._t('alert_inov_d', { x: Number.isFinite(vin) ? vin.toFixed(1) : '—', y: Number.isFinite(mx) ? mx.toFixed(1) : '—' });
        btn = this._ok('clear_protection');
      }
      else if (this._raw('input_lost') === 'on') {
        const auto = this._ok('auto_restart') && this._raw('auto_restart') === 'on';
        msg = this._t('alert_inlost_s');
        more = this._t('alert_inlost_d', { x: this._t(auto ? 'alert_inlost_auto' : 'alert_inlost_manual', { x: this._autoDelay() }) });
      }
      else if (this._protWarn()) {
        msg = this._t('pw_s'); more = this._t('pw_d', { x: this._protWarn() }); warn = true; fix = true;
      }
      else if (Number.isFinite(s.temp) && Number.isFinite(otp) && s.temp >= otp - 10) {
        msg = this._t('alert_hot_s', { x: s.temp.toFixed(0) }); more = this._t('alert_hot_d', { x: s.temp.toFixed(0) }); warn = true;
      }
      if (!msg && this._alertOpen) this._setAlertOpen(false);
      r.alert.classList.toggle('show', !!msg); r.alert.classList.toggle('warn', warn);
      /* the status line takes the place of the profile caption under the PSU picture */
      r.psuProfCaption?.classList.toggle('hidden', !!msg);
      this._txt(r.alertTxt, msg); this._txt(r.alertMore, more); this._css(r.alertBtn, 'display', btn ? '' : 'none');
      this._css(r.alertFix, 'display', fix ? '' : 'none');
    }
    /* text of the firmware protection check, '' when everything is fine or unknown */
    _protWarn() {
      if (!this._ok('prot_warn')) return '';
      const v = String(this._raw('prot_warn') || '').trim();
      return !v || v === 'Норма' || v === 'Normal' ? '' : v;
    }
    /* program M1–M9 data published by the firmware: "v=..;i=..;..." */
    _slotData(id) {
      const st = this._hass?.states?.[id]; if (!st || BAD_STATES.includes(String(st.state).toLowerCase())) return null;
      const o = {}; String(st.state).split(';').forEach(x => { const [k, v] = x.split('='); if (k && v !== undefined && v !== '' && Number.isFinite(Number(v))) o[k.trim()] = Number(v); });
      return 'v' in o && 'i' in o ? o : null;
    }
    _slotIssues(d) {
      if (!d) return [];
      const out = [];
      if (d.i > 0 && d.ocp < d.i - 0.005) out.push(`OCP ${d.ocp} A < I set ${d.i} A`);
      if (d.v > 0 && d.ovp < d.v - 0.005) out.push(`OVP ${d.ovp} V < V set ${d.v} V`);
      if (d.opp > 0 && d.v * d.i > d.opp + 0.5) out.push(`OPP ${d.opp} W < V×I ${Math.round(d.v * d.i)} W`);
      return out;
    }
    _slotSummary(d) {
      if (!d) return this._t('sl_empty');
      const f = (x, n = 2) => Number.isFinite(x) ? String(+x.toFixed(n)) : '—';
      return `${f(d.v)} V · ${f(d.i)} A · OVP ${f(d.ovp)} · OCP ${f(d.ocp)} · OPP ${f(d.opp, 0)} W`;
    }
    _slotChips(d) {
      if (!d) return `<span class="spc empty">${esc(this._t('sl_empty'))}</span>`;
      const f = (x, n = 2) => Number.isFinite(x) ? String(+x.toFixed(n)) : '—';
      const c = (k, v, u) => `<span class="spc"><em>${k}</em>${v}${u ? ` ${u}` : ''}</span>`;
      return c('V', f(d.v), 'V') + c('I', f(d.i), 'A') + c('OVP', f(d.ovp), 'V') + c('OCP', f(d.ocp), 'A') + c('OPP', f(d.opp, 0), 'W');
    }
    _writeSlotService() {
      const sv = this._hass?.services?.esphome || {};
      const want = `${String(this._cfg.device || 'xy6020l').toLowerCase()}_write_slot`;
      if (sv[want]) return want;
      return Object.keys(sv).find(k => /_write_slot$/.test(k)) || '';
    }
    _openSlotEdit(id) {
      const m = /program m(\d)/i.exec(String(this._hass?.states?.[id]?.attributes?.friendly_name || id)) || /_m(\d)$/.exec(id);
      const slot = m ? Number(m[1]) : 0; if (!(slot >= 1 && slot <= 9)) return;
      const t = (k, p) => this._t(k, p), d = this._slotData(id) || {};
      const F = [['v', 'sl_v', 'V', 0.01, 0, 24], ['i', 'sl_i', 'A', 0.01, 0, 20], ['lvp', 'sl_lvp', 'V', 0.01, 0, 70], ['ovp', 'sl_ovp', 'V', 0.01, 0, 62],
        ['ocp', 'sl_ocp', 'A', 0.01, 0, 21], ['opp', 'sl_opp', 'W', 1, 0, 480], ['ohp_h', 'sl_ohp_h', t('bat_h'), 1, 0, 99], ['ohp_m', 'sl_ohp_m', t('bat_min'), 1, 0, 59],
        ['oah', 'sl_oah', 'Ah', 0.001, 0, 9999], ['owh', 'sl_owh', 'Wh', 0.01, 0, 4200000], ['otp', 'sl_otp', '°C', 1, 0, 110]];
      this._sl = { slot, id, F };
      const x = `M${slot}`;
      this._r.modal.innerHTML = `<div class="mcard" role="document">
        <div class="mhead"><h3>${esc(t('sl_title', { x }))}</h3><button class="x" data-action="modal-close" aria-label="${esc(t('cancel'))}">✕</button></div>
        <p class="phint">${esc(t('sl_hint'))}</p>
        <div class="fields sl-fields">${F.map(([k, l, u, st, mn, mx]) => `<label>${esc(t(l))}<span class="sl-in"><input type="number" data-sl="${k}" min="${mn}" max="${mx}" step="${st}" inputmode="decimal" value="${Number.isFinite(d[k]) ? d[k] : ''}"><small>${esc(u)}</small></span></label>`).join('')}</div>
        <p class="phint sl-bad" data-r="slBad"></p>
        <div class="mfoot" style="justify-content:flex-end; gap:10px;"><button data-action="modal-close">${esc(t('cancel'))}</button>
          <button class="primary" data-action="sl-save">${esc(t('sl_save', { x }))}</button></div></div>`;
      this._showModal();
      this._slCheck();
    }
    _slRead() {
      const o = {}; this._r.modal?.querySelectorAll('[data-sl]').forEach(el => { o[el.dataset.sl] = Number(el.value); });
      return o;
    }
    _slCheck() {
      const el = this._r.modal?.querySelector('[data-r="slBad"]'); if (!el || !this._sl) return;
      const bad = this._slotIssues(this._slRead());
      el.textContent = bad.length ? this._t('sl_bad', { x: bad.join('; ') }) : '';
    }
    async _slSave() {
      const sl = this._sl; if (!sl || sl.busy) return;
      const t = (k, p) => this._t(k, p), x = `M${sl.slot}`;
      const svc = this._writeSlotService(); if (!svc) return this._toast(t('sl_no_action'));
      const d = this._slRead(), data = { slot: sl.slot };
      for (const [k, , , , mn, mx] of sl.F) {
        const n = d[k];
        if (!Number.isFinite(n)) return this._toast(t('sl_fail', { x }));
        const key = { v: 'v_set', i: 'i_set' }[k] || k;
        data[key] = ['ohp_h', 'ohp_m', 'otp'].includes(k) ? Math.round(clamp(n, mn, mx)) : clamp(n, mn, mx);
      }
      sl.busy = true;
      try {
        await this._call('esphome', svc, data);
        this._log(t('sl_done', { x })); this._toast(t('sl_done', { x }));
        this._closeModal(); this._sl = null;
      } catch (e) { sl.busy = false; this._toast(t('sl_fail', { x })); }
    }
    _setAlertOpen(open) {
      this._alertOpen = !!open;
      this._r.alert?.classList.toggle('open', this._alertOpen);
      this._r.alertHead?.setAttribute('aria-expanded', String(this._alertOpen));
    }


    _updateProtections(s) {
      const r = this._r, f1 = (n, d = 1) => Number.isFinite(n) ? n.toFixed(d) : '—';
      this._prop(r.protResetBtn, 'hidden', !(s.espOnline && s.fault && this._btnOk('clear_protection')) || !!this._ro);
      if (!s.espOnline) {
        for (const el of [r.pvOvp, r.pvOcp, r.pvOpp, r.pvOtp, r.pvLvp, r.pvOhp]) { if (el) this._txt(el, '—'); }
        for (const el of [r.pcOvp, r.pcOcp, r.pcOpp, r.pcOtp, r.pcLvp, r.pcOhp]) { if (el) this._txt(el, ''); }
        if (r.protCardStatus) { this._cls(r.protCardStatus, 'prot-card-status off'); this._txt(r.protCardStatus, '—'); }
        return;
      }
      const ovp = this._n('ovp'), ocp = this._n('ocp'), opp = this._n('opp'), otp = this._n('otp'), lvp = this._n('lvp');
      const prot = (s.prot || '').toUpperCase();

      if (r.pvOvp) this._txt(r.pvOvp, Number.isFinite(ovp) ? `${f1(ovp, 1)} V` : '—');
      if (r.pvOcp) this._txt(r.pvOcp, Number.isFinite(ocp) ? `${f1(ocp, 2)} A` : '—');
      if (r.pvOpp) this._txt(r.pvOpp, Number.isFinite(opp) ? (opp > 0 ? `${f1(opp, 0)} W` : this._t('off_label')) : '—');
      if (r.pvOtp) this._txt(r.pvOtp, Number.isFinite(otp) ? `${f1(otp, 0)} °C` : '—');
      if (r.pvLvp) this._txt(r.pvLvp, Number.isFinite(lvp) ? (lvp > 0 ? `${f1(lvp, 1)} V` : this._t('off_label')) : '—');

      const cur = (el, n, d, u) => { if (el) this._txt(el, Number.isFinite(n) ? `(${n.toFixed(d)} ${u})` : ''); };
      cur(r.pcOvp, s.v, 2, 'V'); cur(r.pcOcp, s.i, 2, 'A'); cur(r.pcOpp, s.p, 1, 'W');
      cur(r.pcOtp, this._n('temperature'), 0, '°C'); cur(r.pcLvp, this._n('vin'), 1, 'V');
      if (r.pbOvp) r.pbOvp.classList.toggle('trip', s.fault && prot.includes('OVP'));
      if (r.pbOcp) r.pbOcp.classList.toggle('trip', s.fault && prot.includes('OCP'));
      if (r.pbOpp) r.pbOpp.classList.toggle('trip', s.fault && prot.includes('OPP'));
      if (r.pbOtp) r.pbOtp.classList.toggle('trip', s.fault && prot.includes('OTP'));
      if (r.pbLvp) r.pbLvp.classList.toggle('trip', s.fault && prot.includes('LVP'));

      if (r.protCardStatus) {
        r.protCardStatus.classList.toggle('bad', s.fault);
        r.protCardStatus.classList.toggle('off', !s.online);
        if (!s.online) {
          this._txt(r.protCardStatus, '—');
        } else if (s.fault) {
          this._txt(r.protCardStatus, s.prot ? this._stateText(s.prot) : 'FAULT');
        } else {
          this._txt(r.protCardStatus, this._t('prot_ok'));
        }
      }

      if (r.pstat) {
        r.pstat.classList.toggle("bad", s.fault || !s.protKnown);
        this._html(r.pstat, s.fault ? `${esc(this._stateText(s.prot))}${this._ok("clear_protection") ? `<br><button data-action="clear">${esc(this._t("reset_prot"))}</button>` : ""}`
          : esc(this._t(s.protKnown ? "prot_ok" : "prot_unknown")));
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
      let dLine = "M 0 28 C 25 12, 50 34, 75 14 S 100 24, 120 16";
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
      this._setAttr(r.spLine, "d", dLine);
      this._setAttr(r.spArea, "d", `${dLine} L ${W} ${H} L 0 ${H} Z`);
    }
    _drawChart(force) {
      if (!this._built || this._tab !== 'chart' || !this._r.chart) return;
      const now = Date.now();
      if (!force && now - this._lastChart < 4000) return;
      this._lastChart = now;
      const W = 960, H = 200, L = 46, R = 18, T = 12, B = 26, pw = W - L - R, ph = H - T - B;
      const pts = this._series();
      const t0 = now - this._minutes * 60000;
      const peak = pts.length ? Math.max(...pts.map(x => Math.max(x.v, x.i, x.p))) : 0;
      const top = niceCeil(Math.max(peak, 1)), step = top / 4;
      const X = ms => L + ((ms - t0) / (this._minutes * 60000)) * pw, Y = v => T + ph - (clamp(v, 0, top) / top) * ph;
      let g = `<rect x="0" y="0" width="${W}" height="${H}" rx="16" fill="rgba(242,246,252,.7)" stroke="rgba(200,215,240,.6)"/>`;
      for (let n = 0; n <= 4; n++) {
        const v = step * n;
        g += `<line x1="${L}" x2="${W - R}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}" stroke="#cbd7ea" stroke-dasharray="3 4"/>` +
          `<text x="${L - 8}" y="${(Y(v) + 4).toFixed(1)}" text-anchor="end" fill="#64748b" font-size="11.5" font-weight="600">${fmtTick(v)}</text>`;
      }
      for (let n = 0; n <= 4; n++) {
        const ms = t0 + (n / 4) * this._minutes * 60000;
        g += `<text x="${X(ms).toFixed(1)}" y="${H - 7}" text-anchor="${n === 0 ? 'start' : n === 4 ? 'end' : 'middle'}" fill="#64748b" font-size="11.5" font-weight="600">${hhmm(ms)}</text>`;
      }
      if (pts.length < 2) {
        g += `<text x="${W / 2}" y="${H / 2}" text-anchor="middle" fill="#64748b" font-size="14" font-weight="700">${esc(this._t('ch_nodata'))}</text>`;
      } else {
        for (const [k, c] of [['v', '#0084ff'], ['i', '#00c853'], ['p', '#ff9800']]) {
          const d = pts.map((x, n) => `${n ? 'L' : 'M'}${X(x.t).toFixed(1)} ${Y(x[k]).toFixed(1)}`).join(' ');
          g += `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>`;
        }
      }
      this._setAttr(this._r.chart, 'viewBox', `0 0 ${W} ${H}`);
      this._html(this._r.chart, g);
    }

    /* ---- charts page: all parameters on one chart ---- */
    _chartSeries() { return CHART_SERIES.filter(([k]) => this._st(k) !== undefined); }
    _sampleSeries(now) {
      const cut = now - (CHART_WINS[CHART_WINS.length - 1] + 5) * 60000;
      for (const [k] of CHART_SERIES) {
        const x = this._n(k);
        const arr = this._cData[k] || (this._cData[k] = []);
        const last = arr[arr.length - 1];
        if (!Number.isFinite(x)) {
          /* offline or unavailable: a break in the line, never a flat bridge over the gap */
          if (last && Number.isFinite(last.x)) arr.push({ t: now, x: NaN });
          continue;
        }
        if (!last || last.x !== x || now - last.t > 30000) arr.push({ t: now, x });
        while (arr.length && arr[0].t < cut) arr.shift();
        if (arr.length > 20000) arr.splice(0, arr.length - 20000);
      }
    }
    _toggleSeries(k, on) {
      this._cSel = on ? [...new Set([...this._cSel, k])] : this._cSel.filter(x => x !== k);
      this._save('csel', this._cSel); this._loadChartHistory(); this._drawBig(true);
    }
    _setWin(w) {
      if (!CHART_WINS.includes(w)) return;
      this._cWin = w; this._cView = null; this._save('cwin', w);
      this.shadowRoot.querySelectorAll('[data-action="cwin"]').forEach(b => b.classList.toggle('act', Number(b.dataset.win) === w));
      this._loadChartHistory(); this._drawBig(true);
    }
    /* visible time range: the whole window, or a zoomed part of it; a zoomed range touching "now" keeps following live data */
    _chartRange(now) {
      const v = this._cView;
      if (!v) return { t0: now - this._cWin * 60000, t1: now, live: true };
      if (v.live) { const span = v.t1 - v.t0; return { t0: now - span, t1: now, live: true }; }
      return { t0: v.t0, t1: v.t1, live: false };
    }
    _setView(a, b) {
      const now = Date.now(), minT = now - this._cWin * 60000, full = now - minT;
      let span = clamp(b - a, 60000, full);
      if (span >= full - 1000) { this._cView = null; return; }
      a = clamp(a, minT, now - span);
      this._cView = { t0: a, t1: a + span, live: a + span >= now - 1500 };
    }
    _zoomChart(f, at = 0.5, base) {
      const r = base || this._chartRange(Date.now()), span = r.t1 - r.t0, c = r.t0 + span * at, ns = span * f;
      this._setView(c - ns * at, c - ns * at + ns);
      this._drawBig(true);
    }
    _renderSeriesPicker() {
      const el = this._r.cSel; if (!el) return;
      const list = this._chartSeries(), sig = list.map(x => x[0]).join(',') + '|' + this._cSel.join(',');
      if (sig === this._cSelSig) return;
      this._cSelSig = sig;
      el.innerHTML = list.map(([k, lb, c]) => `<label class="cs"><input type="checkbox" data-cser="${k}" ${this._cSel.includes(k) ? 'checked' : ''}>` +
        `<i style="background:${c}"></i><span>${esc(this._t(lb))}</span><b data-cval="${k}">—</b></label>`).join('');
    }
    async _loadChartHistory() {
      if (!this._hass?.callApi) return;
      const keys = this._cSel.filter(k => this._st(k) !== undefined);
      const sig = `${keys.join(',')}|${this._cWin}`;
      if (!keys.length || this._cLoading || sig === this._cLoaded) return;
      this._cLoading = true; this._txt(this._r.cNote, this._t('ch_loading'));
      const end = Date.now(), start = end - this._cWin * 60000;
      const ids = keys.map(k => this._ent(k));
      try {
        const res = await this._hass.callApi('GET', `history/period/${new Date(start).toISOString()}?filter_entity_id=${ids.join(',')}&end_time=${encodeURIComponent(new Date(end).toISOString())}&minimal_response&no_attributes`);
        (res || []).forEach(arr => {
          if (!arr?.length) return;
          const k = keys[ids.indexOf(arr[0].entity_id)]; if (!k) return;
          /* unavailable/unknown states stay in as NaN, so outages show as gaps */
          const hist = arr.map(x => ({ t: Date.parse(x.last_changed || x.last_updated), x: x.state === '' || x.state === null ? NaN : Number(x.state) })).filter(x => Number.isFinite(x.t));
          const live = (this._cData[k] || []).filter(x => x.t > (hist.length ? hist[hist.length - 1].t : 0));
          this._cData[k] = hist.concat(live);
        });
        this._cLoaded = sig;
      } catch (_) { /* history is optional; live values keep the chart going */ }
      this._cLoading = false; this._txt(this._r.cNote, this._t('ch_hint'));
      this._drawBig(true);
    }
    /* value of a step series at a moment (NaN inside a gap) */
    _cAt(arr, ms) {
      let lo = 0, hi = arr.length - 1, v = NaN;
      while (lo <= hi) { const m = (lo + hi) >> 1; if (arr[m].t <= ms) { v = arr[m].x; lo = m + 1; } else hi = m - 1; }
      return v;
    }
    /* time-axis ticks on round local times for the visible span */
    _cTicks(t0, t1) {
      const M = 60000, H = 60 * M, steps = [M, 2 * M, 5 * M, 10 * M, 15 * M, 30 * M, H, 2 * H, 3 * H, 6 * H, 12 * H, 24 * H];
      const step = steps.find(s => (t1 - t0) / s <= 7) || 24 * H;
      const mid = new Date(t0); mid.setHours(0, 0, 0, 0);
      const out = [];
      for (let t = mid.getTime() + Math.ceil((t0 - mid.getTime()) / step) * step; t <= t1; t += step) {
        const d = new Date(t);
        out.push({ t, lbl: d.getHours() === 0 && d.getMinutes() === 0 ? ddmm(t) : hhmm(t) });
      }
      return out;
    }
    _drawBig(force) {
      const svg = this._r.bigChart; if (!svg || this._page !== 'charts') return;
      const now = Date.now(), rng = this._chartRange(now);
      /* a zoomed range in the past does not change by itself: redraw only on interaction or new history */
      if (!force && (!rng.live || now - this._lastCDraw < 2000)) return;
      this._lastCDraw = now;
      this._renderSeriesPicker();
      const t = k => this._t(k);
      const W = 960, H = 340, L = 58, R = 58, T = 14, B = 30, pw = W - L - R, ph = H - T - B;
      const { t0, t1 } = rng, span = Math.max(t1 - t0, 1), X = ms => L + ((ms - t0) / span) * pw;
      const sel = this._chartSeries().filter(([k]) => this._cSel.includes(k));
      let g = `<rect x="0" y="0" width="${W}" height="${H}" rx="14" fill="rgba(242,246,252,.75)" stroke="rgba(200,215,240,.6)"/>`;
      for (let n = 0; n <= 4; n++) {
        const y = T + ph - (n / 4) * ph;
        g += `<line x1="${L}" x2="${W - R}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#cbd7ea" stroke-dasharray="3 4"/>`;
      }
      for (const tk of this._cTicks(t0, t1)) {
        const x = X(tk.t); if (x < L + 14 || x > W - R - 14) continue;
        g += `<line x1="${x.toFixed(1)}" x2="${x.toFixed(1)}" y1="${T}" y2="${T + ph}" stroke="#dbe4f2" stroke-width="1"/>` +
          `<text x="${x.toFixed(1)}" y="${H - 9}" text-anchor="middle" fill="${tk.lbl.includes('.') ? '#0f172a' : '#64748b'}" font-size="12" font-weight="${tk.lbl.includes('.') ? 800 : 600}">${tk.lbl}</text>`;
      }
      const hoverT = this._cHover === null || this._cDrag?.pan ? null : t0 + this._cHover * span;
      const tipRows = [], stats = [];
      let drawn = 0, gaps = '';
      sel.forEach(([k, lb, c, dec], idx) => {
        const all = this._cData[k] || [];
        const prev = all.filter(p => p.t < t0).pop();
        const pts = (prev ? [{ t: t0, x: prev.x }] : []).concat(all.filter(p => p.t >= t0 && p.t <= t1));
        const fin = pts.filter(p => Number.isFinite(p.x));
        const unit = this._attr(k, 'unit_of_measurement') || '';
        if (!fin.length) return;
        let lo = Infinity, hi = -Infinity;
        for (const p of fin) { if (p.x < lo) lo = p.x; if (p.x > hi) hi = p.x; }
        /* scale to the visible data; keep zero in view when the data is close to it */
        const pad = Math.max((hi - lo) * 0.08, Math.abs(hi) * 0.01, 0.01);
        let a = lo - pad, b = hi + pad;
        if (lo >= 0 && a < 0) a = 0;
        if (lo >= 0 && lo < hi * 0.25) a = 0;
        const stepY = niceCeil((b - a) / 4); a = Math.floor(a / stepY) * stepY; b = a + stepY * 4;
        if (b < hi) b = a + niceCeil((hi - a) / 4) * 4;
        const Y = v => T + ph - ((v - a) / (b - a)) * ph;
        /* path: steps for sparse data, per-pixel min/max for dense data, a break at every gap */
        let d = '', open = false;
        const dense = pts.length > pw * 2;
        if (dense) {
          const cols = new Map();
          for (const p of pts) {
            const cx = Math.round(X(p.t));
            if (!Number.isFinite(p.x)) { cols.set(cx, null); continue; }
            const cc = cols.get(cx);
            if (cc === undefined || cc === null) cols.set(cx, { mn: p.x, mx: p.x, last: p.x });
            else { cc.mn = Math.min(cc.mn, p.x); cc.mx = Math.max(cc.mx, p.x); cc.last = p.x; }
          }
          for (const [cx, cc] of [...cols.entries()].sort((p, q) => p[0] - q[0])) {
            if (!cc) { open = false; continue; }
            d += `${open ? 'L' : 'M'}${cx} ${Y(cc.mx).toFixed(1)} L${cx} ${Y(cc.mn).toFixed(1)} L${cx} ${Y(cc.last).toFixed(1)} `;
            open = true;
          }
        } else {
          for (let n = 0; n < pts.length; n++) {
            const p = pts[n], x = X(p.t).toFixed(1);
            if (!Number.isFinite(p.x)) { open = false; continue; }
            d += open ? `H${x} V${Y(p.x).toFixed(1)} ` : `M${x} ${Y(p.x).toFixed(1)} `;
            open = true;
          }
        }
        const lastP = pts[pts.length - 1];
        if (open && lastP && Number.isFinite(lastP.x)) d += `H${X(Math.min(t1, now)).toFixed(1)}`;
        g += `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>`;
        drawn++;
        /* outages of the first selected parameter shaded on the chart */
        if (idx === 0) {
          for (let n = 0; n < pts.length; n++) {
            if (Number.isFinite(pts[n].x) || (n > 0 && !Number.isFinite(pts[n - 1].x))) continue;
            const nx = pts.slice(n + 1).find(p => Number.isFinite(p.x));
            const xa = X(pts[n].t), xb = X(nx ? nx.t : Math.min(t1, now));
            if (xb - xa < 1) continue;
            gaps += `<rect x="${xa.toFixed(1)}" y="${T}" width="${(xb - xa).toFixed(1)}" height="${ph}" fill="rgba(148,163,184,.16)"/>`;
            if (xb - xa > 70) gaps += `<text x="${((xa + xb) / 2).toFixed(1)}" y="${T + 16}" text-anchor="middle" fill="#64748b" font-size="11" font-weight="700">${esc(t('ch_gap'))}</text>`;
          }
        }
        if (idx < 2) {
          for (let n = 0; n <= 4; n++) {
            const v = a + (n / 4) * (b - a), y = T + ph - (n / 4) * ph;
            g += `<text x="${idx === 0 ? L - 8 : W - R + 8}" y="${(y + 4).toFixed(1)}" text-anchor="${idx === 0 ? 'end' : 'start'}" fill="${c}" font-size="11.5" font-weight="700">${fmtTick(v)}</text>`;
          }
        }
        /* min / time-weighted average / max for the visible range */
        let area = 0, dur = 0;
        for (let n = 0; n < pts.length; n++) {
          if (!Number.isFinite(pts[n].x)) continue;
          const te = n + 1 < pts.length ? pts[n + 1].t : Math.min(t1, now);
          const dt = Math.max(te - Math.max(pts[n].t, t0), 0); area += pts[n].x * dt; dur += dt;
        }
        const avg = dur > 0 ? area / dur : fin[fin.length - 1].x;
        stats.push(`<div class="cst"><i style="background:${c}"></i><span>${esc(t(lb))}</span><b>${esc(t('st_min'))} ${lo.toFixed(dec)} · ${esc(t('st_avg'))} ${avg.toFixed(dec)} · ${esc(t('st_max'))} ${hi.toFixed(dec)}${unit ? ` ${esc(unit)}` : ''}</b></div>`);
        if (hoverT !== null) {
          const v = this._cAt(all, hoverT);
          tipRows.push(`<div class="tr"><i style="background:${c}"></i><span>${esc(t(lb))}</span><b>${Number.isFinite(v) ? `${v.toFixed(dec)}${unit ? ` ${esc(unit)}` : ''}` : '—'}</b></div>`);
          if (Number.isFinite(v)) g += `<circle cx="${X(hoverT).toFixed(1)}" cy="${Y(clamp(v, a, b)).toFixed(1)}" r="4.5" fill="#fff" stroke="${c}" stroke-width="2.4"/>`;
        }
      });
      g = gaps ? g.replace(/(<rect[^>]*\/>)/, `$1${gaps}`) : g;
      /* values next to the parameter names: at the hovered moment, otherwise the live value */
      for (const [k, , , dec] of this._chartSeries()) {
        const valEl = this._r.cSel?.querySelector(`[data-cval="${k}"]`); if (!valEl) continue;
        const v = hoverT !== null && this._cSel.includes(k) ? this._cAt(this._cData[k] || [], hoverT) : this._n(k);
        const unit = this._attr(k, 'unit_of_measurement') || '';
        this._txt(valEl, Number.isFinite(v) ? `${v.toFixed(dec)} ${unit}` : '—');
      }
      const dr = this._cDrag;
      if (dr && !dr.pan && !dr.pinch && Math.abs(dr.f1 - dr.f0) > 0.003) {
        const xa = L + Math.min(dr.f0, dr.f1) * pw, xb = L + Math.max(dr.f0, dr.f1) * pw;
        g += `<rect x="${xa.toFixed(1)}" y="${T}" width="${(xb - xa).toFixed(1)}" height="${ph}" fill="rgba(10,124,255,.12)" stroke="#0a7cff" stroke-dasharray="4 3"/>`;
      }
      if (hoverT !== null) {
        const x = X(hoverT).toFixed(1);
        g = g.replace(/(<circle)/, `<line x1="${x}" x2="${x}" y1="${T}" y2="${T + ph}" stroke="#334155" stroke-width="1" stroke-dasharray="4 3"/>$1`);
        if (!g.includes('stroke="#334155"')) g += `<line x1="${x}" x2="${x}" y1="${T}" y2="${T + ph}" stroke="#334155" stroke-width="1" stroke-dasharray="4 3"/>`;
      }
      if (!sel.length || !drawn) {
        g += `<text x="${W / 2}" y="${H / 2}" text-anchor="middle" fill="#64748b" font-size="15" font-weight="700">${esc(t(sel.length ? (this._cLoading ? 'ch_loading' : 'ch_nodata') : 'ch_none'))}</text>`;
      }
      svg.innerHTML = g;
      /* floating readout */
      const tip = this._r.cTip;
      if (tip) {
        if (hoverT !== null && tipRows.length) {
          const day = new Date(t0).toDateString() !== new Date(t1).toDateString();
          const head = `${day ? `${ddmm(hoverT)} ` : ''}${hhmm(hoverT, span <= 3 * 3600000)}`;
          tip.innerHTML = `<div class="th">${head}</div>${tipRows.join('')}`;
          const px = (L + this._cHover * pw) / W;
          tip.style.left = px > 0.6 ? '' : `calc(${(px * 100).toFixed(2)}% + 14px)`;
          tip.style.right = px > 0.6 ? `calc(${((1 - px) * 100).toFixed(2)}% + 14px)` : '';
          tip.classList.add('show');
        } else tip.classList.remove('show');
      }
      if (this._r.cStats) this._html(this._r.cStats, stats.join(''));
      if (this._r.cRange) {
        const day = new Date(t0).toDateString() !== new Date(t1).toDateString() || new Date(t1).toDateString() !== new Date(now).toDateString();
        const f = ms => `${day ? `${ddmm(ms)} ` : ''}${hhmm(ms)}`;
        const mins = Math.round(span / 60000), dur = mins >= 1440 ? `${Math.floor(mins / 1440)} ${t('days_s')} ${Math.floor((mins % 1440) / 60)} ${t('hours')}` : mins >= 60 ? `${Math.floor(mins / 60)} ${t('hours')} ${mins % 60} ${t('min')}` : `${mins} ${t('min')}`;
        this._html(this._r.cRange, `${f(t0)} — ${rng.live ? `<span class="live">${esc(t('ch_live'))}</span>` : f(t1)} · ${esc(dur)}`);
      }
      if (this._r.cReset) this._r.cReset.classList.toggle('act', !!this._cView);
    }

    /* ---- settings page: every ESPHome entity of the device ---- */
    /* ---- battery (ha-bms-ble-card / BMS_BLE-HA) ---- */
    _batKey() { return `${BAT_STORE_PREFIX}${this._cfg?.name || 'XY6020L'}`; }
    /* Loads the Battery tab choice from Home Assistant user data once per configuration */
    _ensureBatUser() {
      if (this._batUserLoaded || !this._cfg || !this._hass?.callWS) return;
      this._batUserLoaded = true;
      const key = this._batKey(), hass = this._hass;
      batLoadUser(hass, key).then(v => {
        if (key !== this._batKey()) return;
        if (v) { this._batUser = v; this._save('battery', v); }
        else if (this._batUser && this._batUser.device_id) batSaveUser(hass, key, this._batUser).catch(() => {});
        this._batEntsCache = null; this._watch = null; this._batSig = '';
        this._update();
        if (this._page === 'battery') this._renderBattery();
      });
    }
    /* The card configuration (visual editor / YAML) wins over the Battery tab choice */
    _batCfg() {
      const c = this._cfg?.battery;
      const u = this._batUser || {};
      /* the "show on the PSU picture" switch of the Battery tab works for either source */
      if (c && typeof c === 'object' && c.device_id) {
        return { device_id: String(c.device_id), show: c.show !== false && u.show !== false, entities: c.entities || {}, source: 'config' };
      }
      return { device_id: u.device_id ? String(u.device_id) : '', show: u.show !== false, entities: c && typeof c === 'object' ? (c.entities || {}) : {}, source: 'user' };
    }
    _batEnts() {
      const cfg = this._batCfg(), hass = this._hass;
      if (!cfg.device_id || !hass) return {};
      const c = this._batEntsCache;
      /* rebuilt when the registry changes; an incomplete match is retried every ENT_RETRY_MS */
      if (c && c.dev === cfg.device_id && c.reg === hass.entities && (c.full || Date.now() - c.t < ENT_RETRY_MS)) return c.ents;
      const ents = bmsEntities(hass, cfg.device_id, cfg.entities);
      this._batEntsCache = { dev: cfg.device_id, reg: hass.entities, t: Date.now(), full: !!(ents.soc && ents.voltage && ents.current), ents };
      return ents;
    }
    _batInfo() {
      const cfg = this._batCfg();
      const st = batteryState(this._hass, this._batEnts());
      return { ...st, configured: !!cfg.device_id, show: !!cfg.device_id && cfg.show, name: cfg.device_id ? bmsDeviceName(this._hass, cfg.device_id) : '', cfg };
    }
    _batOverlay() {
      const b = this._batInfo();
      return { show: b.show, soc: b.soc, ah: b.ah, ahTotal: b.ahTotal, v: b.v, i: b.i, charging: b.charging, discharging: b.discharging,
        units: { v: this._t('v'), i: this._t('a'), ah: this._t('ahs') } };
    }
    _setBattery(patch) {
      const cfg = this._batCfg();
      if (cfg.source === 'config' && Object.keys(patch).some(k => k !== 'show')) { this._toast(this._t('bat_from_cfg')); return; }
      const next = { ...(this._batUser || {}), ...patch };
      if (!next.device_id) delete next.device_id;
      this._batUser = next; this._save('battery', next);
      this._batEntsCache = null; this._watch = null; this._batSig = '';
      const msg = patch.device_id ? this._t('bat_saved', { x: bmsDeviceName(this._hass, patch.device_id) })
        : ('device_id' in patch ? this._t('bat_cleared') : '');
      batSaveUser(this._hass, this._batKey(), next).then(() => { if (msg) this._toast(msg); })
        .catch(() => this._toast(this._t('bat_save_err')));
      this._update();
      this._renderBattery();
    }
    _renderBattery() {
      const body = this._r.batBody; if (!body || !this._hass) return;
      const t = (k, p) => this._t(k, p);
      const cfg = this._batCfg(), plugin = bmsPluginInstalled();
      const devices = bmsDevices(this._hass);
      if (cfg.device_id && !devices.some(d => d.id === cfg.device_id)) devices.push({ id: cfg.device_id, name: bmsDeviceName(this._hass, cfg.device_id) });
      const locked = cfg.source === 'config';
      const sig = JSON.stringify([plugin, devices, cfg.device_id, cfg.show, cfg.source, this._lang]);
      if (sig !== this._batSig) {
        this._batSig = sig; this._batCellsN = -1;
        const list = devices.length ? `<div class="bat-list">${devices.map(d => {
          const sel = d.id === cfg.device_id;
          return `<button type="button" class="bat-item${sel ? ' act' : ''}" data-action="bat-pick" data-dev="${esc(d.id)}" aria-pressed="${sel}"${locked ? ' disabled' : ''}>` +
            `<span class="bat-item-ico">${ICON.battery}</span><span class="bat-item-name">${esc(d.name)}</span>` +
            `<span class="bat-item-soc" data-bsoc="${esc(d.id)}">—</span><span class="bat-item-chk">${sel ? ICON.check : ''}</span></button>`;
        }).join('')}</div>` : `<p class="sempty">${esc(t('bat_no_devices'))}</p>`;
        const opts = cfg.device_id ? `
          <div class="srow"><span class="sname">${esc(t('bat_show'))}</span><div class="srow-right"><span class="sctl">` +
          `<button type="button" class="tgl${cfg.show ? ' on' : ''}" data-action="bat-show" aria-pressed="${cfg.show}" aria-label="${esc(t('bat_show'))}"><i></i></button></span></div></div>` +
          (locked ? '' : `<div class="srow"><span class="sname">${esc(t('bat_remove_lbl'))}</span><div class="srow-right"><span class="sctl"><button type="button" class="sbtn" data-action="bat-clear">${esc(t('bat_remove'))}</button></span></div></div>`) : '';
        const tile = (k, ico, lbl) => `<div class="bh-tile bh-${k}"><div class="bh-th"><span class="bh-ico">${ico}</span><span class="bh-lbl">${esc(t(lbl))}</span></div>` +
          `<div class="bh-tv"><span data-bv="${k}">—</span><small data-bvu="${k}"></small></div></div>`;
        const hero = cfg.device_id ? `
        <div class="glass bh-card" data-r="batHero">
          <div class="prot-card-head bh-head">
            <div class="prot-card-title-row bh-title"><span class="prot-card-icon">${ICON.battery}</span><span class="prot-card-title">${esc(t('nav_battery_s'))}</span><span class="bh-sub" data-bv="sub">—</span></div>
            <span class="bh-mode" data-bv-mode><span class="bh-mode-ico" data-bv-mode-ico></span><span data-bv="mode">—</span></span>
            <button type="button" class="prot-card-status off bh-pill" data-action="bat-sel" data-bv-pill><i></i><span data-bv="health">—</span></button>
          </div>
          <div class="bh-hero">
            <div class="bh-art">${batteryArtSvg()}</div>
            <div class="gauge g-v bh-gauge">
              <div class="gbox">${gaugeSvg('gbv', '#1b6dff', '#3fa9ff')}
                <div class="gtxt"><span class="gico">${ICON.bolt}</span><span class="gline"><span class="gnum" data-bv="v">—</span><span class="gunit">${esc(t('v'))}</span></span></div>
              </div>
              <div class="gset" data-bv="vrange">—</div>
            </div>
          </div>
          <div class="bh-tiles">
            ${tile('p', BAT_ICON.bolt, 'bat_p')}${tile('i', BAT_ICON.amp, 'bat_i')}${tile('run', BAT_ICON.clock, 'bat_run')}
            ${tile('kwh', BAT_ICON.energy, 'bat_stored')}${tile('temp', BAT_ICON.thermo, 'bat_temp')}${tile('cycles', BAT_ICON.cycle, 'bat_cycles')}
          </div>
          <div class="bh-cells">
            <div class="prot-card-head bh-cells-h"><div class="prot-card-title-row"><span class="prot-card-icon">${BAT_ICON.bars}</span><span class="prot-card-title">${esc(t('bat_cells'))}</span></div><b data-bv="delta">—</b></div>
            <div class="bh-chips" data-bv-chips><span class="bh-chip none">—</span></div>
            <div class="bh-bal"><i data-bv-bal></i></div>
          </div>
        </div>` : '';
        body.innerHTML = hero + `<div class="glass sgrp bat-sel" data-r="batSel"><h3>${esc(t(cfg.device_id ? 'bat_choose' : 'bat_title'))}</h3>` +
          (plugin ? '' : `<div class="bat-note warn"><span>${esc(t('bat_no_plugin'))}</span><a class="bat-link" href="${BMS_REPO_URL}" target="_blank" rel="noopener noreferrer">${ICON.battery}${esc(t('bat_install'))}</a></div>`) +
          (locked ? `<p class="bat-note">${esc(t('bat_from_cfg'))}</p>` : '') +
          list + opts + `<p class="bat-hint">${esc(t('bat_hint'))}</p></div>`;
      }
      /* live values */
      body.querySelectorAll('[data-bsoc]').forEach(el => {
        const soc = bmsNum(this._hass, bmsEntities(this._hass, el.dataset.bsoc).soc);
        this._txt(el, Number.isFinite(soc) ? `${Math.round(soc)}%` : '—');
      });
      if (!cfg.device_id) return;
      const b = this._batInfo(), ok = b.available;
      const chem = batteryChem(b, this._cfg?.battery?.chemistry);
      const n = (x, d) => ok && Number.isFinite(x) ? x.toFixed(d) : '—';
      const has = x => ok && Number.isFinite(x);
      /* voltage arc scale: up to 15 V for a 12 V pack, rounded up for higher-voltage packs */
      const gMax = chem.vmax > 0 ? (chem.vmax <= 15 ? 15 : Math.ceil(chem.vmax)) : 0;
      const run = ok ? batFmtHours(b.runH, t('bat_h'), t('bat_min')) : '—';
      const runM = /^(\S+)\s+(.+)$/.exec(run);
      const vals = {
        sub: [chem.name, b.name].filter(Boolean).join(' · '),
        health: !ok ? t('bat_unavail') : b.problem ? t('bat_problem') : t('bat_ok'),
        mode: !ok ? '—' : b.charging ? t('bat_charging') : b.discharging ? t('bat_discharging') : t('bat_idle'),
        v: n(b.v, 2), vrange: gMax > chem.vmin ? `${chem.vmin.toFixed(1)}–${gMax.toFixed(1)} ${t('v')}` : '—',
        p: n(Number.isFinite(b.p) ? Math.abs(b.p) : NaN, 0),
        i: n(Number.isFinite(b.i) ? Math.abs(b.i) : NaN, 1),
        run: runM ? runM[1] : run,
        kwh: n(b.kwh, 2), temp: n(b.temp, 0),
        cycles: ok && Number.isFinite(b.cycles) ? String(Math.round(b.cycles)) : '—',
        delta: ok && Number.isFinite(b.delta) ? `Δ ${b.delta.toFixed(3)} ${t('v')}` : '—'
      };
      const units = {
        p: has(b.p) ? t('w') : '', i: has(b.i) ? t('a') : '', run: runM ? runM[2] : '',
        kwh: has(b.kwh) ? t('bat_kwh') : '', temp: has(b.temp) ? '°C' : '', cycles: ''
      };
      body.querySelectorAll('[data-bv]').forEach(el => this._txt(el, vals[el.dataset.bv] ?? '—'));
      body.querySelectorAll('[data-bvu]').forEach(el => this._txt(el, units[el.dataset.bvu] ?? ''));
      const hero = body.querySelector('.bh-card');
      if (hero) {
        hero.classList.toggle('off', !ok); hero.classList.toggle('chg', ok && b.charging); hero.classList.toggle('dis', ok && b.discharging);
        hero.classList.toggle('idle', ok && !b.charging && !b.discharging);
        const mode = !ok ? 'na' : b.charging ? 'chg' : b.discharging ? 'dis' : 'idle';
        const modeEl = hero.querySelector('[data-bv-mode]');
        if (modeEl && modeEl.dataset.m !== mode) {
          modeEl.dataset.m = mode; modeEl.className = `bh-mode m-${mode}`;
          const ico = modeEl.querySelector('[data-bv-mode-ico]');
          if (ico) ico.innerHTML = BAT_MODE_ICON[mode] || '';
        }
        const pill = hero.querySelector('[data-bv-pill]');
        if (pill) pill.className = `prot-card-status bh-pill${!ok ? ' off' : b.problem ? ' bad' : ''}`;
        const arc = hero.querySelector('[data-r="gbvArc"]');
        const frac = ok && Number.isFinite(b.v) && gMax > chem.vmin ? clamp((b.v - chem.vmin) / (gMax - chem.vmin), 0, 1)
          : (ok && Number.isFinite(b.soc) ? b.soc / 100 : 0);
        const da = `${(frac * ARC_LEN).toFixed(1)} 1000`;
        if (arc && arc.getAttribute('stroke-dasharray') !== da) arc.setAttribute('stroke-dasharray', da);
        if (arc) arc.style.opacity = frac > 0.005 ? '' : '0';
        const cells = ok ? b.cells : [];
        const chips = hero.querySelector('[data-bv-chips]');
        if (chips) {
          if (cells.length !== this._batCellsN) {
            this._batCellsN = cells.length;
            chips.innerHTML = cells.length ? cells.map((_, n) => `<span class="bh-chip" data-cell="${n}" title="#${n + 1}">—</span>`).join('') : '<span class="bh-chip none">—</span>';
            chips.classList.toggle('many', cells.length > 8);
          }
          if (cells.length) {
            const mx = Math.max(...cells), mn = Math.min(...cells);
            chips.querySelectorAll('[data-cell]').forEach(el => {
              const v = cells[+el.dataset.cell];
              this._txt(el, v.toFixed(3));
              el.classList.toggle('hi', cells.length > 1 && v === mx && mx !== mn);
              el.classList.toggle('lo', cells.length > 1 && v === mn && mx !== mn);
            });
          }
        }
        const bal = hero.querySelector('[data-bv-bal]');
        if (bal) {
          const d = ok && Number.isFinite(b.delta) ? b.delta : NaN;
          const w = Number.isFinite(d) ? `${Math.round(clamp(1 - d / 0.2, 0.04, 1) * 100)}%` : '0%';
          if (bal.style.width !== w) bal.style.width = w;
          bal.className = !Number.isFinite(d) ? '' : d > 0.15 ? 'bad' : d > 0.06 ? 'warn' : '';
        }
        /* nominal voltage and capacity: card config (battery.voltage / battery.capacity), else chemistry x cells and the BMS design capacity */
        const bc = this._cfg?.battery || {}, numOf = x => Number(String(x ?? '').replace(',', '.'));
        const vNom = numOf(bc.voltage) > 0 ? numOf(bc.voltage) : chem.vnom;
        const capAh = numOf(bc.capacity) > 0 ? numOf(bc.capacity) : b.ahTotal;
        const spec = [vNom > 0 ? `${+vNom.toFixed(1)} ${t('v')}` : '', capAh > 0 ? `${+capAh.toFixed(capAh < 10 ? 1 : 0)} ${t('ahs')}` : ''].filter(Boolean).join('  ·  ');
        updateBatteryArt(hero, { ...b, spec }, {
          v: t('v'), a: t('a'), soc: t('bat_soc'), charging: t('bat_charging'), discharging: t('bat_discharging'), idle: t('bat_idle'), na: t('bat_unavail'),
          lv: t('bat_v'), li: t('bat_i'), lt: t('bat_temp')
        });
      }
    }

    _deviceEntities() {
      const states = this._hass?.states || {}, reg = this._hass?.entities;
      const anchor = ['voltage', 'output', 'voltage_set', 'link', 'esp_status'].map(k => this._ent(k)).find(id => id && states[id]);
      const devId = anchor && reg?.[anchor]?.device_id;
      if (devId) return Object.values(reg).filter(e => e.device_id === devId && !e.hidden && states[e.entity_id]).map(e => e.entity_id);
      const dev = String(this._cfg.device || 'xy6020l').toLowerCase();
      return Object.keys(states).filter(id => id.split('.')[1].startsWith(`${dev}_`));
    }
    _entName(id) {
      const fn = String(this._hass.states[id]?.attributes?.friendly_name || id);
      const dev = this._hass.devices?.[this._hass.entities?.[id]?.device_id];
      const prefix = dev ? String(dev.name_by_user || dev.name || '') : (this._cfg.name || 'XY6020L');
      const name = prefix && fn.toLowerCase().startsWith(`${prefix.toLowerCase()} `) ? fn.slice(prefix.length + 1) : fn;
      if (this._lang === 'uk') return name;
      const code = this._code(name);
      return ENTITY_NAMES_EN[code || name.trim().toLowerCase()] || name;
    }
    _stateText(s) {
      const v = String(s ?? '');
      if (this._lang === 'uk') return v;
      const m = /^Код (\d+)$/.exec(v);
      return STATE_TEXT_EN[v] || (m ? `Code ${m[1]}` : v);
    }
    _groupOf(id) {
      const fn = String(this._hass.states[id]?.attributes?.friendly_name || '').toLowerCase();
      const code = this._code(fn);
      if (code && SETTINGS_SKIP.includes(code)) return null;
      for (const [g, codes] of SETTINGS_GROUPS) if (code && codes.includes(code)) return g;
      if (/wi-?fi|esphome|\bip\b|ssid|mac/.test(fn)) return 'grp_esp';
      if (/modbus|uart/.test(fn)) return 'grp_info';
      return 'grp_other';
    }
    _updateSettings() {
      const body = this._r.setBody; if (!body || !this._hass) return;
      const ids = this._deviceEntities();
      const sig = ids.join(',');
      if (sig !== this._setSig) {
        this._setSig = sig;
        const groups = {};
        for (const id of ids) { const g = this._groupOf(id); if (g) (groups[g] = groups[g] || []).push(id); }
        const order = [...SETTINGS_GROUPS.map(x => x[0]), 'grp_other'].filter(g => groups[g]?.length);
        /* rows follow the order of SETTINGS_GROUPS, so a switch stays next to the fields it controls */
        const codeOf = id => this._code(this._hass.states[id]?.attributes?.friendly_name) || '';
        const byCode = {}; ids.forEach(id => { const c = codeOf(id); if (c && !byCode[c]) byCode[c] = id; });
        const rank = (g, id) => { const l = (SETTINGS_GROUPS.find(x => x[0] === g) || [, []])[1], n = l.indexOf(codeOf(id)); return n < 0 ? 100 + this._domRank(id) : n; };
        const head = g => `<h3>${esc(this._t(g))}</h3>`;
        body.innerHTML = order.length ? order.map(g => `<div class="glass sgrp">${head(g)}` +
          groups[g].sort((a, b) => rank(g, a) - rank(g, b)).map(id => this._setRow(id, byCode[SETTINGS_DEPS[codeOf(id)]] || '')).join('') + '</div>').join('')
          : `<div class="glass sgrp"><p class="sempty">${esc(this._t('set_empty'))}</p></div>`;
      }
      const active = this.shadowRoot.activeElement;
      body.querySelectorAll('[data-eid]').forEach(el => {
        const st0 = this._hass.states[el.dataset.eid]; if (!st0) return;
        const st = { ...st0, state: this._eff(el.dataset.eid) };
        const bad = BAD_STATES.includes(String(st.state).toLowerCase());
        if (el.matches('input[type="number"]')) {
          if (el === active) return; // Do not overwrite while typing
          if (this._setPend?.[el.dataset.eid]) return;
          if (!bad && el.value !== String(Number(st.state))) el.value = String(Number(st.state));
          el.disabled = bad;
        }
        else if (el.matches('select')) {
          if (el === active) return;
          if (!bad && el.value !== st.state) el.value = st.state;
          el.disabled = bad;
        }
        else if (el.classList.contains('tgl')) {
          el.classList.toggle('on', st.state === 'on');
          el.disabled = bad;
          el.setAttribute('aria-pressed', String(st.state === 'on'));
        }
        else if (el.classList.contains('sctl-select')) {
          const v = el.querySelector('.c-select-val');
          if (v) this._txt(v, bad ? '—' : String(st.state));
          el.disabled = bad;
        }
        else if (el.classList.contains('sbtn') && el.dataset.action === 'slot-edit') {
          el.disabled = !!this._ro || !this._writeSlotService();
        }
        else if (el.classList.contains('sbtn')) {
          el.disabled = String(st.state).toLowerCase() === 'unavailable';
        }
        else if (el.dataset.prog) {
          const d = this._slotData(el.dataset.eid), bad2 = this._slotIssues(d);
          const html = this._slotChips(d);
          if (el.dataset.h !== html) { el.dataset.h = html; el.innerHTML = html; }
          el.classList.toggle('bad', bad2.length > 0);
          this._prop(el, 'title', bad2.join('; '));
        }
        else if (el.classList.contains('sval')) {
          const u = st.attributes?.unit_of_measurement;
          this._txt(el, bad ? '—' : `${this._stateText(st.state)}${u ? ` ${u}` : ''}`);
        }
      });
      body.querySelectorAll('[data-dep]').forEach(row => {
        const dv = this._eff(row.dataset.dep), hide = !!this._hass.states[row.dataset.dep] && (dv === 'off' || dv === 'Вимкнено');
        if (row.hidden !== hide) row.hidden = hide;
      });
    }
    _domRank(id) { return { number: 0, select: 1, switch: 2, button: 3, sensor: 4, binary_sensor: 5 }[id.split('.')[0]] ?? 6; }
    _setRow(id, dep = '') {
      const st = this._hass.states[id], dom = id.split('.')[0], a = st.attributes || {}, name = esc(this._entName(id));
      const fn = String(a.friendly_name || '').toLowerCase();
      const code = this._code(fn) || id.split('.')[1] || '';
      let ctl;
      if (/^program m\d$/.test(code)) {
        const info = `<button class="sinfo-btn" data-action="param-info" data-code="${esc(code)}" data-eid="${id}" aria-label="Info">i</button>`;
        return `<div class="srow sprog-row"><span class="sname">${name}</span><div class="srow-right"><span class="sctl"><button class="sbtn" data-action="slot-edit" data-eid="${id}">${esc(this._t('sl_edit'))}</button></span>${info}</div>` +
          `<div class="sprog" data-eid="${id}" data-prog="1"></div></div>`;
      } else if (dom === 'number' || dom === 'input_number') {
        ctl = `<span class="sstep"><button class="sstep-b" data-action="set-step" data-dir="-1" data-eid="${id}" aria-label="${esc(this._t('set_minus'))}" title="${esc(this._t('set_minus'))}">${ICON.minus}</button>` +
          `<input type="number" data-set="number" data-eid="${id}" min="${a.min ?? ''}" max="${a.max ?? ''}" step="${a.step ?? 'any'}" inputmode="decimal">` +
          `<button class="sstep-b" data-action="set-step" data-dir="1" data-eid="${id}" aria-label="${esc(this._t('set_plus'))}" title="${esc(this._t('set_plus'))}">${ICON.plus}</button></span>` +
          (a.unit_of_measurement ? `<small class="sunit">${esc(a.unit_of_measurement)}</small>` : '');
      } else if (dom === 'select') {
        ctl = `<button type="button" class="c-select-btn sctl-select" data-action="open-setting-drop" data-eid="${id}"><span class="c-select-val">${esc(st.state || '—')}</span><span class="c-select-arrow">${ICON.chevronDown}</span></button>`;
      } else if (dom === 'switch') {
        ctl = `<button class="tgl" data-action="set-toggle" data-eid="${id}" aria-label="${name}"><i></i></button>`;
      } else if (dom === 'button') {
        ctl = `<button class="sbtn" data-action="set-press" data-eid="${id}">${esc(this._t('set_press'))}</button>`;
      } else {
        ctl = `<b class="sval" data-eid="${id}">—</b>`;
      }
      const infoBtn = `<button class="sinfo-btn" data-action="param-info" data-code="${esc(code)}" data-eid="${id}" aria-label="Info">i</button>`;
      return `<div class="srow${dep ? ' sdep' : ''}"${dep ? ` data-dep="${esc(dep)}"` : ''}><span class="sname">${name}</span><div class="srow-right"><span class="sctl">${ctl}</span>${infoBtn}</div></div>`;
    }

    _paramDesc(code, id) {
      const c = String(code || '').toLowerCase().replace(/_/g, ' ').trim();
      const dict = (typeof PARAM_DESCRIPTIONS !== 'undefined' && (PARAM_DESCRIPTIONS[this._lang] || PARAM_DESCRIPTIONS.uk)) || {};
      if (dict[c]) return dict[c];
      /* entities without a "(Code)" suffix: match a known code as a whole word of the id/name */
      const hay = ` ${c} ${String(this._hass?.states?.[id]?.attributes?.friendly_name || '').toLowerCase()} `;
      const keys = Object.keys(dict).sort((x, y) => y.length - x.length);
      for (const k of keys) if (k.length > 2 && new RegExp(`[^a-z0-9]${k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[^a-z0-9]`).test(hay)) return dict[k];
      if (/wi-?fi/.test(hay)) return dict.wifi;
      if (/\bip\b/.test(hay)) return dict.ip;
      const a = this._hass?.states?.[id]?.attributes || {};
      return a.description || null;
    }

    _showParamInfo(code, id) {
      if (!this._r.modal) return;
      const t = k => this._t(k);
      const st = this._hass?.states?.[id];
      const name = this._entName(id);
      const d = this._paramDesc(code, id);
      const u = st?.attributes?.unit_of_measurement;
      const bad = !st || BAD_STATES.includes(String(st.state).toLowerCase());
      const val = bad ? '—' : `${this._stateText(st.state)}${u ? ` ${u}` : ''}`;
      const a = st?.attributes || {};
      const range = (a.min !== undefined && a.max !== undefined) ? `${a.min} … ${a.max}${u ? ` ${u}` : ''}` : '';
      const step = a.step !== undefined ? `${a.step}${u ? ` ${u}` : ''}` : '';
      const sec = (cls, title, txt) => txt ? `<div class="pi-sec ${cls}"><h5>${esc(title)}</h5><p>${esc(txt)}</p></div>` : '';
      const body = !d ? sec('w', t('pi_what'), name)
        : typeof d === 'string' ? `<p class="param-info-desc">${esc(d)}</p>`
        : sec('w', t('pi_what'), d.w) + sec('h', t('pi_how'), d.h) + sec('t', t('pi_tip'), d.t) + sec('x', t('pi_warn'), d.x);

      this._r.modal.innerHTML = `<div class="mcard" role="document">
        <div class="mhead">
          <h3>ℹ️ ${esc(name)}</h3>
          <button class="x" data-action="modal-close" aria-label="${esc(t('cancel'))}">✕</button>
        </div>
        <div class="param-info-body">
          ${code ? `<div class="param-info-code"><span class="badge-code">${esc(String(code).toUpperCase())}</span></div>` : ''}
          ${body}
          <div class="param-info-meta">
            <div class="prow"><span class="plbl">${esc(t('param_current_val'))}:</span><span class="pval">${esc(val)}</span></div>
            ${range ? `<div class="prow"><span class="plbl">${esc(t('param_range'))}:</span><span class="pval">${esc(range)}</span></div>` : ''}
            ${step ? `<div class="prow"><span class="plbl">${esc(t('param_step'))}:</span><span class="pval">${esc(step)}</span></div>` : ''}
            ${id ? `<div class="prow"><span class="plbl">Entity:</span><span class="pval code-font">${esc(id)}</span></div>` : ''}
          </div>
        </div>
        <div class="mfoot" style="justify-content:flex-end;">
          <button class="primary" data-action="modal-close">${esc(t('close'))}</button>
        </div>
      </div>`;
      this._showModal();
    }

    _showUnlockConfirm(target) {
      if (!this._r.modal) return;
      const isV = target === 'v';
      const isA = target === 'a';
      const title = isV ? this._t('confirm_unlock_v_title') : isA ? this._t('confirm_unlock_a_title') : this._t('confirm_unlock_title');
      const msg = isV ? this._t('confirm_unlock_v_msg') : isA ? this._t('confirm_unlock_a_msg') : this._t('confirm_unlock_msg');
      const btn = this._t('confirm_unlock_btn');
      const cancel = this._t('cancel');

      this._r.modal.innerHTML = `<div class="mcard confirm-card" role="dialog" aria-modal="true">
        <div class="mhead">
          <h3>⚠️ ${esc(title)}</h3>
          <button class="x" data-action="modal-close" aria-label="${esc(cancel)}">✕</button>
        </div>
        <div class="confirm-body">
          <p class="confirm-msg">${esc(msg)}</p>
        </div>
        <div class="mfoot" style="justify-content:flex-end; gap:10px;">
          <button data-action="modal-close">${esc(cancel)}</button>
          <button class="primary danger-btn" data-action="confirm-unlock" data-target="${target}">${esc(btn)}</button>
        </div>
      </div>`;
      this._showModal();
    }
    _setChange(el) {
      if (this._ro) { this._setSig = ''; this._updateSettings(); return undefined; }
      const id = el.dataset.eid, name = this._entName(id);
      const done = () => this._toast(this._t('set_saved', { x: name }));
      const fail = () => { this._toast(this._t('toast_err')); this._setSig = ''; this._updateSettings(); };
      if (el.dataset.set === 'number') {
        const v = Number(String(el.value).replace(',', '.')); if (!Number.isFinite(v)) return fail();
        this._call('number', 'set_value', { entity_id: id, value: v }).then(done, fail);
      } else if (el.dataset.set === 'select') {
        this._call('select', 'select_option', { entity_id: id, option: el.value }).then(done, fail);
      }
      return undefined;
    }
    /* +/- next to a numeric setting: changes the field at once, writes to HA after a short pause
       so several quick taps produce a single service call */
    _setStep(id, dir) {
      const st = this._hass?.states?.[id]; if (!st || !dir) return;
      const input = this.shadowRoot.querySelector(`input[data-set="number"][data-eid="${id}"]`); if (!input || input.disabled) return;
      const a = st.attributes || {}, code = this._code(a.friendly_name) || '';
      let step = Number(a.step) > 0 ? Number(a.step) : 1;
      if (code === 'oah') step = Math.max(step, 0.1);
      if (code === 'owh') step = Math.max(step, 1);
      const dec = Math.min(4, (String(step).split('.')[1] || '').length);
      const curRaw = Number(String(input.value).replace(',', '.'));
      const cur = Number.isFinite(curRaw) && input.value !== '' ? curRaw : Number(st.state);
      if (!Number.isFinite(cur)) return;
      const lo = Number.isFinite(Number(a.min)) ? Number(a.min) : -Infinity, hi = Number.isFinite(Number(a.max)) ? Number(a.max) : Infinity;
      const next = Number(clamp(Math.round((cur + dir * step) / step) * step, lo, hi).toFixed(dec));
      input.value = String(next);
      this._setPend = this._setPend || {};
      clearTimeout(this._setPend[id]);
      this._setPend[id] = setTimeout(() => { delete this._setPend[id]; this._setChange(input); }, 600);
    }
    _setToggle(id) {
      const st = this._hass?.states?.[id]; if (!st) return;
      const btn = this.shadowRoot.querySelector(`button.tgl[data-eid="${id}"]`);
      const nextOn = this._eff(id) !== 'on';
      if (btn) {
        btn.classList.toggle('on', nextOn);
        btn.setAttribute('aria-pressed', String(nextOn));
      }
      this._call('switch', nextOn ? 'turn_on' : 'turn_off', { entity_id: id }).catch(() => {
        if (btn) {
          btn.classList.toggle('on', !nextOn);
          btn.setAttribute('aria-pressed', String(!nextOn));
        }
        this._toast(this._t('toast_err'));
      });
    }
    _toTop() {
      const pg = this.shadowRoot.querySelector('.page.act');
      if (pg && pg.scrollTop > 0) pg.scrollTo({ top: 0, behavior: 'smooth' });
      const el = this._scrollEl || document.scrollingElement || document.documentElement;
      if (el && el !== pg && el.scrollTo) el.scrollTo({ top: 0, behavior: 'smooth' });
      window.scrollTo?.({ top: 0, behavior: 'smooth' });
      this._r.toTop?.classList.remove('show');
    }
    _showXyInfo() {
      const secs = XY_INFO[this._lang] || XY_INFO.uk, t = k => this._t(k);
      this._r.modal.innerHTML = `<div class="mcard" role="document">
        <div class="mhead"><h3>ℹ️ ${esc(t('prot_info'))}</h3><button class="x" data-action="modal-close" aria-label="${esc(t('cancel'))}">✕</button></div>
        <div class="param-info-body">${secs.map(([h, x], n) => `<div class="pi-sec ${n === 2 ? 'x' : 'w'}"><h5>${esc(h)}</h5><p>${esc(x)}</p></div>`).join('')}</div>
        <div class="mfoot" style="justify-content:flex-end;"><button class="primary" data-action="modal-close">${esc(t('close'))}</button></div></div>`;
      this._showModal();
    }
    /* "Save to slot": name and program number, then the current PSU settings are written into that memory slot
       and remembered as a card profile */
    _openSaveSlot() {
      const t = (k, p) => this._t(k, p), slots = this._slots();
      const cur = String(this._raw('mem_slot') || '');
      this._ss = { slot: slots.includes(cur) && cur !== 'M0' ? cur : (slots.find(x => x !== 'M0' && !this._profiles().some(p => p.slot === x)) || slots[1] || slots[0]) };
      const old = this._profiles().find(x => x.slot === this._ss.slot);
      this._r.modal.innerHTML = `<div class="mcard" role="document">
        <div class="mhead"><h3>${esc(t('ss_title'))}</h3><button class="x" data-action="modal-close" aria-label="${esc(t('cancel'))}">✕</button></div>
        <div class="fields">
          <label>${esc(t('ss_name'))}<input type="text" maxlength="40" data-r="ssName" value="${esc(old?.name || '')}" placeholder="${esc(`${t('pf_default')} ${this._ss.slot}`)}"></label>
          <label>${esc(t('ss_slot'))}<button type="button" class="c-select-btn" data-action="ss-slot"><span class="c-select-val" data-r="ssSlot">${esc(this._ss.slot)}</span><span class="c-select-arrow">${ICON.chevronDown}</span></button></label>
        </div>
        <p class="phint" data-r="ssOver"></p>
        <div class="mfoot" style="justify-content:flex-end; gap:10px;"><button data-action="modal-close">${esc(t('cancel'))}</button>
          <button class="primary" data-action="ss-save">${esc(t('ss_save'))}</button></div></div>`;
      this._showModal();
      this._ssRefresh();
    }
    _ssRefresh() {
      const m = this._r.modal; if (!m || !this._ss) return;
      const old = this._profiles().find(x => x.slot === this._ss.slot);
      const v = m.querySelector('[data-r="ssSlot"]'); if (v) v.textContent = this._ss.slot;
      const o = m.querySelector('[data-r="ssOver"]'); if (o) o.textContent = old ? this._t('ss_over', { x: this._ss.slot, n: old.name }) : '';
      const nm = m.querySelector('[data-r="ssName"]'); if (nm) nm.placeholder = `${this._t('pf_default')} ${this._ss.slot}`;
    }
    _ssSlotDrop(btn) {
      const slots = this._slots();
      const items = slots.map(x => { const p = this._profiles().find(y => y.slot === x); return { value: x, label: x, sub: p ? p.name : '' }; });
      this._openCustomDropdown(btn, items, this._ss?.slot || '', val => { if (this._ss) { this._ss.slot = val; this._ssRefresh(); } }, this._t('ss_slot'));
    }
    async _ssSave() {
      const ss = this._ss; if (!ss || ss.busy) return;
      const t = (k, p) => this._t(k, p), s = this._state();
      if (!s.online) return this._toast(t('pm_c_link'));
      if (!this._memOk()) return this._toast(t('pf_no_mem'));
      const nmEl = this._r.modal.querySelector('[data-r="ssName"]');
      const name = String(nmEl?.value || '').trim() || `${t('pf_default')} ${ss.slot}`;
      ss.busy = true;
      try {
        await this._call('select', 'select_option', { entity_id: this._ent('mem_slot'), option: ss.slot });
        await sleep(400);
        await this._call('button', 'press', { entity_id: this._ent('mem_save') });
        const ov = {}; const val = (k, e) => { const n = this._nReal(e); if (Number.isFinite(n)) ov[k] = n; };
        PM_FIELDS.forEach(f => val(f.k, f.e));
        this._profiles().filter(x => x.slot === ss.slot).forEach(x => this._profOp({ op: 'del', id: x.id }));
        const rec = { id: `p${Date.now().toString(36)}`, name, slot: ss.slot, chem: 'life', snap: true, ov, written: true, writtenAt: Date.now() };
        this._profOp({ op: 'put', rec });
        this._profile = { label: name, slot: ss.slot, started: null }; this._save('profile', this._profile);
        this._log(t('ev_slot_saved', { x: `${ss.slot} · ${name}` }));
        this._closeModal(); this._profSig = '';
        this._toast(t('ss_done', { x: `${ss.slot} · ${name}` }));
        this._update();
      } catch (_) { ss.busy = false; this._toast(t('failed')); }
      return undefined;
    }
    _setPress(id) {
      const name = this._entName(id), code = this._code(this._hass?.states?.[id]?.attributes?.friendly_name);
      if (code === 'save to slot') return this._openSaveSlot();
      if (code === 'refresh') {
        this._call('button', 'press', { entity_id: id }).then(() => this._toast(this._t('set_saved', { x: name })), () => this._toast(this._t('toast_err')));
        return;
      }
      this._confirmAsk(this._t('set_confirm', { x: name }), this._t('set_press'), () => {
        this._call('button', 'press', { entity_id: id }).then(() => this._toast(this._t('set_saved', { x: name })), () => this._toast(this._t('toast_err')));
      }, false);
    }
    _drawStats() {
      const el = this._r.stats; if (!el) return;
      const pts = this._series(); const t = k => this._t(k);
      const mx = k => pts.length ? Math.max(...pts.map(x => x[k])) : NaN;
      const avg = pts.length ? pts.reduce((a, x) => a + x.p, 0) / pts.length : NaN;
      let wh = 0; for (let n = 1; n < pts.length; n++) wh += pts[n - 1].p * (pts[n].t - pts[n - 1].t) / 3600000;
      const cell = (l, v) => `<div><small>${esc(l)}</small><b>${esc(v)}</b></div>`;
      this._html(el, cell(t('st_vmax'), `${this._f(mx('v'), 2)} ${t('v')}`) + cell(t('st_imax'), `${this._f(mx('i'), 2)} ${t('a')}`) +
        cell(t('st_pmax'), `${this._f(mx('p'), 1)} ${t('w')}`) + cell(t('st_pavg'), `${this._f(avg, 1)} ${t('w')}`) +
        cell(t('st_wh'), `${this._f(wh, 2)} ${t('wh')}`) + cell(t('st_win'), String(this._minutes)));
    }
    _drawEvents() {
      const el = this._r.events; if (!el) return;
      if (!this._events.length) { this._html(el, `<li class="none">${esc(this._t('no_events'))}</li>`); return; }
      this._html(el, this._events.map(e => {
        const d = new Date(e.t);
        return `<li class="${esc(e.level)}"><time>${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}</time><span>${esc(e.text)}</span></li>`;
      }).join(''));
    }
    async _loadHistory() {
      if (this._histLoaded || !this._hass?.callApi) return;
      const keys = ['voltage', 'current', 'power'], ids = keys.map(k => this._ent(k)).filter(Boolean);
      if (ids.length < 3) return;
      this._histLoaded = true;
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

    /* ---- profiles: one per module program (memory slot), settings written after confirmation ---- */
    _slots() {
      const opts = this._attr('mem_slot', 'options');
      if (Array.isArray(opts) && opts.length) return opts.map(String);
      const n = clamp(Math.round(Number(this._cfg.memory_slots) || 10), 1, 20);
      return Array.from({ length: n }, (_, k) => `M${k}`);
    }
    _profiles() { const l = this._load('profiles', []); return Array.isArray(l) ? l.filter(x => x && x.id && x.slot) : []; }
    _avail(k) { const st = this._st(k); return !!st && String(st.state).toLowerCase() !== 'unavailable'; }
    _memOk() { return this._avail('mem_slot') && this._avail('mem_save'); }
    _chemDef(chem) {
      const d = PROFILES[chem]; if (!d) return null;
      if (d.targets) return d;
      return { ...d, targets: d.subtypes.map(x => ({ id: x.id, key: x.name, cv: x.cv })), defTarget: d.defSubtype };
    }
    _chemName(chem) { return chem === 'lead' ? this._t('pm_chem_lead') : this._t('pm_chem_life'); }
    _profSummary(pr) {
      const t = k => this._t(k), def = this._chemDef(pr.chem); if (!def) return [];
      if (pr.snap) {
        const o = pr.ov || {}, f = (v, d, u) => (Number.isFinite(v) ? `${v.toFixed(d)} ${t(u)}` : '');
        return [t('ss_snap'), f(o.v, 2, 'v'), f(o.i, 2, 'a'), Number.isFinite(o.ovp) ? `OVP ${o.ovp.toFixed(1)}` : '', Number.isFinite(o.ocp) ? `OCP ${o.ocp.toFixed(1)}` : ''].filter(Boolean);
      }
      const cfg = def.configs.find(c => c.id === pr.cfg) || def.configs[0];
      const tgt = def.targets.find(c => c.id === pr.target) || def.targets[0];
      const ah = Number(String(pr.ah ?? '').replace(',', '.'));
      const ov = pr.ov || {}, fin = Number.isFinite;
      const v = fin(ov.v) ? ov.v : cfg.cells * tgt.cv;
      const i = fin(ov.i) ? ov.i : (fin(ah) && ah > 0 ? ah * Number(pr.rate || def.defRate) : NaN);
      const out = [this._chemName(pr.chem), t(cfg.label || cfg.key), `${v.toFixed(2)} ${t('v')}`];
      if (fin(i)) out.push(`${i.toFixed(2)} ${t('a')}`);
      if (fin(ah) && ah > 0) out.push(`${ah} ${t('ah_unit')}`);
      if (Object.keys(ov).length) out.push(t('pf_manual'));
      return out;
    }
    _renderProfiles() {
      const body = this._r.profBody; if (!body) return;
      const t = (k, p) => this._t(k, p), slots = this._slots();
      const list = this._profiles().sort((a, b) => slots.indexOf(a.slot) - slots.indexOf(b.slot));
      const memOk = this._memOk(), canLoad = memOk && this._avail('mem_recall'), outOn = !!this._state().on;
      const sig = JSON.stringify([slots, list, memOk, canLoad, this._ro, outOn]);
      if (sig === this._profSig) return;
      this._profSig = sig;
      const used = new Set(list.map(x => x.slot));
      const full = slots.every(x => used.has(x));
      const chips = slots.map(x => `<i class="${used.has(x) ? 'used' : ''}">${esc(x)}</i>`).join('');
      const cards = list.map(pr => `<div class="glass pcard">
          <div class="pcard-top"><span class="pslot">${esc(pr.slot)}</span><span class="pname">${esc(pr.name)}</span>
            <span class="pstate ${pr.written ? 'ok' : ''}">${esc(t(pr.written ? 'pf_written' : 'pf_not_written', { x: pr.slot }))}</span></div>
          <div class="pmeta">${this._profSummary(pr).map(x => `<span>${esc(x)}</span>`).join('')}</div>
          ${this._ro ? '' : `<div class="pact">${pr.written && canLoad ? `<button class="pbtn primary" data-action="pf-load" data-id="${esc(pr.id)}"${outOn ? ` disabled title="${esc(t('pf_load_off'))}"` : ''}>${ICON.check}${esc(t('pf_load'))}</button>` : ''}
            <button class="pbtn ${pr.written && canLoad ? '' : 'primary'}" data-action="pf-open" data-id="${esc(pr.id)}">${esc(t('pf_edit'))}</button>
            <button class="pbtn danger" data-action="pf-del" data-id="${esc(pr.id)}">${esc(t('pf_del'))}</button></div>`}
        </div>`).join('');
      body.innerHTML = `<div class="glass phead">
          <div><h3>${ICON.profiles}${esc(t('pf_title'))}</h3><p>${esc(t('pf_sub', { n: used.size, m: slots.length }))}</p>
            <div class="pslots">${chips}</div></div>
          ${this._ro ? '' : `<button class="pbtn primary" data-action="pf-new" ${full ? 'disabled' : ''} title="${esc(full ? t('pf_full') : t('pf_new'))}">${ICON.plus}${esc(t('pf_new'))}</button>`}
        </div>
        ${memOk ? '' : `<div class="glass pnote">${esc(t('pf_no_mem'))}</div>`}
        ${list.length ? `<div class="pgrid">${cards}</div>` : `<div class="glass pempty">${esc(t('pf_empty'))}</div>`}`;
    }
    _deleteProfile(id) {
      const pr = this._profiles().find(x => x.id === id); if (!pr) return;
      this._confirmAsk(this._t('pf_del_q', { x: pr.name }), this._t('pf_del'), () => {
        this._profOp({ op: 'del', id });
        this._profSig = ''; this._renderProfiles();
      }, true, this._t('pf_title'));
    }
    /* loads an already written program from the module memory */
    async _loadProfile(id) {
      const pr = this._profiles().find(x => x.id === id), s = this._state();
      if (!pr || !this._memOk()) return;
      if (!s.online) return this._toast(this._t('pm_c_link'));
      if (s.on) return this._toast(this._t('pf_load_off'));
      try {
        await this._call('select', 'select_option', { entity_id: this._ent('mem_slot'), option: pr.slot });
        await sleep(350);
        if (pr.slot !== 'M0' && this._avail('mem_recall')) {
          await this._call('button', 'press', { entity_id: this._ent('mem_recall') });
        } else {
          const prevPm = this._pm;
          this._pm = { ...pr, ov: { ...(pr.ov || {}) } };
          const p = this._calc();
          this._pm = prevPm;
          if (p) {
            if (this._ok('voltage_set')) await this._setNumber('voltage_set', p.v);
            if (this._ok('current_set')) await this._setNumber('current_set', p.i);
            if (this._ok('ovp')) await this._setNumber('ovp', p.ovp);
            if (this._ok('ocp')) await this._setNumber('ocp', p.ocp);
            if (this._ok('otp')) await this._setNumber('otp', p.otp);
            if (this._ok('oah')) await this._setNumber('oah', p.oah);
            if (this._ok('ohp_h')) await this._setNumber('ohp_h', p.ohpH);
            if (this._ok('ohp_m')) await this._setNumber('ohp_m', p.ohpM);
            if (this._ok('cutoff_current')) await this._setNumber('cutoff_current', p.cutI);
            if (this._ok('cutoff_delay')) await this._setNumber('cutoff_delay', p.cutS);
          }
          if (this._avail('refresh')) await this._call('button', 'press', { entity_id: this._ent('refresh') });
        }
        this._profile = { label: pr.name, slot: pr.slot, started: null }; this._save('profile', this._profile);
        this._log(this._t('ev_slot_loaded', { x: `${pr.slot} · ${pr.name}` }));
        this._toggleLock(true);
        this._toast(this._t('pf_load_device', { x: pr.slot }));
      } catch (_) { this._toast(this._t('failed')); }
      return undefined;
    }
    _confirmAsk(msg, btn, cb, danger = true, title) {
      this._confirmCb = cb;
      this._r.modal.innerHTML = `<div class="mcard confirm-card" role="dialog" aria-modal="true">
        <div class="mhead"><h3>${esc(title || this._t('confirm_title'))}</h3><button class="x" data-action="modal-close" aria-label="${esc(this._t('cancel'))}">✕</button></div>
        <div class="confirm-body"><p class="confirm-msg">${esc(msg)}</p></div>
        <div class="mfoot" style="justify-content:flex-end; gap:10px;">
          <button data-action="modal-close">${esc(this._t('cancel'))}</button>
          <button class="primary${danger ? ' danger-btn' : ''}" data-action="confirm-ok">${esc(btn)}</button></div></div>`;
      this._showModal();
    }

    _openProfile(o = {}) {
      const chem = PROFILES[o.chem] ? o.chem : 'life';
      const def = this._chemDef(chem), t = (k, p) => this._t(k, p);
      const has = (list, id) => list.some(x => x.id === id);
      const slots = this._slots();
      const taken = new Set(this._profiles().filter(x => x.id !== o.id).map(x => x.slot));
      const free = slots.filter(x => !taken.has(x));
      const slot = free.includes(o.slot) ? o.slot : free[0];
      if (!slot) return this._toast(t('pf_full'));
      this._pm = {
        id: o.id || null, name: o.name ?? '', slot, chem,
        cfg: has(def.configs, o.cfg) ? o.cfg : (has(def.configs, def.defCfg) ? def.defCfg : def.configs[0].id),
        target: has(def.targets, o.target) ? o.target : def.defTarget,
        rate: def.rates.includes(Number(o.rate)) ? Number(o.rate) : def.defRate,
        ah: o.ah ?? '', writeSlot: o.writeSlot !== false, confirmed: false, busy: false, status: '', kind: '',
        ov: { ...(o.ov || {}) }, ask: null, owOk: false
      };
      const pm = this._pm, memOk = this._memOk();
      const cfgLabel = c => t(c.label || c.key);
      const tgtLabel = c => `${c.key ? `${t(c.key)} · ` : ''}${c.cv.toFixed(2)} ${t('v')} ${t('cell')}`;
      const optsCfg = def.configs.map(c => `<option value="${c.id}" ${c.id === pm.cfg ? 'selected' : ''}>${esc(cfgLabel(c))}</option>`).join('');
      const optsTgt = def.targets.map(c => `<option value="${c.id}" ${c.id === pm.target ? 'selected' : ''}>${esc(tgtLabel(c))}</option>`).join('');
      const optsRate = def.rates.map(c => `<option value="${c}" ${c === pm.rate ? 'selected' : ''}>${c} C</option>`).join('');
      const optsSlot = free.map(x => `<option value="${esc(x)}" ${x === pm.slot ? 'selected' : ''}>${esc(x)}</option>`).join('');
      this._r.modal.innerHTML = `<div class="mcard" role="document">
        <div class="mhead"><h3>${esc(t(pm.id ? 'pf_edit_title' : 'pf_new_title'))}</h3><button class="x" data-action="modal-close" aria-label="${esc(t('cancel'))}">✕</button></div>
        <div class="fields">
          <label>${esc(t('pf_name'))}<input type="text" maxlength="40" data-pm="name" value="${esc(pm.name)}" placeholder="${esc(`${t('pf_default')} ${pm.slot}`)}"></label>
          <label>${esc(t('pf_slot'))}
            <button type="button" class="c-select-btn" data-action="open-pm-drop" data-k="slot">
              <span class="c-select-val">${esc(pm.slot)}</span>
              <span class="c-select-arrow">${ICON.chevronDown}</span>
            </button>
          </label>
        </div>
        <div class="seg"><button class="${chem === 'life' ? 'act' : ''}" data-action="pm-chem" data-chem="life">${esc(t('pm_chem_life'))}</button>
          <button class="${chem === 'lead' ? 'act' : ''}" data-action="pm-chem" data-chem="lead">${esc(t('pm_chem_lead'))}</button></div>
        <div class="fields">
          <label>${esc(t('pm_cfg'))}
            <button type="button" class="c-select-btn" data-action="open-pm-drop" data-k="cfg">
              <span class="c-select-val">${esc(cfgLabel(def.configs.find(c => c.id === pm.cfg) || def.configs[0]))}</span>
              <span class="c-select-arrow">${ICON.chevronDown}</span>
            </button>
          </label>
          <label>${esc(t('pm_target'))}
            <button type="button" class="c-select-btn" data-action="open-pm-drop" data-k="target">
              <span class="c-select-val">${esc(tgtLabel(def.targets.find(c => c.id === pm.target) || def.targets[0]))}</span>
              <span class="c-select-arrow">${ICON.chevronDown}</span>
            </button>
          </label>
          <label>${esc(t('pm_ah'))}<input type="number" inputmode="decimal" min="1" step="0.1" data-pm="ah" value="${esc(pm.ah)}"></label>
          <label>${esc(t('pm_rate'))}
            <button type="button" class="c-select-btn" data-action="open-pm-drop" data-k="rate">
              <span class="c-select-val">${esc(`${pm.rate} C`)}</span>
              <span class="c-select-arrow">${ICON.chevronDown}</span>
            </button>
          </label>
        </div>
        <h4 class="ph4">${esc(t('pm_params'))}<button class="preset-all" data-action="pm-reset-all" data-r="pmResetAll">↺ ${esc(t('pm_reset_all'))}</button></h4>
        <p class="phint">${esc(t('pm_manual_hint'))}</p>
        <div class="ptable pedit" data-r="pmTable">${PM_FIELDS.map(f => `<div class="prow" data-k="${f.k}">
          <span class="plbl">${esc(t(f.l))}</span>
          <span class="pin"><input type="number" inputmode="decimal" step="${f.st}" min="0" data-pm="ov" data-k="${f.k}"><em>${esc(f.u ? t(f.u) : '')}</em></span>
          <button class="preset" data-action="pm-reset" data-k="${f.k}" title="${esc(t('pm_reset'))}">↺</button>
          <span class="skip"></span></div>`).join('')}</div>
        <h4>${esc(t('pm_checks'))}</h4><ul class="checks" data-r="pmChecks"></ul>
        <div class="hw">${esc(t('pm_hw'))}</div>
        ${memOk ? `<label class="confirm"><input type="checkbox" data-pm="writeslot" ${pm.writeSlot ? 'checked' : ''}><span data-r="pmWsLbl">${esc(t('pf_write_slot', { x: pm.slot }))}</span></label>`
          : `<div class="pnote">${esc(t('pf_no_mem'))}</div>`}
        <label class="confirm"><input type="checkbox" data-pm="confirm"><span>${esc(t('pm_confirm'))}</span></label>
        <div class="pask" data-r="pmAsk" hidden><p data-r="pmAskTxt"></p>
          <div><button class="pbtn" data-action="pm-ow-no">${esc(t('cancel'))}</button><button class="pbtn danger" data-action="pm-ow-yes">${esc(t('pf_overwrite'))}</button></div></div>
        <div class="mstatus" data-r="pmStatus"></div>
        <div class="mfoot"><button data-action="modal-close">${esc(t('cancel'))}</button>
          <button data-action="pm-save" data-r="pmSave">${esc(t('pf_save'))}</button>
          <button data-action="pm-apply" data-r="pmApply">${esc(t('apply'))}</button>
          <button class="primary" data-action="pm-apply-on" data-r="pmApplyOn">${esc(t('apply_on'))}</button></div></div>`;
      ['pmTable', 'pmChecks', 'pmStatus', 'pmApply', 'pmApplyOn', 'pmSave', 'pmWsLbl', 'pmAsk', 'pmAskTxt', 'pmResetAll'].forEach(k => { this._r[k] = this._r.modal.querySelector(`[data-r="${k}"]`); });
      this._showModal();
      this._pmRefresh();
      return undefined;
    }
    /* opens the modal over the visible viewport even when a Home Assistant ancestor
       (transform, containment) would otherwise anchor the fixed overlay to the card */
    _showModal() {
      const m = this._r.modal; if (!m) return;
      this.shadowRoot.querySelector('.shell')?.classList.add('modal-open');
      m.classList.add('show');
      this._fitModal();
      if (!this._modalTouchLock) {
        this._modalTouchLock = e => {
          const inside = e.target.closest?.('.mcard') || e.target.closest?.('.c-popover-menu');
          if (!inside) {
            if (e.cancelable) e.preventDefault();
            e.stopPropagation();
            return;
          }
          e.stopPropagation();
        };
      }
      m.addEventListener('touchmove', this._modalTouchLock, { passive: false });
      m.addEventListener('touchstart', this._modalTouchLock, { passive: true });
      m.addEventListener('wheel', this._modalTouchLock, { passive: false });
      m.addEventListener('pointerdown', this._modalTouchLock, { passive: true });
      m.addEventListener('pointermove', this._modalTouchLock, { passive: true });

      if (!this._fitBound) {
        this._fitBound = () => {
          this._fitModal();
          const act = this.shadowRoot?.activeElement;
          if (act && act.matches && act.matches('.mcard input, .mcard button')) {
            act.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        };
        window.addEventListener('resize', this._fitBound);
        window.addEventListener('scroll', this._fitBound, true);
        window.visualViewport?.addEventListener('resize', this._fitBound);
      }
    }
    _fitModal() {
      const m = this._r.modal; if (!m || !m.classList.contains('show')) return;
      m.style.top = m.style.left = m.style.width = m.style.height = ''; m.style.inset = '';
      const r = m.getBoundingClientRect(), vv = window.visualViewport;
      const vw = vv ? vv.width : window.innerWidth;
      const vh = vv ? vv.height : window.innerHeight;
      const top = vv ? vv.offsetTop : 0;
      const left = vv ? vv.offsetLeft : 0;
      m.style.position = 'fixed';
      m.style.top = `${top}px`;
      m.style.left = `${left}px`;
      m.style.width = `${vw}px`;
      m.style.height = `${vh}px`;
      const card = m.querySelector('.mcard');
      if (card) {
        card.style.maxHeight = `${Math.floor(vh - 36)}px`;
      }
    }
    _closeModal() {
      this._pm = null; this._confirmCb = null;
      this.shadowRoot.querySelector('.shell')?.classList.remove('modal-open');
      if (this._modalTouchLock && this._r.modal) {
        this._r.modal.removeEventListener('touchmove', this._modalTouchLock);
        this._r.modal.removeEventListener('touchstart', this._modalTouchLock);
        this._r.modal.removeEventListener('wheel', this._modalTouchLock);
        this._r.modal.removeEventListener('pointerdown', this._modalTouchLock);
        this._r.modal.removeEventListener('pointermove', this._modalTouchLock);
      }
      this._closeCustomDropdown();
      this._r.modal.classList.remove('show');
      this._r.modal.innerHTML = '';
      if (this._fitBound) {
        window.removeEventListener('resize', this._fitBound);
        window.removeEventListener('scroll', this._fitBound, true);
        window.visualViewport?.removeEventListener('resize', this._fitBound);
        this._fitBound = null;
      }
    }
    /* The profile last applied, only while the PSU still holds exactly its values (V, I, OVP, OCP);
       any change from the panel, the card or Home Assistant hides the program number and name */
    _profExpect(pr) {
      if (!pr || !PROFILES[pr.chem]) return null;
      const prev = this._pm;
      try {
        this._pm = { ...pr, ov: { ...(pr.ov || {}) }, rate: pr.rate || this._chemDef(pr.chem).defRate };
        const def = this._chemDef(pr.chem);
        if (!def.configs.some(c => c.id === this._pm.cfg)) this._pm.cfg = def.defCfg || def.configs[0].id;
        if (!def.targets.some(c => c.id === this._pm.target)) this._pm.target = def.defTarget;
        return this._calc();
      } catch (_) { return null; } finally { this._pm = prev; }
    }
    _matchedProfile() {
      const a = this._profile; if (!a) return null;
      const pr = this._profiles().find(x => x.name === a.label && x.slot === a.slot) || this._profiles().find(x => x.name === a.label);
      if (!pr) return null;
      const p = this._profExpect(pr); if (!p) return null;
      const near = (k, v, tol) => !Number.isFinite(v) || !this._ok(k) || Math.abs(this._n(k) - v) <= tol;
      return near('voltage_set', p.v, 0.011) && near('current_set', p.i, 0.011) && near('ovp', p.ovp, 0.051) && near('ocp', p.ocp, 0.051) ? pr : null;
    }
    /* quick settings: pick one of the profiles created on the Profiles page */
    _updateQuickProfiles(s) {
      const btn = this._r.qProfBtn, valEl = this._r.qProfVal; if (!btn || !valEl) return;
      const t = (k, p) => this._t(k, p), slots = this._slots();
      const list = this._profiles().sort((a, b) => slots.indexOf(a.slot) - slots.indexOf(b.slot));
      const cur = this._matchedProfile();
      const label = cur ? `${cur.slot} · ${cur.name}` : (list.length ? t('qp_choose') : t('qp_none'));
      if (valEl.textContent !== label) this._txt(valEl, label);
      btn.classList.toggle('act', !!cur);
      this._prop(btn, 'disabled', !!this._ro || !s.espOnline || !!s.on);
      this._prop(btn, 'title', s.on ? t('pf_load_off') : t('qp_label'));
      if (this._r.psuProfCaption) this._r.psuProfCaption.classList.toggle('dis', !!s.on);
    }
    _openQuickProfileDropdown(btn) {
      const s = this._state();
      if (this._ro || !s.espOnline) return;
      if (s.on) return this._toast(this._t('pf_load_off'));
      const t = (k, p) => this._t(k, p), slots = this._slots();
      const list = this._profiles().sort((a, b) => slots.indexOf(a.slot) - slots.indexOf(b.slot));
      const cur = this._matchedProfile();
      const items = list.map(x => ({
        value: x.id,
        label: `${x.slot} · ${x.name}`,
        sub: x.written ? t('pf_written') : t('pf_not_written')
      }));
      if (!this._ro && list.length < slots.length) {
        items.push({ value: '__new', label: t('qp_new'), sub: '' });
      }
      this._openCustomDropdown(btn, items, cur?.id || '', id => {
        this._quickProfileSelect(id);
      }, t('qp_label'), true);
    }
    _quickProfileSelect(id) {
      if (!id) return;
      if (id === '__new') return this._openProfile({});
      const pr = this._profiles().find(x => x.id === id); if (!pr) return;
      const s = this._state(), canLoad = pr.written && this._memOk();
      if (s.on) return this._toast(this._t('pf_load_off'));
      if (!canLoad) return this._openProfile(pr); /* not in module memory yet */
      return this._confirmAsk(this._t('qp_load_q', { x: `${pr.slot} · ${pr.name}` }), this._t('pf_load'), () => this._loadProfile(pr.id), false, this._t('pf_title'));
    }
    _openPmDropdown(btn, k) {
      const pm = this._pm; if (!pm) return;
      const def = this._chemDef(pm.chem), t = (k, p) => this._t(k, p);
      let items = [], title = '';
      if (k === 'slot') {
        title = t('pf_slot');
        const slots = this._slots();
        const taken = new Set(this._profiles().filter(x => x.id !== pm.id).map(x => x.slot));
        const free = slots.filter(x => !taken.has(x) || x === pm.slot);
        items = free.map(s => ({ value: s, label: s }));
      } else if (k === 'cfg') {
        title = t('pm_cfg');
        items = def.configs.map(c => ({ value: c.id, label: t(c.label || c.key) }));
      } else if (k === 'target') {
        title = t('pm_target');
        items = def.targets.map(c => ({
          value: c.id,
          label: `${c.key ? `${t(c.key)} · ` : ''}${c.cv.toFixed(2)} ${t('v')} ${t('cell')}`
        }));
      } else if (k === 'rate') {
        title = t('pm_rate');
        items = def.rates.map(r => ({ value: String(r), label: `${r} C` }));
      }
      this._openCustomDropdown(btn, items, String(pm[k]), val => {
        if (k === 'rate') pm.rate = Number(val);
        else pm[k] = val;
        if (k === 'slot') {
          if (this._r.pmWsLbl) this._txt(this._r.pmWsLbl, this._t('pf_write_slot', { x: pm.slot }));
          const nm = this._r.modal.querySelector('[data-pm="name"]');
          if (nm) nm.placeholder = `${this._t('pf_default')} ${pm.slot}`;
        }
        this._openProfile(this._pm);
      }, title);
    }
    _openSettingDropdown(btn) {
      const id = btn.dataset.eid; if (!id) return;
      const st = this._hass?.states?.[id]; if (!st) return;
      const opts = st.attributes?.options || [];
      const cur = this._eff(id);
      const name = this._entName(id);
      const items = opts.map(o => ({ value: o, label: o }));
      this._openCustomDropdown(btn, items, cur, val => {
        this._call('select', 'select_option', { entity_id: id, option: val }).catch(() => {
          this._toast(this._t('toast_err'));
        });
      }, name);
    }
    _openCustomDropdown(triggerEl, items, selectedValue, onSelect, headerTitle, centered = false) {
      const pop = this._r.dropPopover; if (!pop) return;
      this._closeCustomDropdown();
      const t = k => this._t(k);
      pop.innerHTML = `<div class="c-popover-backdrop" data-action="close-cpopover"></div>
        <div class="c-popover-menu ${centered ? 'centered' : ''}" data-r="cpopMenu" role="dialog" aria-modal="true">
          <div class="c-popover-head">
            <span class="c-popover-title">${esc(headerTitle || t('choose_opt') || 'Виберіть')}</span>
            <button type="button" class="c-popover-close" data-action="close-cpopover" aria-label="${esc(t('cancel'))}">✕</button>
          </div>
          <div class="c-popover-list">
            ${items.map(it => `
              <button type="button" class="c-popover-item ${it.value === selectedValue ? 'act' : ''}" data-val="${esc(it.value)}" data-action="cpop-item">
                <span class="c-pop-label">${esc(it.label)}</span>
                ${it.sub ? `<span class="c-pop-sub">${esc(it.sub)}</span>` : ''}
                ${it.value === selectedValue ? `<span class="c-pop-check">${ICON.check}</span>` : ''}
              </button>
            `).join('')}
          </div>
        </div>`;
      pop.classList.add('show');

      const menu = pop.querySelector('[data-r="cpopMenu"]');
      if (menu && !centered && triggerEl) {
        const rect = triggerEl.getBoundingClientRect();
        const vw = window.innerWidth, vh = window.innerHeight;
        const width = Math.min(Math.max(rect.width, 240), vw - 24);
        let left = rect.left;
        if (left + width > vw - 12) left = Math.max(12, rect.right - width);
        if (left < 12) left = 12;

        menu.style.width = `${width}px`;
        menu.style.left = `${left}px`;

        const spaceBelow = vh - rect.bottom - 12;
        const spaceAbove = rect.top - 12;

        if (spaceBelow < 200 && spaceAbove > spaceBelow) {
          menu.style.bottom = `${vh - rect.top + 6}px`;
          menu.style.top = 'auto';
          menu.style.maxHeight = `${Math.min(320, spaceAbove)}px`;
        } else {
          menu.style.top = `${rect.bottom + 6}px`;
          menu.style.bottom = 'auto';
          menu.style.maxHeight = `${Math.min(320, Math.max(160, spaceBelow))}px`;
        }
      }

      this._cpopSelectCb = val => {
        this._closeCustomDropdown();
        if (onSelect) onSelect(val);
      };
    }
    _closeCustomDropdown() {
      const pop = this._r.dropPopover; if (!pop) return;
      pop.classList.remove('show');
      pop.innerHTML = '';
      this._cpopSelectCb = null;
    }
    _pmInput(el) {
      const pm = this._pm; if (!pm) return;
      const k = el.dataset.pm;
      if (k === 'confirm') pm.confirmed = el.checked;
      else if (k === 'writeslot') pm.writeSlot = el.checked;
      else if (k === 'rate') pm.rate = Number(el.value);
      else if (k === 'ov') {
        const n = Number(String(el.value).replace(',', '.'));
        if (el.value === '' || !Number.isFinite(n)) delete pm.ov[el.dataset.k]; else pm.ov[el.dataset.k] = n;
      }
      else pm[k] = el.value;
      if (k === 'slot') {
        if (this._r.pmWsLbl) this._txt(this._r.pmWsLbl, this._t('pf_write_slot', { x: pm.slot }));
        const nm = this._r.modal.querySelector('[data-pm="name"]'); if (nm) nm.placeholder = `${this._t('pf_default')} ${pm.slot}`;
      }
      this._pmRefresh();
    }
    /* stores the profile in the card, bound to its module program */
    _pmStore() {
      const pm = this._pm, list = this._profiles();
      if (list.some(x => x.slot === pm.slot && x.id !== pm.id)) { this._toast(this._t('pf_full')); return null; }
      const name = String(pm.name || '').trim() || `${this._t('pf_default')} ${pm.slot}`;
      const n = list.findIndex(x => x.id === (pm.id || ''));
      const old = n >= 0 ? list[n] : null;
      const rec = { id: pm.id || `p${Date.now().toString(36)}`, name, slot: pm.slot, chem: pm.chem, cfg: pm.cfg, target: pm.target, rate: pm.rate, ah: pm.ah,
        ov: { ...pm.ov }, written: !!(old && old.written && old.slot === pm.slot), writtenAt: old && old.slot === pm.slot ? old.writtenAt || null : null };
      this._profOp({ op: 'put', rec });
      pm.id = rec.id; pm.name = name; this._profSig = ''; this._renderProfiles();
      return rec;
    }
    _markWritten(id) {
      if (!this._profiles().some(x => x.id === id)) return;
      this._profOp({ op: 'mark', id, at: Date.now() });
      this._profSig = ''; this._renderProfiles();
    }
    _slotWritten(slot) { return this._profiles().some(x => x.slot === slot && x.written); }
    async _pmSave() {
      const pm = this._pm; if (!pm || pm.busy) return;
      const p = this._calc();
      const s = this._state();
      const rec = this._pmStore(); if (!rec) return;

      if (pm.writeSlot && this._memOk() && s.espOnline) {
        if (s.on) {
          this._toast(this._t('pf_save_off_first'));
          return;
        }
        /* the module program gets only a complete and consistent set of values */
        if (!p.valsOk || !p.limOk || !p.inRange) {
          this._toast(this._t('pf_save_incomplete'));
          return;
        }
        pm.busy = true;
        if (this._r.pmSave) this._r.pmSave.disabled = true;
        if (this._r.pmStatus) {
          this._r.pmStatus.className = 'mstatus';
          this._txt(this._r.pmStatus, this._t('applying'));
        }
        const plan = [];
        const add = (key, value) => { if (this._ok(key) && Number.isFinite(value)) plan.push([key, value]); };
        const oldOvp = this._n('ovp'), oldOcp = this._n('ocp');
        if (!(oldOvp >= p.ovp)) add('ovp', p.ovp);
        add('voltage_set', p.v); add('ovp', p.ovp);
        if (!(oldOcp >= p.ocp)) add('ocp', p.ocp);
        add('current_set', p.i); add('ocp', p.ocp);
        add('otp', p.otp); add('oah', p.oah); add('ohp_h', p.ohpH); add('ohp_m', p.ohpM);
        add('cutoff_current', p.cutI); add('cutoff_delay', p.cutS);

        try {
          for (const [key, value] of plan) { await this._setNumber(key, value); await sleep(150); }
          const cut = this._ent('cutoff_enable');
          if (cut && this._ok('cutoff_enable')) await this._call('switch', 'turn_on', { entity_id: cut });

          await this._call('select', 'select_option', { entity_id: this._ent('mem_slot'), option: rec.slot });
          await sleep(350);
          await this._call('button', 'press', { entity_id: this._ent('mem_save') });
          await sleep(400);

          this._markWritten(rec.id);
          this._log(this._t('ev_slot_saved', { x: rec.slot }));
          this._toast(this._t('pf_saved_mem', { x: rec.slot }));
          this._closeModal();
        } catch (_) {
          this._toast(this._t('failed'));
          pm.busy = false;
          if (this._r.pmSave) this._r.pmSave.disabled = false;
          this._pmRefresh();
        }
      } else {
        this._toast(this._t('pf_saved'));
        this._closeModal();
      }
    }
    _calc() {
      const pm = this._pm, def = this._chemDef(pm.chem);
      const cfg = def.configs.find(c => c.id === pm.cfg), tgt = def.targets.find(c => c.id === pm.target);
      const ah = Number(String(pm.ah).replace(',', '.'));
      const maxV = this._setpointMax('v'), maxI = this._setpointMax('i');
      const maxOvp = Number(this._attr('ovp', 'max')) || 62, maxOcp = Number(this._attr('ocp', 'max')) || 21;
      const rnd = (n, d) => Math.round(n * 10 ** d) / 10 ** d;
      const v = rnd(cfg.cells * tgt.cv, 2);
      const iWanted = Number.isFinite(ah) && ah > 0 ? rnd(ah * pm.rate, 2) : NaN;
      const i = Number.isFinite(iWanted) ? Math.min(iWanted, maxI) : NaN;
      /* OVP margin: 0.05 V/cell, but never below OVP_MIN_MARGIN — XY6020L overshoots the setpoint at output turn-on */
      const ovp = rnd(Math.ceil((v + Math.max(0.05 * cfg.cells, OVP_MIN_MARGIN)) * 10) / 10, 1);
      const ocp = Number.isFinite(i) ? Math.min(maxOcp, Math.max(rnd(i + 0.1, 1), rnd(Math.ceil((i * 1.15 + 0.1) * 10) / 10, 1))) : NaN;
      const totalMin = Number.isFinite(i) && i > 0 ? Math.min(99 * 60 + 59, Math.ceil((ah / i) * def.timeFactor * 60)) : NaN;
      const auto = {
        v, i, ovp, ocp, otp: OTP_LIMIT, ah, clipped: Number.isFinite(iWanted) && iWanted > i,
        oah: Number.isFinite(ah) ? rnd(ah * def.ahLimit, 1) : NaN,
        ohpH: Number.isFinite(totalMin) ? Math.floor(totalMin / 60) : NaN, ohpM: Number.isFinite(totalMin) ? totalMin % 60 : NaN,
        cutI: Number.isFinite(ah) ? Math.max(0.05, rnd(ah * def.cutoffC, 2)) : NaN, cutS: 60,
        label: String(pm.name || '').trim() || `${this._chemName(pm.chem)} ${this._t(cfg.label || cfg.key)}`
      };
      const p = { ...auto, auto };
      PM_FIELDS.forEach(f => { if (Number.isFinite(pm.ov?.[f.k])) p[f.k] = pm.ov[f.k]; });
      if (Number.isFinite(pm.ov?.i)) {        /* values that follow the current are recalculated from the hand-set one */
        p.clipped = false;
        const iv = p.i, au = p.auto = { ...auto };
        if (iv > 0) au.ocp = Math.min(maxOcp, Math.max(rnd(iv + 0.1, 1), rnd(Math.ceil((iv * 1.15 + 0.1) * 10) / 10, 1)));
        const tm = iv > 0 && Number.isFinite(ah) ? Math.min(99 * 60 + 59, Math.ceil((ah / iv) * def.timeFactor * 60)) : NaN;
        au.ohpH = Number.isFinite(tm) ? Math.floor(tm / 60) : NaN; au.ohpM = Number.isFinite(tm) ? tm % 60 : NaN;
        ['ocp', 'ohpH', 'ohpM'].forEach(k => { if (!Number.isFinite(pm.ov?.[k])) p[k] = au[k]; });
      }
      const fin = Number.isFinite;
      p.inRange = p.v <= maxV && p.ovp <= maxOvp && (!fin(p.i) || p.i <= maxI) && (!fin(p.ocp) || p.ocp <= maxOcp);
      p.limOk = fin(p.v) && fin(p.ovp) && p.ovp >= p.v && (!fin(p.i) || !fin(p.ocp) || p.ocp >= p.i);
      p.valsOk = ['i', 'oah', 'ohpH', 'ohpM', 'cutI'].every(k => fin(p[k])) && p.i > 0;
      return p;
    }
    _pmChecks(p) {
      const s = this._state();
      return [
        [s.online, 'pm_c_link'], [!s.on, 'pm_c_off'], [s.protKnown && !s.fault, 'pm_c_fault'],
        [['voltage_set', 'current_set', 'ovp', 'ocp'].every(k => this._ok(k)), 'pm_c_ent'],
        [!Number.isFinite(s.temp) || s.temp < OTP_LIMIT - 10, 'pm_c_temp'], [p.inRange, 'pm_c_range'],
        [p.valsOk, 'pm_c_ah'], [p.limOk, 'pm_c_lim']
      ];
    }
    _pmRefresh() {
      if (!this._pm || !this._r.pmTable) return;
      const t = k => this._t(k), p = this._calc();
      const pm = this._pm, focus = this.shadowRoot.activeElement;
      this._r.pmTable.querySelectorAll('.prow').forEach(row => {
        const k = row.dataset.k, f = PM_FIELDS.find(x => x.k === k), inp = row.querySelector('input');
        const man = Number.isFinite(pm.ov[k]);
        if (inp !== focus) inp.value = Number.isFinite(p[k]) ? String(Number(p[k].toFixed(f.d))) : '';
        inp.placeholder = Number.isFinite(p.auto[k]) ? String(Number(p.auto[k].toFixed(f.d))) : '—';
        row.classList.toggle('man', man);
        const miss = f.e && !this._ok(f.e);
        this._txt(row.querySelector('.skip'), miss ? t('skipped') : man ? t('pm_manual') : (k === 'i' && p.clipped ? t('clipped') : t('pm_auto')));
      });
      if (this._r.pmResetAll) this._r.pmResetAll.hidden = !Object.keys(pm.ov).length;
      if (this._r.pmAsk) { this._r.pmAsk.hidden = !pm.ask; if (pm.ask) this._txt(this._r.pmAskTxt, this._t('pf_overwrite_q', { x: pm.slot })); }
      const checks = this._pmChecks(p);
      this._r.pmChecks.innerHTML = checks.map(([ok, k]) => `<li class="${ok ? 'ok' : 'bad'}">${ok ? ICON.check : ICON.cross}<span>${esc(t(k))}</span></li>`).join('');
      const ready = checks.every(c => c[0]) && this._pm.confirmed && !this._pm.busy && !this._pm.ask;
      this._r.pmApply.disabled = !ready; this._r.pmApplyOn.disabled = !ready;
      if (this._r.pmSave) this._r.pmSave.disabled = this._pm.busy;
      this._r.pmStatus.className = `mstatus ${this._pm.kind}`; this._txt(this._r.pmStatus, this._pm.status);
    }
    async _applyProfile(startAfter) {
      const pm = this._pm; if (!pm || pm.busy) return;
      const p = this._calc();
      if (!this._pmChecks(p).every(c => c[0]) || !pm.confirmed) return;
      if (pm.writeSlot && this._memOk() && !pm.owOk && this._slotWritten(pm.slot)) { pm.ask = startAfter ? 'on' : 'plain'; this._pmRefresh(); return; }
      const rec = this._pmStore(); if (!rec) return;
      this._cancelQueued();
      pm.busy = true; pm.kind = ''; pm.status = this._t('applying'); this._pmRefresh();
      const plan = []; const add = (key, value) => { if (this._ok(key) && Number.isFinite(value)) plan.push([key, value]); };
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
          bad = [...expect].filter(([k, v]) => !(Math.abs(this._nReal(k) - v) <= 0.02)).map(([k]) => k);
          if (!bad.length) break;
        }
        if (bad.length) { pm.kind = 'bad'; pm.status = `${this._t('mismatch')}: ${bad.join(', ')}`; }
        else {
          pm.kind = 'ok'; pm.status = this._t('verified');
          this._profile = { label: rec.name, slot: rec.slot, started: null }; this._save('profile', this._profile);
          this._log(this._t('ev_profile', { x: `${rec.slot} · ${rec.name}` }));
          if (pm.writeSlot && this._memOk()) {
            await this._call('select', 'select_option', { entity_id: this._ent('mem_slot'), option: rec.slot });
            await sleep(400);
            await this._call('button', 'press', { entity_id: this._ent('mem_save') });
            this._log(this._t('ev_slot_saved', { x: rec.slot }));
            this._markWritten(rec.id);
          }
          this._toggleLock(true); /* keep V/A locked after a profile so nothing changes by accident */
          if (startAfter) { await sleep(300); this._turnOn(); this._closeModal(); return; }
        }
      } catch (_) { pm.kind = 'bad'; pm.status = this._t('failed'); }
      pm.busy = false; pm.owOk = false; this._pmRefresh();
    }
  }

  /* ------------------------------------------------------------------ */
  /*  Visual editor                                                      */
  /* ------------------------------------------------------------------ */
  /* Everything chosen here is written to the card configuration of the dashboard, so it
     survives a reinstall or update of the plugin. */
  class HaSmartChargerCardEditor extends HTMLElement {
    constructor() { super(); this.attachShadow({ mode: 'open' }); this._config = null; this._hass = null; this._sig = ''; this._sent = ''; }
    setConfig(config) {
      this._config = { ...(config || {}) };
      if (JSON.stringify(this._config) === this._sent) return; /* our own change coming back */
      this._render();
    }
    set hass(hass) {
      this._hass = hass;
      const sig = JSON.stringify([bmsPluginInstalled(), bmsDevices(hass)]);
      if (sig !== this._sig) this._render();
    }
    connectedCallback() {
      if (typeof customElements !== 'undefined' && customElements.whenDefined) {
        customElements.whenDefined(BMS_CARD_TAG).then(() => this._render()).catch(() => {});
      }
    }
    _t(k) {
      const lang = I18N[this._config?.language] ? this._config.language : 'uk';
      return (I18N[lang] || I18N.uk)[k] ?? I18N.uk[k] ?? k;
    }
    _render() {
      if (!this._config) return;
      const t = k => this._t(k), c = this._config;
      const plugin = bmsPluginInstalled(), devices = bmsDevices(this._hass);
      this._sig = JSON.stringify([plugin, devices]);
      const bat = c.battery && typeof c.battery === 'object' ? c.battery : {};
      const dev = bat.device_id ? String(bat.device_id) : '';
      if (dev && !devices.some(d => d.id === dev)) devices.push({ id: dev, name: bmsDeviceName(this._hass, dev) });
      const lang = I18N[c.language] ? c.language : 'uk';
      this.shadowRoot.innerHTML = `<style>
        :host{display:block}
        .ed{display:flex;flex-direction:column;gap:14px;padding:4px 0}
        label{display:flex;flex-direction:column;gap:6px;font-size:14px;font-weight:500;color:var(--primary-text-color)}
        input[type=text],select{font:inherit;padding:10px 12px;border-radius:8px;border:1px solid var(--divider-color,#c7d2e0);background:var(--card-background-color,#fff);color:var(--primary-text-color)}
        .chk{flex-direction:row;align-items:center;gap:10px}
        .sec{border-top:1px solid var(--divider-color,#e2e8f0);padding-top:12px;display:flex;flex-direction:column;gap:12px}
        .sec h4{margin:0;font-size:15px}
        .warn{padding:10px 12px;border-radius:8px;background:#fff7ed;border:1px solid #fed7aa;color:#9a3412;font-size:13px;line-height:1.45}
        .warn a{color:#0a7cff;font-weight:600}
        .hint{margin:0;font-size:12px;line-height:1.45;color:var(--secondary-text-color,#64748b)}
      </style>
      <div class="ed">
        <label>${esc(t('ed_name'))}<input type="text" data-k="name" value="${esc(c.name ?? 'XY6020L')}"></label>
        <label>${esc(t('ed_lang'))}<select data-k="language">
          <option value="uk"${lang === 'uk' ? ' selected' : ''}>Українська</option><option value="en"${lang === 'en' ? ' selected' : ''}>English</option>
        </select></label>
        <div class="sec">
          <h4>${esc(t('ed_battery'))}</h4>
          ${plugin ? '' : `<div class="warn">${esc(t('bat_no_plugin'))} <a href="${BMS_REPO_URL}" target="_blank" rel="noopener noreferrer">${esc(t('bat_install'))}</a></div>`}
          ${devices.length ? `<select data-k="battery">
            <option value="">${esc(t('ed_bat_none'))}</option>
            ${devices.map(d => `<option value="${esc(d.id)}"${d.id === dev ? ' selected' : ''}>${esc(d.name)}</option>`).join('')}
          </select>` : `<p class="hint">${esc(t('bat_no_devices'))}</p>`}
          ${dev ? `<label class="chk"><input type="checkbox" data-k="battery_show"${bat.show !== false ? ' checked' : ''}>${esc(t('bat_show'))}</label>` : ''}
          <p class="hint">${esc(t('ed_bat_hint'))}</p>
        </div>
      </div>`;
      this.shadowRoot.querySelectorAll('[data-k]').forEach(el => el.addEventListener('change', () => this._change(el)));
    }
    _change(el) {
      const c = { ...this._config }, k = el.dataset.k;
      if (k === 'name') { const v = el.value.trim(); if (v) c.name = v; else delete c.name; }
      else if (k === 'language') c.language = el.value;
      else if (k === 'battery' || k === 'battery_show') {
        const bat = { ...(c.battery && typeof c.battery === 'object' ? c.battery : {}) };
        if (k === 'battery') { if (el.value) bat.device_id = el.value; else { delete bat.device_id; delete bat.show; } }
        else if (el.checked) delete bat.show; else bat.show = false;
        if (Object.keys(bat).length) c.battery = bat; else delete c.battery;
      }
      this._config = c; this._sent = JSON.stringify(c);
      this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: c }, bubbles: true, composed: true }));
      if (k === 'battery' || k === 'language') this._render();
    }
  }

  if (!customElements.get('ha-smart-charger')) customElements.define('ha-smart-charger', HaSmartChargerCard);
  if (!customElements.get('ha-smart-charger-editor')) customElements.define('ha-smart-charger-editor', HaSmartChargerCardEditor);
  window.customCards = window.customCards || [];
  if (!window.customCards.some(c => c.type === 'ha-smart-charger')) {
    window.customCards.push({ type: 'ha-smart-charger', name: 'XY6020L Smart Charger Card', description: 'Standalone XY6020L power supply and battery charger card', preview: true });
  }
  console.info(`%c XY6020L Smart Charger Card ${CARD_VERSION} `, 'color:#fff;background:#087eff;border-radius:4px;padding:3px 7px;');


})();
