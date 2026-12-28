# platform-1c77 Specification

## Purpose

Фиксирует ограничения платформы 1С:Предприятие 7.7 и правила приёмки для обработки 1c-export.

## Requirements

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

### Requirement: Module procedure declaration order

В модуле формы 7.7 пользовательская **процедура или функция** MUST быть объявлена **выше по тексту модуля**, чем её **первый вызов** в том же модуле. Иначе при выполнении — ошибка «Процедура не обнаружена» / «Функция не обнаружена».

Склейка фрагментов по `src/1c-export/manifest.txt` образует единый текст модуля; порядок строк в manifest определяет порядок объявлений.

#### Scenario: Forward call rejected at build

- **WHEN** после склейки фрагментов в модуле есть вызов процедуры/функции, объявленной ниже по тексту
- **THEN** `pnpm run build:module` завершается с ошибкой и сообщением check:module-order

#### Scenario: Safe fragment layout

- **WHEN** разработчик добавляет фрагмент с новыми процедурами и вызовами
- **THEN** в `manifest.txt` общие/нижележащие объявления идут **раньше** фрагментов, которые их вызывают (или вызов переносят в более поздний фрагмент)

### Requirement: Assistant 1C77 documentation priority

При генерации или правке кода встроенного языка 7.7 ассистент MUST опираться на источники в порядке: (1) каталог [`openspec/reference/1c77/`](../../changes/reference/1c77), (2) релевантные capability-спеки OpenSpec продукта, (3) фрагменты [`src/1c-export/fragments/`](../../src/1c-export/fragments) и [`manifest.txt`](../../src/1c-export/manifest.txt).

#### Scenario: Repository sources first

- **WHEN** ассистент ищет справку по API или синтаксису 7.7 для этого продукта
- **THEN** используются перечисленные источники по приоритету, а не внешние сайты как первичная справка

### Requirement: Assistant excludes platform 8.x references

Ассистент MUST NOT использовать Context7, веб-документацию или обучающие материалы платформы **1С 8.x и новее** как справку по синтаксису и API 7.7.

#### Scenario: No 8.x API as authority

- **WHEN** ассистент подбирает синтаксис встроенного языка для модуля 1c-export
- **THEN** ориентиры — только 7.7 и репозиторные источники, а не документация платформы 8.x

### Requirement: Disputed 1C77 API verification

Спорные API человек MUST сверять в Синтакс-Помощнике и справке конфигуратора 1С 7.7; выжимки переносят в `openspec/reference/1c77/` без копирования полного CHM в git.

#### Scenario: New global method in module

- **WHEN** ассистент добавляет вызов глобального объекта или встроенной функции, которых нет в `openspec/reference/1c77/global-objects-inventory.md` и нет в фрагментах репозитория
- **THEN** перед коммитом inventory или профильный файл в `openspec/reference/1c77/` MUST быть дополнен с пометкой о проверке в Синтакс-Помощнике 7.7, либо код MUST использовать уже задокументированную альтернативу

### Requirement: Reserved identifiers

Имена пользовательских процедур, функций и переменных (`Перем`) MUST NOT совпадать со **зарезервированными словами** встроенного языка 7.7 из файла [`openspec/reference/1c77/reserved-keywords.md`](../../changes/reference/1c77/reserved-keywords.md). Файл MUST существовать в репозитории и поддерживаться при расхождении со справкой платформы.

#### Scenario: New procedure name

- **WHEN** в модуле объявляют процедуру с именем из списка зарезервированных слов
- **THEN** такое имя недопустимо; выбирают другое имя или сверяют список с Синтакс-Помощником и обновляют `reserved-keywords.md`

### Requirement: Verified global API in repository

Репозиторий MUST содержать актуальный перечень глобальных объектов и встроенных функций, уже используемых в модуле 1c-export, в [`openspec/reference/1c77/global-objects-inventory.md`](../../changes/reference/1c77/global-objects-inventory.md). Новые глобальные вызовы в `src/1c-export/fragments/` MUST появляться только вместе с записью в inventory (или в профильном файле `openspec/reference/1c77/`, на который inventory ссылается).

#### Scenario: Commit with new CreateObject type

- **WHEN** в фрагменте появляется новый аргумент `СоздатьОбъект("…")`, отсутствующий в inventory
- **THEN** в том же изменении обновляют `global-objects-inventory.md` или связанный профиль API после проверки в 7.7
