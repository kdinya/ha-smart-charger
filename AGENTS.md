# AI Agent Instructions for XY6020L Smart Charger Card

## 1. Communication and ownership

- Communicate with the repository owner in Ukrainian unless another language is requested.
- Execute clear implementation requests directly. Ask only when an external action is irreversible or a product decision is genuinely ambiguous.
- Do not edit `AGENTS.md` without explicit owner approval. If a rule is missing or contradictory, propose the change first.
- Keep the repository free of AI authorship traces: do not add generated-by markers, model names, prompt residue, watermarks or AI commit trailers. Keep only AI/service references required by the actual product behavior or security documentation.
- Keep user-facing documentation concise, practical and consistent with the actual code.

## 2. Project boundaries and source of truth

- `xy6020l.yaml` is the source of truth for ESPHome entities, Modbus mappings and device behavior.
- `dist/ha-smart-charger.js` is the source of truth for the installable HACS/Marketplace dashboard card.
- `lovelace/xy6020l-dashboard.yaml` is an optional native dashboard example and must remain usable as a fallback.
- `home_assistant/xy6020l_presets.yaml` contains optional Home Assistant scripts for the legacy YAML dashboard example.
- Do not add a custom Home Assistant integration only to make HACS recognize the card. ESPHome already provides the device integration.
- Never commit Wi-Fi credentials, API keys, tokens, real local network values or `secrets.yaml`.

## 3. Card architecture

- Keep the installable card dependency-free: vanilla JavaScript, Web Components and the existing Home Assistant `hass` object only.
- Do not introduce `button-card`, `apexcharts-card`, `card-mod`, Mushroom, external CDNs, bundlers or runtime libraries unless the owner explicitly requests it.
- Keep `hacs.json` accurate. The Dashboard plugin is `dist/ha-smart-charger.js`, and its filename must remain `ha-smart-charger.js`.
- The card must use per-entity configuration overrides and the default `xy6020l` entity IDs.
- Keep the card frontend-only. Safety-critical charger behavior belongs in ESPHome, the power supply hardware and the battery BMS, not in visual-only JavaScript.

## 4. UX and safety invariants

- Preserve the reference visual language: dark navy left navigation on wide screens, pale blue glass panels, electric blue voltage controls, green current/healthy indicators, amber power/energy and red fault states.
- The card must be responsive in wide desktop, Home Assistant masonry, tablet and narrow Android layouts. Wide layouts use a left sidebar; narrow layouts use a compact top navigation.
- Missing, `unknown`, `unavailable`, `null` and invalid entity states must render clear placeholders and never break the whole card.
- Every state-changing action must call only the configured Home Assistant entity service.
- Do not silently create or enable battery-charging algorithms in the frontend. Profiles that write voltage, current or protection limits require explicit user-facing confirmation and must follow the ESPHome safety constraints.
- Do not describe a frontend card as a hardware safety layer. Preserve warnings about OVP, OCP, OTP, BMS, fuses and independent hardware shutdown.
- Navigation items may be visual placeholders until their actual pages or views are implemented; do not make them claim functionality that does not exist.

## 5. Localization and content

- User-facing labels should support Ukrainian first and English where the card exposes a language option.
- New UI text must be kept in one localization dictionary when localization is introduced; do not scatter duplicate hardcoded strings across render branches.
- Entity names and Home Assistant-provided state text must be preserved as supplied by the user/system.

## 6. Version and release policy

- Always apply changes to the current latest version. Do not bump versions or create new releases or tags until the owner explicitly instructs to create a new one.
- Use the release format `YYYY.MM.N`, for example `2026.12.1`: four-digit year, two-digit month, and release sequence within that month starting at `1`.
- Synchronize the version in `dist/ha-smart-charger.js`, `CHANGELOG.md`, release tag and GitHub Release title/notes.
- Do not use the old `v1.0.x` or `v1.1.x` format for new releases.
- A HACS card update is not delivered by a merge to `main` alone. After a requested release, publish a GitHub Release and attach `ha-smart-charger.js` as an asset.
- Verify that the release tag points to the intended `main` commit and that the attached JavaScript is the same file as `dist/ha-smart-charger.js`.
- Якщо нова версія не створюється (оновлюється поточна остання версія), обов'язково оновлювати існуючий Git-тег та відповідний GitHub Release (`target_commitish`), щоб вони вказували на актуальний коміт у `main`. Це гарантує, що при перевстановленні (Redownload) через HACS підтягнуться всі внесені зміни.
- After updating through HACS, tell the user to use HACS repository **Update information** followed by **Update/Redownload**, then hard-refresh the browser or reload Home Assistant resources.

## 7. Validation before push

Run from the repository root:

```bash
node --check dist/ha-smart-charger.js
python3 - <<'PY'
import json
json.load(open('hacs.json'))
print('hacs.json: OK')
PY
git diff --check
git status --short
```

When firmware or entity mappings change, also validate the ESPHome YAML with the user's configured ESPHome environment. Do not claim live Home Assistant validation unless it was actually performed.

### Live Home Assistant

- Before editing the repository, check whether a Home Assistant connector (MCP) is available in the current session. If it is, use it as part of the work, not as an optional extra.
- Diagnose on the real system first: read the live ESPHome config of the XY6020L device and compare it with `xy6020l.yaml`, check entity IDs, current states, history, logs and Modbus link, and base fixes on what the real device actually does.
- After firmware changes: validate and compile the live config, flash the device only when the owner asked for it, then confirm on the real HA that the device is back online, the output state and setpoints are preserved and the changed entities behave as intended.
- Keep the repository `xy6020l.yaml` and the live ESPHome config identical (except for secrets). Never copy secrets or local network values from HA into the repository.
- After card changes, check that the card's entity discovery works with the real entity IDs and names in HA.
- If no Home Assistant connector is available, say so and state which checks were not performed on the live system.

For UI changes, verify the complete flow: rendered DOM element, stable `data-action`/`data-preset` selector, event listener, Home Assistant service call, unavailable-state fallback and a subsequent `set hass()` re-render.

## 8. Git discipline

- Inspect the latest `origin/main` before editing.
- Keep diffs focused and do not overwrite unrelated user work.
- Use concise conventional commits such as `feat:`, `fix:`, `docs:`, `style:` and `chore:`.
- Do not force-push or rewrite shared history.
- Before completing a requested implementation, ensure the working tree is clean and the final files are on `main`.
- Якщо всі зміни та тести пройшли без проблем (валідація успішна, синтаксис перевірено, білд зібрано), вносити зміни в репозиторій (комітити та пушити в `main`) без зайвих запитань.
