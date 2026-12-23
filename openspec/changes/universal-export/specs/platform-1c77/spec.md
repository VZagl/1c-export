# Spec Delta

## Purpose

Фиксирует ограничения платформы 1С:Предприятие 7.7 и правила приёмки для обработки 1c-export.

## ADDED Requirements

### Requirement: Platform version scope

Обработка MUST предназначаться для **1С:Предприятие 7.7** и MUST NOT опираться на API или синтаксис платформы 8.x.

#### Scenario: Runtime environment

- **WHEN** пользователь запускает обработку
- **THEN** среда выполнения — конфигуратор или пользовательский режим 7.7 с файлом `.ert`

### Requirement: Acceptance in real database

Изменения поведения MUST приниматься ручным прогоном сценариев в рабочей или тестовой базе 1С 7.7.

#### Scenario: Post-build verification

- **WHEN** завершена сборка `dist/1c-export.ert`
- **THEN** проверка сценария выгрузки выполняется открытием `.ert` в целевой базе

### Requirement: GComp text formats

Исходники дерева `ert-src/` MUST соответствовать форматам GComp 3 (YAML для формы и метаданных, модули `.1s` в кодировке по `gcomp.ini` репозитория).

#### Scenario: Round-trip compile

- **WHEN** дерево не изменяло бинарные потоки вне GComp
- **THEN** повторная компиляция GComp создаёт открываемый в 1С `.ert`

### Requirement: Universal configuration goal

Обработка MUST проектироваться без жёсткой привязки к одному имени конфигурации; допустимы только возможности, доступные в метаданных подключённой базы.

#### Scenario: Another database

- **WHEN** `.ert` открывают в иной типовой базе 7.7
- **THEN** UI показывает объекты метаданных этой базы, а не захардкоженный фиксированный список
