<!-- AI NOTICE: Read AGENTS.md before making any changes. -->
# Changelog

- **Прошивка ESP (`xy6020l.yaml`), потрібна перепрошивка:**
  - «Енергія всього» рахується методом `left` замість `trapezoid`: при різкому спаді потужності енергія більше не занижується; у HA значення надходить кожну 1 Wh або раз на хвилину.
  - Плавний старт більше не підміняє уставку проміжними значеннями розгону; якщо вихід вимкнули посеред розгону, у БЖ повертається цільова напруга.
  - «Зберегти в слот» для M0 більше не скидає «Вихід при подачі живлення».
  - Відсічка за малим струмом не рахує, поки немає зв'язку з БЖ.
  - Потужність Wi-Fi піднято з 8.5 до 11 dB.
  - Сесійні лічильники надходять у HA рідше: Ah кожні 0,01 Ah, Wh кожні 0,1 Wh (або раз на хвилину).
  - Автозатемнення екрана БЖ: якщо «Затемнення через» (типово 60 с) не змінюються V set, I set, вихід чи стан захисту, підсвітка переходить на «Яскравість у простої», а при будь-якій зміні з панелі, HA чи картки повертається «Яскравість підсвітки». Фактичний рівень видно в «Підсвітка зараз». Повністю вимкнути підсвітку XY6020L не дає: 0 працює як 1. Гортання меню без зміни значень ESP не бачить.
  - Перемикач «Зумер» приховано з HA, вебінтерфейсу та налаштувань картки: на XY6020L зумер не реалізований, регістр приймає значення без звуку.
- **README**: приклад конфігурації відповідає реальній роботі картки: сутності знаходяться автоматично за кодом у назві, наведено приклад із транслітерованими ID.

- **Повзунки напруги й струму**: значення надсилається в БЖ лише після того, як повзунок відпустили, з невеликою затримкою (0,35 с); поки повзунок тримають, у БЖ нічого не пишеться, навіть якщо палець вийшов за межі картки.
- **Швидкі натискання «+/−»**: натискання підсумовуються в картці й одразу показуються, а в БЖ іде одна команда через 0,45 с після останнього натискання (при безперервних натисканнях — не рідше ніж раз на 1,5 с). Менше записів Modbus і менше зайвих підйомів OVP; пресет або профіль скасовує ще не надіслані натискання.

- **Плавніше на слабких пристроях**: прибрано анімацію блока «Кнопки» та кнопки ON/OFF і скляне розмиття на всіх блоках; при оновленні змінюються лише ті елементи, значення яких справді змінилося; коли вкладка закрита/у фоні або картку не видно на екрані, усі анімації картки ставляться на паузу, а нові дані застосовуються, щойно картка знову видима.
- **Скидання аварії з головної**: у блоці «Захисти» при активній аварії з’являється кнопка «Скинути»; скидання виконується лише після підтвердження у вікні. Вихід БЖ після скидання автоматично не вмикається.
- **АКБ на головній**: ємність (А·г) перенесено під шкалу заряду, ширина напису дорівнює ширині шкали; напругу й струм з екрана АКБ прибрано; напис «LiFePO4 · BMS» прибрано, а екран зі шкалою заряду збільшено донизу.
- **Кнопки реагують одразу**: «ВКЛ/ВИКЛ», «+/−» напруги й струму, перемикачі, поля й списки в «Налаштуваннях» одразу показують нове значення й не «відскакують» назад через запізніле читання Modbus; швидкі натискання «+/−» додаються одне до одного. Якщо команду відхилено, показується справжній стан.
- **Прошивка ESP (`xy6020l.yaml`)**: після запису уставки напруги чи струму 1,5 с ігнорується читання, що вже стояло в черзі, тож старе значення більше не повертається в HA. Щоб це запрацювало, перепрошийте ESP.
- **Профілі**: «Зберегти» з записом у пам'ять модуля більше не надсилає в БЖ порожні значення (NaN), якщо не вказано ємність АКБ, — профіль зберігається лише в картці з підказкою. Перевірка після «Застосувати» тепер порівнює справжні значення з БЖ.
- **Вікна підтвердження** мають нейтральний заголовок «Підтвердження»; вибране значення в списках налаштувань оновлюється одразу.

