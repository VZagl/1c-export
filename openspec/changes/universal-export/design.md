# Design

## Context

Change `universal-export`: greenfield модуль, bootstrap `ert-src/1c-export/` из `Uni_print_spr.ERT` (GComp 3). GComp установлен в `C:\Soft\g\GComp\` (путь — `config/toolchain.json`). Мотивация — см. `proposal.md`.

## Goals / Non-Goals

**Goals:**

- Spec-first форма (`spec/form/main.yaml` → `Форма.yaml`).
- Фрагменты модуля + `pnpm` + GComp → `dist/1c-export.ert`.
- Единый конфиг пути GComp.
- Документация продукта в OpenSpec capabilities.

**Non-Goals:**

- CI, автотесты, npm-библиотеки в runtime 1С.
- Автогенерация полного UI из метаданных на этапе scaffold (только контракт и постепенная замена формы из спеки).
- Сборка `--truncate-mms` для внешней обработки.

## Decisions

### D1. GComp 3 как целевой формат дерева

**Выбор:** YAML (`Форма.yaml`, `Структура.yaml`), UTF-8 по `gcomp.ini`, модули `.1s`.  
**Альтернатива:** CP1251 + `.frm` (GComp 2) — отклонено: установлен GComp 3.  
**Следствие:** `src/.editorconfig` для новых `.1s` — UTF-8; эталонный модуль из unpack уже в UTF-8.

### D2. Единственное место пути GComp

**Выбор:** `config/toolchain.json`:

```json
{ "gcompExe": "C:\\Soft\\g\\GComp\\gcomp.exe" }
```

Все скрипты в `tools/` читают только этот файл (`tools/lib/toolchain.mjs`).

### D3. Сборка модуля без обязательной подстановки в ert-src на каждом шаге

**Выбор:** `build:module` → `dist/1c-export.МодульФормы.1s`. Подстановка в `ert-src/1c-export/МодульФормы.1s` — при `build:ert` только если в `dist/` есть собранный модуль **и** переменная `DEPLOY_MODULE=1` или файл фрагментов не пустой (проверка маркера `// 1c-export:assembled` в начале).  
**Пока apply не начат:** `build:ert` компилирует эталонный модуль из unpack, чтобы проверить toolchain.  
**После apply:** фрагменты заменяют модуль при каждом `build:ert`.

### D4. Форма из спеки

**Выбор:** `pnpm run build:form` — байтовая копия `spec/form/main.yaml` → `ert-src/1c-export/Форма.yaml` (GComp native YAML). Постепенная переработка UI — правки в `spec/form/main.yaml` + требования `ui-main-form`.  
**Альтернатива:** отдельный DSL → транслятор в GComp YAML — отложено до усложнения формы.

### D5. Именование и каталоги

| Путь                           | Назначение                |
| ------------------------------ | ------------------------- |
| `src/1c-export/fragments/*.1s` | Исходный модуль по частям |
| `spec/form/main.yaml`          | Спека формы               |
| `ert-src/1c-export/`           | Вход GComp                |
| `dist/1c-export.ert`           | Артефакт для 1С           |

### D6. Документация

Продуктовые и toolchain-требования — delta в change → archive в `openspec/specs/`. `docs/project/*.md` — краткие redirect на соответствующие `openspec/specs/<capability>/spec.md` (после archive — прямые ссылки; до archive — на change specs с пометкой).

### D7. Журнал работы vs OpenSpec journal

Runtime-лог — отдельный файл на диске (см. `runtime-log` spec). Имя по умолчанию рядом с CSV или в каталоге из формы.

### D8. Компиляция ERT

Команда: `gcomp -c -F <dist>/1c-export.ert -DD <ert-src>/1c-export` (рабочий каталог — корень репозитория). `GComp.dll` должна лежать рядом с `gcomp.exe`.

## Risks / Trade-offs

- **[Большой `ert-src` из эталона]** → постепенная замена модуля и формы; не коммитить лишнее из `PictureGallery` при упрощении формы позже.
- **[Универсальные метаданные 7.7]** → spike в apply: перечисление регистров в целевой базе.
- **[Прогресс 1 с]** → троттлинг по `ТекущаяДата()` в модуле; точная реализация — в apply.
- **[CSV и кириллица]** → кодировка файла данных (UTF-8 BOM или CP1251) — зафиксировать в apply по приёмке Excel.

## Migration Plan

1. Scaffold (текущий шаг): change, tooling, bootstrap `ert-src`, stubs docs.
2. Apply: фрагменты движка, новая форма в `spec/form/main.yaml`, деплой модуля в `ert-src`.
3. Archive: sync specs, обновить redirect в `docs/project/`.
4. Rollback: git revert; `unpack:reference` восстанавливает эталонное дерево.

## Open Questions

- Кодировка CSV для Excel заказчика (UTF-8 BOM vs CP1251) — уточнить при первой приёмке.
