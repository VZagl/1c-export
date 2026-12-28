> Поведение ассистента — [`AGENTS.md`](../../AGENTS.md). Проект-специфика ниже; переносимые правила ссылаются **на разделы этого файла** по якорям, поэтому `id` якорей не менять ([контракт README](../common/project-readme-contract.md)).

# docs/project/

Краткий указатель; дублировать capability-спеки здесь **не нужно**.

## Спецификация

<a id="specification"></a>

Нормативные требования продукта и toolchain — **OpenSpec** в каталоге [`openspec/`](../../openspec/) (единственный источник правды).

- **Change в работе:** [`openspec/changes/<change-id>/`](../../openspec/changes/) — `proposal.md`, `specs/`, `design.md`, `tasks.md`.
- **Архив change:** [`openspec/changes/archive/`](../../openspec/changes/archive/).
- **Нормативные спеки:** [`openspec/specs/`](../../openspec/specs/).
- **Контекст для планирования:** [`openspec/config.yaml`](../../openspec/config.yaml).

Перед правками модуля читать релевантные спеки.

## Структура кода

<a id="code-structure"></a>

Прикладной код (каталоги продукта):

- `src/1c-export/fragments/` — фрагменты модуля; порядок склейки — `src/1c-export/manifest.txt`;
- `spec/form/main.yaml` — описание формы.

Инструменты сборки — `tools/`, `config/`. Артефакты сборки — `dist/`: генерируются, вручную не правятся.

Подробности — capability **project-layout** в OpenSpec.

## Соглашения по коду

<a id="code-conventions"></a>

Платформа — 1С 7.7, встроенный язык; ограничения — capability **platform-1c77** в OpenSpec; курируемая справка для ИИ — [`openspec/reference/1c77/`](../../openspec/reference/1c77/). Context7 и документация платформы 8+ для кода `.1s` **не используются**.

- **Имена процедур, функций и переменных** — как принято в конфигурации и задаче; русские идентификаторы допустимы.
- **Комментарии** — на русском, однострочные `//` у процедур и неочевидных участков логики; параметры описываются текстом над процедурой или внутри неё.
- **JSDoc** в модуле 1С **не используется**.
- **Сообщения пользователю в 1С** (диалоги, предупреждения) — на языке, который требует база/заказчик.

## Зависимости

<a id="dependencies"></a>

- Зависимости и скрипты — [`package.json`](../../package.json).
- Менеджер пакетов — только `pnpm` (проверяется в `preinstall`).

## Сборка

<a id="build"></a>

- `pnpm run build` — форма, модуль (`dist/`), `dist/1c-export.ert`.
- **После правок** в `spec/form/`, `src/1c-export/`, `tools/` сборки или `ert-src/` ассистент MUST выполнить **`pnpm run build`** (полная цепочка до `dist/1c-export.ert`). Отдельно `build:form` / `build:module` / `build:ert` — только для отладки скриптов, не как финальный шаг после изменений продукта.
- **Быстрая проверка:** `pnpm run verify:fast` (`lint` + `build`).
- Путь GComp: [`config/toolchain.json`](../../config/toolchain.json).

Подробности сборки и артефактов — capability **build-and-deploy** в OpenSpec.

## Тестирование

<a id="testing"></a>

Автоматизированные unit/e2e тесты и TDD в этом проекте **не используются** (в `package.json` нет сценария `test`).

Перед закрытием BUILD (в дополнение к [«Сборка»](#build)):

- выполнить `pnpm run verify:fast`;
- вручную: открыть `dist/1c-export.ert` в 1С, синтаксический контроль, прогон сценария в базе — по **build-and-deploy** в OpenSpec.

## Деплой

<a id="deploy"></a>

Автоматический деплой, стенд для проверки и ветка `build` в этом проекте **не используются**: CI-workflow в репозитории нет, push в `main` ничего не запускает.

## Релиз и версия

<a id="release"></a>

Инкремент номера сборки и `CHANGELOG.md` в этом проекте **не используются**: в `package.json` нет поля `build` и скрипта инкремента, файла `CHANGELOG.md` нет.

## Git и workflow

<a id="workflow"></a>

Работа ведётся по OpenSpec: один change — одна feature-ветка.

1. **План:** артефакты в `openspec/changes/<change-id>/`.
2. **Ветка** `{prefix}/<change-id>` от `develop` — до первого коммита плана, командой `/git-feature-branch`. `prefix`: `feat` (по умолчанию), `fix` или `chore`.
3. **Реализация** по `tasks.md` — `/ops-apply-openspec`; коммиты — `/git-commit`.
4. **Sync спек:** перенос delta → [`openspec/specs/`](../../openspec/specs/) — см. [`openspec/archive-sync.md`](../../openspec/archive-sync.md): skill **`/openspec-sync-specs`** (intelligent merge, как в OpenSpec workflow) или CLI проекта **`node tools/sync-delta-to-main.mjs --change <change-id>`** (ADDED-only + пересчёт `../` в ссылках). Отдельный sync можно **пропустить**, если сразу идёте на шаг 6 через `openspec archive` / **`/openspec-archive-change`** (они обновляют main specs при archive).
5. **Валидация:** `openspec validate --specs` (обязательно **до коммита** `openspec/specs/`, в т.ч. после sync на шаге 4 или 6); при ошибках править main spec (и delta change, если sync повторяется).
6. **Archive change:** `openspec archive <change-id>` или skill **`/openspec-archive-change`** (перенос в [`openspec/changes/archive/`](../../openspec/changes/archive/)).
7. **Merge** — `/git-merge-to`: feature → `develop`, затем `develop` → `main`.

Скрипт создания feature-ветки **не используется**; ветка создаётся командами `git` напрямую.

## Memory Bank

<a id="memory-bank"></a>

Memory Bank в этом проекте **не используется**: каталога `memory-bank/` и команд `/van`…`/close-task` нет. Планирование и трекинг задач — в OpenSpec, см. [«Спецификация»](#specification) и [«Git и workflow»](#workflow).
