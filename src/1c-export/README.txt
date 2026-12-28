Модуль обработки 1c-export: фрагменты в fragments/, порядок в manifest.txt.

Слои (префикс файла):
  10-logging, 11-progress — runtime-log, progress-feedback
  20–21-metadata-* — metadata-discovery, поля формы
  30-engine, 31-csv — export-engine, sink-csv
  15, 16, 17, 90 — форма и события

Сборка: pnpm run build:module (dist/), pnpm run build → dist/1c-export.ert
Спека: openspec/changes/universal-export