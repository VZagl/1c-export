/**
 * 1С 7.7: вызов процедуры/функции модуля до её объявления по тексту → «Процедура не обнаружена».
 * Проверка по склеенному модулю (после manifest.txt).
 */

const DEF_RE = /^(?:Процедура|Функция)\s+([^\s(]+)/i;
const CALL_RE = /([A-Za-zА-Яа-яЁё_][A-Za-zА-Яа-яЁё0-9_]*)\s*\(/gu;

function stripLineComment(line) {
	const idx = line.indexOf('//');
	return idx >= 0 ? line.slice(0, idx) : line;
}

/**
 * @param {string} source
 * @returns {{ callLine: number; name: string; defLine: number }[]}
 */
export function findForwardProcedureCalls(source) {
	const lines = source.split('\n');
	/** @type {Map<string, number>} */
	const definitions = new Map();

	for (let i = 0; i < lines.length; i++) {
		const trimmed = stripLineComment(lines[i]).trim();
		const m = trimmed.match(DEF_RE);
		if (m) {
			const name = m[1];
			if (!definitions.has(name)) {
				definitions.set(name, i + 1);
			}
		}
	}

	/** @type {{ callLine: number; name: string; defLine: number }[]} */
	const errors = [];

	for (let i = 0; i < lines.length; i++) {
		const raw = stripLineComment(lines[i]);
		const trimmed = raw.trim();
		if (DEF_RE.test(trimmed)) {
			continue;
		}

		CALL_RE.lastIndex = 0;
		let m;
		while ((m = CALL_RE.exec(raw)) !== null) {
			const name = m[1];
			const defLine = definitions.get(name);
			if (defLine !== undefined && defLine > i + 1) {
				errors.push({ callLine: i + 1, name, defLine });
			}
		}
	}

	return errors;
}

/**
 * @param {string} source
 * @param {string} [label]
 * @returns {string | null} сообщение об ошибке или null
 */
export function formatProcedureOrderErrors(source, label = 'модуль') {
	const errors = findForwardProcedureCalls(source);
	if (errors.length === 0) {
		return null;
	}
	const lines = errors.map(
		(e) => `  строка ${e.callLine}: вызов «${e.name}()» раньше объявления (строка ${e.defLine})`,
	);
	return (
		`check:module-order (${label}): в 1С 7.7 процедуры/функции должны быть объявлены выше первого вызова по тексту модуля.\n` +
		lines.join('\n') +
		'\nПодсказка: измените порядок в src/1c-export/manifest.txt или перенесите объявление выше по тексту.'
	);
}