- **Екран акумулятора на вкладці «Акумулятор»**: значок батареї піднято вище; над відсотками — номінальна напруга й ємність АКБ (наприклад «12.8 В · 140 А·г»: ємність із BMS, напруга за хімією й кількістю комірок; можна задати вручну `battery.voltage` і `battery.capacity`); напис «Заряджається» / «Розряджається» / «Простій» завширшки як шкала з поділками; шкала заряду й напис тепер паралельні нижньому краю акумулятора. Значок батареї знову показує рівень заряду. Зелені листочки додано й праворуч від АКБ.
- **Перемикач «Показувати АКБ на зображенні БЖ»** на вкладці «Акумулятор» тепер працює й тоді, коли акумулятор вибрано у візуальному редакторі картки (раніше перемикач був заблокований).
- **Порядок анімації сегментів АКБ**: під час заряджання порожні сегменти засвічуються по черзі знизу вгору від поточного рівня, повна шкала на мить затримується, і цикл починається знову; під час розряджання хвиля згасання йде згори вниз по засвічених сегментах, починаючи з верхнього.
- **АКБ на головній — одне ціле з БЖ**: акумулятор тепер модуль у стилі корпусу БЖ, прибудований ліворуч: лицьова панель у площині передньої панелі БЖ, ліва стінка йде в перспективу до тієї ж точки, що й бокова стінка БЖ, ніжки на одній лінії з ніжками БЖ. Лівий край на рівні нижніх блоків. Клеми: ліва — мінус (чорна), права — плюс (червона). Якщо показ АКБ вимкнено в налаштуваннях — модуль не показується, а БЖ лишається по центру.
- **Шкала заряду з 10 сегментів** (на головній і на вкладці «Акумулятор»): світиться частка за рівнем заряду; анімація заряджання й розряджання.
- **Стан АКБ**: плашка «Заряджається» / «Розряджається» / «Простій» з іконкою в заголовку вкладки, різне підсвічування акумулятора й рамки екрана на головній (зелене / бурштинове зі стрілкою вниз / спокійне).
- **Вкладка «Акумулятор»**: блок на всю ширину, як на інших вкладках; на широкому екрані акумулятор і дуга ліворуч, плитки праворуч. Полярність на зображенні: ліва клема мінус (чорна), права плюс (червона).
- **Дуга напруги АКБ**: максимум шкали 15 В для 12-вольтових (4S) акумуляторів.

- **Вкладка «Акумулятор» у новому дизайні**: заголовок АКБ із хімією й назвою та плашкою стану («В нормі» / «Проблема» / «Немає даних»); ілюстрований акумулятор із живим екраном (заряд у %, рівень сегментами, напруга, струм, температура, анімація під час заряджання); дуга напруги в межах вікна хімії; плитки «Потужність», «Струм», «Час роботи», «Накопичено»; температура й цикли; баланс комірок із напругами кожної комірки та Δ. Без даних усе показується прочерками й сірим.
- **АКБ на головній**: реалістичний LiFePO4-акумулятор у висоту БЖ — литий корпус із кришкою й об'ємними гранями, металеві клеми, скляний екран зі світною шкалою з 10 сегментів; під час заряджання наступний сегмент пульсує.
- **Вкладка «Акумулятор» у стилі картки**: написи й значення на екрані акумулятора рівно лягають у перспективу скла й не налазять; заголовок, плашка стану, дуга напруги, плитки й баланс комірок мають ті самі розміри, шрифти та кольори, що й решта картки.
- **Англійська мова**: перекладено назви параметрів у «Налаштуваннях» (прошивка називає їх українською), стани «Захист» і «Режим», підписи температур; додано тест повноти англійської локалізації.

