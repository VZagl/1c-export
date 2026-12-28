# Proposal

## Why

В базе уже есть рабочие выгрузки справочников (`REFPRINT`, `Uni_print_spr`), но нужен **один универсальный инструмент** для выгрузки **любых данных** конфигурации 1С 7.7 с UI на основе метаданных, понятным ходом работы и файлом журнала для разбора ошибок. Репозиторий и OpenSpec задают единый контур разработки и сборки в `.ert` через GComp.

## What Changes

- Новая внешняя обработка **1c-export**: обход метаданных, выбор объекта и полей, отбор, выгрузка в CSV.
- Движок экспорта с адаптерами (справочники, документы, перечисления, константы, регистры); ошибки по строкам фиксируются в журнале, прогон продолжается.
- UI формы задаётся **спецификацией** `spec/form/main.yaml`, не правкой в конфигураторе как первичным шагом.
- Toolchain: `pnpm`, фрагменты модуля, GComp, артефакт `dist/1c-export.ert`.
- Проектная документация переносится в OpenSpec capabilities; `docs/project/` — указатели.
- **BREAKING (для репозитория):** заглушка `src/module.txt` заменяется структурой `src/1c-export/`; нормативное описание layout и сборки — в OpenSpec, не в разрозненных `docs/project/*.md`.

## Capabilities

### New Capabilities

- `project-layout`: каталоги `src/`, `spec/form/`, `ert-src/`, `dist/`, `config/toolchain.json`.
- `build-and-deploy`: pnpm-скрипты, GComp, сборка `.ert`, bootstrap из эталона.
- `platform-1c77`: платформа 7.7, кодировки GComp 3, приёмка в базе.
- `metadata-discovery`: перечень типов метаданных и полей для UI и чтения данных.
- `ui-main-form`: поведение главной формы и связь с `spec/form/main.yaml`.
- `export-engine`: план выгрузки, порции, политика ошибок.
- `sink-csv`: формат и запись CSV.
- `runtime-log`: файл журнала работы и уровни логирования.
- `progress-feedback`: отображение этапа и прогресса (~1 с).

### Modified Capabilities

- (нет — `openspec/specs/` пуст)

## Impact

- Код: `src/1c-export/`, `spec/form/`, `ert-src/1c-export/`, `tools/`, `config/`.
- Зависимости: `package.json` / pnpm (скрипты; без тяжёлого runtime).
- Внешний инструмент: GComp (`config/toolchain.json`).
- Документация: delta-specs в change → после archive в `openspec/specs/`; stubs в `docs/project/`.
