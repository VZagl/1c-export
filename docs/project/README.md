> **Правила для ИИ:** поведение ассистента — [`AGENTS.md`](../../AGENTS.md). **Продукт и toolchain** — OpenSpec (единственный источник правды).

# Документация проекта (`docs/project/`)

Краткие указатели; нормативные требования живут в OpenSpec.

## Активная разработка

Change **universal-export**:

- План: [`openspec/changes/universal-export/proposal.md`](../../openspec/changes/universal-export/proposal.md)
- Требования (delta): [`openspec/changes/universal-export/specs/`](../../openspec/changes/universal-export/specs/)
- Дизайн: [`openspec/changes/universal-export/design.md`](../../openspec/changes/universal-export/design.md)
- Задачи: [`openspec/changes/universal-export/tasks.md`](../../openspec/changes/universal-export/tasks.md)

## После archive (main specs)

| Тема                 | Capability                                  |
| -------------------- | ------------------------------------------- |
| Каталоги репозитория | `openspec/specs/project-layout/spec.md`     |
| Сборка и `.ert`      | `openspec/specs/build-and-deploy/spec.md`   |
| Платформа 7.7        | `openspec/specs/platform-1c77/spec.md`      |
| Метаданные           | `openspec/specs/metadata-discovery/spec.md` |
| Форма                | `openspec/specs/ui-main-form/spec.md`       |
| Движок               | `openspec/specs/export-engine/spec.md`      |
| CSV                  | `openspec/specs/sink-csv/spec.md`           |
| Журнал работы        | `openspec/specs/runtime-log/spec.md`        |
| Прогресс             | `openspec/specs/progress-feedback/spec.md`  |

## Быстрые команды

- `pnpm run build` — форма + модуль (dist) + `dist/1c-export.ert`
- Путь GComp: [`config/toolchain.json`](../../config/toolchain.json)

## Чеклист для ИИ перед изменением модуля

- [ ] Прочитаны релевантные delta/main specs в OpenSpec для задачи.
- [ ] Правки модуля — в `src/1c-export/fragments/`; форма — в `spec/form/main.yaml`.
- [ ] Порядок фрагментов в `manifest.txt`: объявления процедур/функций **выше** первого вызова в склеенном модуле (7.7; проверяет `pnpm run build:module` → `check:module-order`). См. OpenSpec **platform-1c77**.
- [ ] После сборки — проверка в 1С; git — только по явному указанию пользователя.
