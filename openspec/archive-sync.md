# Синхронизация delta → main specs при archive

Памятка для ручного merge delta-спек (`openspec/changes/<change>/specs/`) в нормативные спеки (`openspec/specs/`) перед или во время archive.

## Почему ломаются относительные ссылки

Delta лежит **на два уровня глубже** main spec:

| Позиция | Пример каталога `spec.md`                       |
| ------- | ----------------------------------------------- |
| Delta   | `openspec/changes/<change>/specs/<capability>/` |
| Main    | `openspec/specs/<capability>/`                  |

Ссылки вида `../../../../reference/1c77/` в delta корректны относительно change. После копирования текста в `openspec/specs/<capability>/spec.md` те же `../` указывают **выше корня репозитория** — ссылки нужно **пересчитать**, а не копировать delta как есть.

Абсолютные URL и пути без ведущего `../` не меняются.

## Инструмент

Скрипт [`tools/sync-delta-to-main.mjs`](../tools/sync-delta-to-main.mjs):

1. Собирает main spec из секций `## Purpose` и `## ADDED Requirements` delta (как `openspec archive` для новых capability).
2. Для каждой markdown-ссылки `](<относительный-путь>)` вычисляет цель из каталога delta и записывает путь **относительно каталога main spec**.

```bash
node tools/sync-delta-to-main.mjs --change <change-id>
# или для нестандартного пути:
node tools/sync-delta-to-main.mjs --change-dir openspec/changes/archive/2026-12-28-<id>/specs
```

После sync обязательно:

```bash
openspec validate --specs
```

Исправьте ошибки валидации в main spec (например, у требования без сценария). Дублируйте правки в delta change, иначе повторный запуск скрипта затрёт ручные доработки main spec.

## Ручной merge (без скрипта)

Если merge делает ассистент по skill `openspec-sync-specs`:

- после переноса текста проверить в main spec все `](../` и `](../../`;
- для каждой ссылки: `цель = resolve(deltaDir, href)`, `hrefMain = relative(mainDir, цель)`;
- для change `universal-export` типичная поправка: **минус два** уровня `../` у ссылок из `platform-1c77` (reference → `../../reference/…`, `src/` → `../../../src/…`).

## Архив change

Скопированные в `openspec/changes/archive/<дата>-<change>/` delta **не переписывать**: для своего каталога их ссылки остаются валидными. Норматив — только `openspec/specs/`.
