# progress-feedback Specification

## Purpose

Задаёт информативность хода выгрузки для пользователя в ограничениях UI 1С 7.7.

## Requirements

### Requirement: Periodic UI refresh

Во время выгрузки форма MUST обновлять показатели прогресса не реже одного раза в секунду, пока процесс активен.

#### Scenario: Long catalog export

- **WHEN** выгружается большой справочник
- **THEN** счётчик обработанных элементов на форме меняется примерно каждую секунду

### Requirement: Stage and object labeling

Статус MUST показывать текущий этап (подсчёт, чтение, запись) и имя объекта метаданных или порции.

#### Scenario: User reads status line

- **WHEN** пользователь смотрит на форму во время работы
- **THEN** он видит понятное описание текущего шага

### Requirement: Progress fraction when total known

Если известно общее число записей, форма MUST показывать «обработано N из M» и процент выполнения.

#### Scenario: Known row count

- **WHEN** завершён подсчёт записей с отбором
- **THEN** форма отображает долю обработанных записей

### Requirement: Cooperative interruption handling

Обновление прогресса MUST сочетаться с обработкой прерывания платформы, чтобы UI оставался отзывчивым в пределах 7.7.

#### Scenario: Interrupt during progress update

- **WHEN** пользователь инициирует прерывание
- **THEN** форма отражает остановку после ближайшей порции
