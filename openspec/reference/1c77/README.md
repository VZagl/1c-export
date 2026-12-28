# Справка 1С 7.7 для разработки 1c-export

Курируемые выжимки для ассистентов и разработчиков. Полная справка платформы в git **не хранится**.

Нормативные требования: capability **platform-1c77** в [OpenSpec](../../changes/universal-export/specs/platform-1c77/spec.md).

## Иерархия источников

1. **Этот каталог** — [`openspec/reference/1c77/`](.) (зарезервированные слова, inventory API, метаданные).
2. **OpenSpec** — `metadata-discovery`, `export-engine`, `platform-1c77`.
3. **Код** — [`src/1c-export/fragments/`](../../../src/1c-export/fragments/), порядок [`manifest.txt`](../../../src/1c-export/manifest.txt).

Для человека первоисточник — **1С:Предприятие 7.7**: конфигуратор → Синтакс-Помощник, справка по встроенному языку и глобальным объектам.

Локальный путь к CHM (заполнить на своей машине, в git не коммитить):

```text
# Пример: C:\1cv77\bin\1cv7.chm
Путь к справке 7.7: _______________________________
```

## Запрещено для справки по коду `.1s`

- **Context7** и прочие индексы документации **платформы 8+** (в т.ч. 1c-dn, its.1c.ru для 8.x).
- Документация и примеры **1С 8.x** (см. [`anti-patterns-8x.md`](anti-patterns-8x.md)).
- Выдуманные методы без записи в [`global-objects-inventory.md`](global-objects-inventory.md) и без проверки в Синтакс-Помощнике.

Эталоны `temp/*.ERT` — только локально, через `pnpm run unpack:reference`; не редактировать бинарники ([journal](../../changes/universal-export/journal.md)).

## Файлы каталога

| Файл                                                         | Назначение                             |
| ------------------------------------------------------------ | -------------------------------------- |
| [`reserved-keywords.md`](reserved-keywords.md)               | Зарезервированные слова языка          |
| [`language-outline.md`](language-outline.md)                 | Каркас синтаксиса 7.7                  |
| [`metadata-api.md`](metadata-api.md)                         | Объект `Метаданные` (проверено spike)  |
| [`global-objects-inventory.md`](global-objects-inventory.md) | Глобальные объекты и функции в модуле  |
| [`anti-patterns-8x.md`](anti-patterns-8x.md)                 | Типичные ошибки ассистента (8.x → 7.7) |

## Workflow для правок модуля

1. Прочитать релевантные файлы из таблицы выше.
2. Повторить стиль соседнего фрагмента; соблюдать порядок объявлений в `manifest.txt`.
3. Новые идентификаторы сверить с `reserved-keywords.md`.
4. Новый глобальный вызов — дополнить `global-objects-inventory.md` после проверки в 7.7.
5. `pnpm run build:module` или `pnpm run build`; приёмка `.ert` в базе 7.7.

## Поддержка

При расхождении со Синтакс-Помощником **правят reference**, затем при необходимости — delta **platform-1c77** в OpenSpec.
