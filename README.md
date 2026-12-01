# XY6020L Smart Charger Card

Standalone Lovelace-картка для XY6020L + ESP32-C3 + Home Assistant (ESPHome).

Поточна версія: `2026.12.1`. Історія змін: [`CHANGELOG.md`](CHANGELOG.md).

Картка встановлюється через HACS/Marketplace як Dashboard plugin і **не залежить від жодних сторонніх frontend-карток або додатків**. Вона використовує тільки стандартний Lovelace API Home Assistant.

## Встановлення через HACS / Marketplace

1. Відкрий **HACS → Frontend / Dashboard**.
2. Знайди **XY6020L Smart Charger Card**.
3. Встанови картку і перезавантаж frontend.
4. Додай у dashboard Manual card:

```yaml
type: custom:ha-smart-charger
name: XY6020L
entities:
  voltage: sensor.xy6020l_vout
  current: sensor.xy6020l_iout
  power: sensor.xy6020l_pout
  energy: sensor.xy6020l_energy_total
  voltage_set: number.xy6020l_v_set
  current_set: number.xy6020l_i_set
  output: switch.xy6020l_output
  protection: text_sensor.xy6020l_protection
  mode: text_sensor.xy6020l_mode
  temperature: sensor.xy6020l_t_in
  link: binary_sensor.xy6020l_xy6020l_link
  soft_start: button.xy6020l_soft_start
  clear_protection: button.xy6020l_clear_protection
```

Після встановлення картка працює без `button-card`, `apexcharts-card`, `card-mod`, Mushroom або інших HACS-залежностей.

### Встановлення як custom repository

Поки репозиторій не доданий до стандартного каталогу Marketplace, його можна додати вручну:

1. HACS → меню `⋮` → **Custom repositories**.
2. Repository: `https://github.com/kdinya/ha-smart-charger`.
3. Type: **Dashboard**.
4. Додай репозиторій і встанови картку.

## Можливості standalone-картки

- великі індикатори вихідної напруги та струму;
- потужність і загальна енергія;
- уставки напруги та струму зі стандартними повзунками;
- увімкнення та вимкнення виходу;
- плавний старт;
- швидкі пресети 5 V / 1 A, 12 V / 1 A, 12 V / 2 A і 24 V / 1 A;
- стан захисту та причина аварії;
- температура БЖ;
- режим CV/CC;
- стан Modbus-зв’язку;
- адаптивний вигляд для телефону, планшета і desktop;
- автоматична реєстрація картки в редакторі Lovelace.

## Файли репозиторію

- `dist/ha-smart-charger.js` — standalone-картка для HACS/Marketplace;
- `hacs.json` — manifest HACS;
- `lovelace/xy6020l-dashboard.yaml` — розширений dashboard-приклад у стилі референсного макета;
- `home_assistant/xy6020l_presets.yaml` — необов’язкові скрипти для старої YAML-картки;
- `xy6020l.yaml` — прошивка ESPHome;
- `secrets.example.yaml` — шаблон секретів.

## ESPHome та підключення

Роз'єм XY6020L: `VCC(5V) | TX | RX | GND`.

| XY6020L | ESP32-C3 |
|---|---|
| GND | GND |
| TX | GPIO5 (RX ESP) |
| RX | GPIO4 (TX ESP) |
| VCC (5V) | 5V (VBUS) — тільки якщо ESP живиться від БЖ; не підключай одночасно USB |

Рівні TTL — 3.3 В, конвертер рівнів не потрібен. Якщо немає відповіді в логах, поміняй місцями GPIO4 і GPIO5 у `xy6020l.yaml`.

1. Скопіюй `secrets.example.yaml` у `secrets.yaml` і задай Wi-Fi.
2. Проший `xy6020l.yaml` через USB.
3. Додай пристрій ESPHome у Home Assistant.
4. Перевір, що фактичні entity ID відповідають конфігурації картки.

## Безпека

Картка відображає і передає команди до сутностей Home Assistant, але не замінює апаратні захисти БЖ, BMS, запобіжник або незалежне відключення виходу. Перед заряджанням АКБ перевір OVP, OCP, OTP, ліміти часу/ємності та поведінку після перезавантаження.

Не залишай заряджання без нагляду, доки не перевірена апаратна і програмна аварійна логіка.

## Що підтримує ESPHome-конфігурація

Керування виходом ON/OFF, напругою та струмом, CV/CC, захистами LVP/OVP/OCP/OPP/OTP/OHP/OAH/OWH, вимірювання Vout/Iout/Pout/Vin/Ah/Wh, температури, плавний старт, відсічка по малому струму, пам’ять M1–M9 і події `esphome.xy6020l_protection`.