- **Рядок стану (ESP офлайн тощо) на вузьких екранах**: опущено на 5px; розгорнутий — по центру ширини картки, а не зміщений праворуч.
- **Кнопка «Кнопки»**: нижній край вирівняно з блоком «Авто».
- **Верхня панель Home Assistant**: блоки картки (зокрема розгорнутий рядок стану) більше не налазять на неї під час прокрутки.
- **АКБ на зображенні БЖ**: реалістичний акумулятор поверх лівої бокової стінки (на всю висоту БЖ, макет не зсувається) з великими цифрами заряду в % і А·г, напругою та струмом; під час заряджання — анімація заряду. Дані беруться з BMS_BLE-HA, яку показує [ha-bms-ble-card](https://github.com/kdinya/ha-bms-ble-card); клік по АКБ відкриває вкладку «Акумулятор».
- **Вкладка «Акумулятор»** після «Налаштувань»: вибір акумулятора зі списку BMS, показ на зображенні БЖ, живі значення (заряд, ємність, V, A, Вт, температура, цикли, стан). Вибір зберігається в Home Assistant для користувача й не скидається після перевстановлення. Якщо ha-bms-ble-card не встановлено — підказка з посиланням для встановлення.
- **Візуальний редактор картки**: назва, мова, вибір акумулятора й показ АКБ; зберігається в конфігурації панелі та має пріоритет над вибором на вкладці.
- **Блок «Авто»** під температурами (такого ж розміру): керує налаштуванням БЖ «Power-on output». Увімкнено — щойно на БЖ подадуть живлення, вихід вмикається з поточними уставками напруги та струму; вимкнено — вихід лишається вимкненим. Типово вимкнено, увімкнення просить підтвердження.
- **Замочок на зображенні БЖ**: кнопки більше не затемнюються, показується лише замочок; на регуляторі V/I замочок зміщено в центр кола ручки.
- **Блоки під зображенням БЖ на вузьких екранах**: значення вирівняні по центру й не виходять за правий край.
- **Профілі на телефоні**: вікна створення й редагування профілю та підтвердження відкриваються знизу на всю ширину, заголовок і кнопки закріплені, поля не виходять за край, кнопки не обрізаються; вікно завжди показується у видимій частині екрана.
- **Швидкі налаштування**: додано вибір зі створених профілів. Записаний у модуль профіль завантажується після підтвердження (вихід має бути вимкнений), незаписаний відкривається в редакторі; є пункт «+ Новий профіль».
- **Дуги на вузьких екранах**: цифри й одиниці зменшені під розмір дуги, іконки більше не налазять на дугу, «Встановлено» в один рядок. Широкий екран без змін.
- **Стабільність зв'язку з ESP**: картка перемальовується лише при зміні її власних сутностей, а не на кожне оновлення будь-якої сутності HA; відсутні сутності шукаються не частіше ніж раз на 30 с; пошук за суфіксом більше не підхоплює сенсори інших пристроїв.
- **Короткий обрив ESP**: останні значення лишаються на екрані (приглушені, керування заблоковане) протягом `offline_grace` секунд (типово 20), далі — прочерки.
- **Широкий екран**: «Швидкі налаштування» перенесено під блок струму, їхній низ на рівні низу блоку захистів; вхідна напруга, час роботи, напруга і струм підняті до зображення БЖ.
- **Прошивка**: сенсори надсилають у HA лише зміни (і не рідше разу на хвилину); `api.reboot_timeout: 2min` як сторож зв'язку, `wifi.reboot_timeout: 1min`.
- **Температурні плашки**: зміщено праворуч в один рівень із блоками напруги та струму.
- **Блок енергії**: додано відображення ємності в А·г (Ah) поруч із Вт·г.
- **Вирівнювання лівої колонки**: блоки напруги та струму опущені до нижнього рівня блоку захистів.
- **Вхідна напруга та час роботи**: додано компактний блок над регулятором напруги із запасом по напрузі (headroom) та тривалістю сесії.
- **Кнопка живлення на зображенні БЖ**: підсвітка кільця кнопки гасне при вимкненому виході.
- **Стрілочні індикатори (дуги)**: одиниці V та A перенесені праворуч від цифр на єдиний опущений рядок (наприклад, 14.06 V та 15.00 A).
- **Екран БЖ**: прибрано дрібні підписи, зліва від напруги/струму відображаються чіткі індикатори CV та CC відповідно.
- **Кнопки +/- у налаштуваннях**: біля кожного числового параметра додано степери швидкого регулювання.
- **Детальні спливаючі підказки**: структуровані блоки «Що це», «Як працює», «Порада» та «Увага» для кожного параметра.

## 2026.12.1-beta

### Changed

- Wide layout: compact temperature chips sit above the PSU illustration without moving it; the gauges block is aligned to the top edge of the `ESP32` badge.
- Link / fault / temperature warning moved under the PSU illustration with the width of the V/A blocks: a short line with an `i` icon that expands into a detailed explanation; any tap collapses it.
- V/A lock buttons are aligned right after the block title, with a space between the unit and the label.
- Navigation: removed the Log and About items and the bottom-left logo.
- Temperature chips raised and aligned to the right edge of the PSU illustration.
- Protections block shows the current value in brackets under each limit (Vout, Iout, Pout, PSU temperature, Vin).
- Profiles: calculated parameters can be corrected by hand; a profile already stored in a module program is not overwritten without confirmation; added Load from module, Edit and Delete with confirmation.
- Firmware: memory slot select now covers M0–M9 (M0 is the active power-on set; recall of M0 only refreshes data).
- Profiles page: as many profiles as the module has programs (M0–M9), each bound to one program; after a verified write the settings can be stored in that program.

- PSU illustration: V / A / W readouts now fill the whole display and always show measured values (Vout / Iout / Pout), not the setpoints; current is shown with two decimals everywhere.
- Gauges enlarged with less empty space; the output button is a square icon-only button (twice the previous height).
- Header: removed Wi-Fi / temperature / auto / online chips; the title now shows an `ESP32` badge with a live network icon while the ESP is online.
- Removed the quick-settings presets row.
- Entity auto-discovery matches by domain and ESPHome code, so measured values and setpoints can no longer be swapped.

### Added

- Charts page: one chart with all parameters, checkboxes to choose series, 15 min / 1 h / 6 h / 24 h windows from Home Assistant history, hover readout.
- Settings page: every ESP32 and PSU entity of the device (protections, PSU settings, ESP diagnostics, buttons), grouped and editable.
- CV / CC indicator under the gauges: shows whether the PSU is currently regulating voltage or current and highlights the matching setpoint.
- Optional `read_only: true` mode: the card only displays data and makes no service calls.

### Fixed

- A short ESP link drop no longer ends the charging session, drops the active profile or logs a false output-off event; the state is re-evaluated after reconnect.
- History preload is retried until the voltage/current/power entities are resolved.
- The fallback sparkline path is now valid SVG when no samples are available.
- Missing icon for unconfigured protections (`undefined` was shown).

### Initial 2026.12.1-beta Features

- Hyper-realistic XY6020L benchtop power supply illustration with authentic CNC anodized aluminum chassis, Torx hex screws, recessed TFT color screen, rotary encoder knob with knurled grip pattern and finger dimple, illuminated tactile output power button, and heavy-duty banana binding posts with chrome collars and brass jack receptacles.
- Dynamic screen readouts on the PSU illustration: live Voltage (amber), Current (cyan), Power (mint), status badges (CV/CC, OUT:ON/OFF, lock state) and live setpoints (V_SET, I_SET).
- Interactive power button on the PSU illustration to toggle output on/off with ambient LED glow.
- Beta release format for HACS pre-release tracking.

### Added

- Rebuilt the card to match the reference design: SVG power supply illustration whose display shows live voltage, current and power, ring gauges, glass panels, quick settings, chart with statistics and events tabs, protections and fan panels.
- Added a voltage/current lock (locked by default, re-engaged when the output turns on or a profile is applied).
- Added LiFePO4 and lead-acid charging profiles with an explicit confirmation step, pre-start checks and read-back verification.
- Added default `xy6020l` entity IDs with per-entity overrides, optional protection entities, `uk`/`en` localization and history-backed chart.
- Added repository-specific AI agent instructions in `AGENTS.md`.
- Defined calendar release format `YYYY.MM.N`.

### Changed

- Continued the standalone, dependency-free Lovelace card architecture.
- Documented HACS release and asset synchronization requirements.

### Fixed

- ESPHome text sensors use the `sensor.` domain; legacy `text_sensor.*` IDs in card and dashboard configuration are mapped or corrected.
- The card no longer reports protection as normal when the protection state is unavailable.
- Removed the reference to an undefined configuration editor element.
