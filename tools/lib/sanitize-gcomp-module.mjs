/**
 * GComp (UTF-8) для 1С 7.7 допускает в .1s только символы, представимые в CP1251.
 * Исходники фрагментов — UTF-8 с типографикой; перед компиляцией нормализуем.
 */

/** @type {Array<[RegExp, string]>} */
const REPLACEMENTS = [
	[/\u2192/g, '->'], // →
	[/\u2026/g, '...'], // …
	[/\u2014/g, '-'], // —
	[/\u2013/g, '-'], // –
];

/** @param {number} codePoint */
function isAllowedCodePoint(codePoint) {
	if (codePoint === 9 || codePoint === 10 || codePoint === 13) {
		return true;
	}
	if (codePoint >= 32 && codePoint <= 126) {
		return true;
	}
	// Кириллица и Ё/ё
	if (codePoint >= 0x410 && codePoint <= 0x44f) {
		return true;
	}
	if (codePoint === 0x401 || codePoint === 0x451) {
		return true;
	}
	// « » — в CP1251
	if (codePoint === 0xab || codePoint === 0xbb) {
		return true;
	}
	// № и типичная пунктуация CP1251 (релевантная для комментариев)
	if (codePoint === 0x2116) {
		return true;
	}
	return false;
}

/**
 * @param {string} text
 * @returns {{ text: string, issues: Array<{ line: number, col: number, char: string, codePoint: number }> }}
 */
export function sanitizeGcompModule(text) {
	let out = text.replace(/\r\n/g, '\n');
	for (const [re, rep] of REPLACEMENTS) {
		out = out.replace(re, rep);
	}

	/** @type {Array<{ line: number, col: number, char: string, codePoint: number }>} */
	const issues = [];
	const lines = out.split('\n');
	for (let lineIndex = 0; lineIndex < lines.length; lineIndex++) {
		const line = lines[lineIndex];
		for (let col = 0; col < line.length; col++) {
			const codePoint = line.codePointAt(col);
			if (codePoint === undefined) {
				continue;
			}
			if (codePoint > 0xffff) {
				col++;
			}
			if (!isAllowedCodePoint(codePoint)) {
				issues.push({
					line: lineIndex + 1,
					col: col + 1,
					char: String.fromCodePoint(codePoint),
					codePoint,
				});
			}
		}
	}

	return { text: out, issues };
}

/**
 * @param {string} relPath
 * @param {Array<{ line: number, col: number, char: string, codePoint: number }>} issues
 */
export function formatGcompCharsetIssues(relPath, issues) {
	if (issues.length === 0) {
		return '';
	}
	const head = issues.slice(0, 15);
	const lines = head.map(
		(i) => `  строка ${i.line}, поз. ${i.col}: U+${i.codePoint.toString(16).toUpperCase()} «${i.char}»`,
	);
	const tail = issues.length > head.length ? `\n  … ещё ${issues.length - head.length} символ(ов)` : '';
	return `check:gcomp-charset (${relPath}): символы вне допустимого набора для GComp/CP1251:\n${lines.join('\n')}${tail}\nПодсказка: замените типографику (→, —, …) в src/1c-export/fragments/ или расширьте sanitize-gcomp-module.mjs.`;
}
