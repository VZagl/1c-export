# project-layout Specification

## Purpose

Определяет структуру каталогов репозитория 1c-export и где хранятся исходники, спеки формы и артефакты GComp.

## Requirements

### Requirement: Product sources under src/1c-export

Репозиторий MUST хранить модуль обработки как фрагменты в `src/1c-export/fragments/` и порядок склейки в `src/1c-export/manifest.txt`.

#### Scenario: Developer locates module fragments

- **WHEN** разработчик открывает репозиторий
- **THEN** фрагменты модуля находятся только под `src/1c-export/`

### Requirement: Form spec path

Спецификация формы MUST храниться в `spec/form/main.yaml` как первичный источник для генерации `ert-src/1c-export/Форма.yaml`.

#### Scenario: Form spec is singular

- **WHEN** меняется компоновка формы
- **THEN** правки вносятся в `spec/form/main.yaml` до сборки

### Requirement: GComp tree location

Дерево GComp MUST находиться в `ert-src/1c-export/`. Файлы `МодульФормы.1s` и `Форма.yaml` в этом каталоге MUST считаться производными от сборки, если в репозитории включена автоматическая подстановка.

#### Scenario: ERT compile input directory

- **WHEN** выполняется сборка `.ert`
- **THEN** входным каталогом GComp является `ert-src/1c-export/`

### Requirement: Build output directory

Артефакты сборки для передачи в 1С MUST помещаться в `dist/`, включая `dist/1c-export.ert`.

#### Scenario: Release artifact path

- **WHEN** сборка завершена успешно
- **THEN** файл `dist/1c-export.ert` существует и предназначен для открытия в 1С 7.7

### Requirement: Toolchain config single source

Путь к `gcomp.exe` MUST храниться только в `config/toolchain.json`.

#### Scenario: Relocate GComp install

- **WHEN** GComp переносят на другой диск
- **THEN** достаточно изменить `config/toolchain.json` без правки скриптов
