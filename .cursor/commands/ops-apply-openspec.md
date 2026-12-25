# ops-apply-openspec — Реализация OpenSpec change

**Назначение:** Выполнить задачи из `tasks.md` активного change. Перед правками в прикладном коде (раздел [«Структура кода»](../../docs/project/README.md#code-structure)) — **feature-ветка с подтверждением** (см. ниже).

<a id="ops-apply-openspec"></a>

**Skill:** `openspec-apply-change` (`.agents/skills` или bundled). **Дополнительно:** [git-feature-branch.md](git-feature-branch.md#git-feature-branch).

**Источники:** раздел [«Git и workflow»](../../docs/project/README.md#workflow), `openspec/config.yaml`

---

## Алгоритм

### 0. Feature-ветка (та же ветка на весь change)

1. Определить `change-id` и `prefix` — раздел [«Git и workflow»](../../docs/project/README.md#workflow).
2. Ожидаемое имя: `{prefix}/<change-id>`.
3. Если `git branch --show-current` **не** совпадает — **`/git-feature-branch`** (**с подтверждением**). План (`openspec/changes/…`) и код коммитятся **только** на этой ветке.
4. **Не** редактировать прикладной код, пока ветка не совпадает и пользователь не подтвердил её создание (если нужно).

### 1–N. Apply

Далее следовать skill **openspec-apply-change**: `openspec status`, `openspec instructions apply`, задачи из `tasks.md`, быстрая проверка из раздела [«Сборка»](../../docs/project/README.md#build) по мере необходимости.

## Не делать

- `git add` / `git commit` без явного запроса пользователя.
- Пропускать шаг 0 при реализации product-change.
