# build-and-deploy Specification

## Purpose

Описывает автоматизированную сборку внешней обработки из исходников репозитория в `.ert` через GComp и pnpm.

## Requirements

### Requirement: pnpm build entrypoint

Проект MUST предоставлять команду `pnpm run build`, собирающую форму, модуль (в `dist/`) и `dist/1c-export.ert`.

#### Scenario: Full build from clean tree

- **WHEN** разработчик выполняет `pnpm run build` при установленном GComp
- **THEN** создаётся или обновляется `dist/1c-export.ert`

### Requirement: Form build step

Команда `pnpm run build:form` MUST копировать `spec/form/main.yaml` в `ert-src/1c-export/Форма.yaml`.

#### Scenario: Form sync before GComp

- **WHEN** выполняется `pnpm run build:form`
- **THEN** содержимое `ert-src/1c-export/Форма.yaml` соответствует `spec/form/main.yaml`

### Requirement: Module assembly step

Команда `pnpm run build:module` MUST склеивать фрагменты по `manifest.txt` в `dist/1c-export.МодульФормы.1s` и MUST проверять порядок объявления процедур/функций 7.7 (см. **platform-1c77** — module procedure declaration order).

#### Scenario: Module artifact for review

- **WHEN** выполняется `pnpm run build:module`
- **THEN** в `dist/` появляется единый текст модуля для просмотра и последующей подстановки в `ert-src`

#### Scenario: Forward procedure call fails build

- **WHEN** в склеенном модуле вызов пользовательской процедуры/функции стоит выше её объявления
- **THEN** `build:module` завершается с ненулевым кодом и текстом `check:module-order`

### Requirement: GComp compile step

Команда `pnpm run build:ert` MUST вызывать GComp из пути `config/toolchain.json` с компиляцией каталога `ert-src/1c-export/` в `dist/1c-export.ert`.

#### Scenario: GComp failure surfaces

- **WHEN** GComp возвращает ненулевой код выхода
- **THEN** скрипт сборки завершается с ошибкой и не объявляет сборку успешной

### Requirement: Reference unpack command

Проект MUST предоставлять `pnpm run unpack:reference` для разбора эталонного `.ert` из `temp/Uni_print_spr.ERT` в `ert-src/1c-export/`.

#### Scenario: Bootstrap ert-src

- **WHEN** выполняется `unpack:reference` при наличии файла эталона
- **THEN** дерево `ert-src/1c-export/` заполняется файлами GComp
