# Changelog

## 2026.12.2 (beta)

### Added

- Rebuilt the card to match the reference design: SVG power supply illustration whose display shows live voltage, current and power, ring gauges, glass panels, quick settings, chart with statistics and events tabs, protections and fan panels.
- Added a voltage/current lock (locked by default, re-engaged when the output turns on or a profile is applied).
- Added LiFePO4 and lead-acid charging profiles with an explicit confirmation step, pre-start checks and read-back verification.
- Added default `xy6020l` entity IDs with per-entity overrides, optional protection entities, `uk`/`en` localization and history-backed chart.

### Fixed

- ESPHome text sensors use the `sensor.` domain; legacy `text_sensor.*` IDs in card and dashboard configuration are mapped or corrected.
- The card no longer reports protection as normal when the protection state is unavailable.
- Removed the reference to an undefined configuration editor element.

## 2026.12.1

### Added

- Added repository-specific AI agent instructions in `AGENTS.md`.
- Defined the new calendar release format `YYYY.MM.N`.

### Changed

- Continued the standalone, dependency-free Lovelace card architecture.
- Documented HACS release and asset synchronization requirements.
