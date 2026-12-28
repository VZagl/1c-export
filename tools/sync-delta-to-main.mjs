/**
 * Перенос delta-спек change → main specs (openspec/specs/) с пересчётом относительных ссылок.
 *
 * Использование:
 *   node tools/sync-delta-to-main.mjs --change <change-id>
 *   node tools/sync-delta-to-main.mjs --change-dir openspec/changes/<id>/specs
 *
 * После записи: openspec validate --specs
 */

import fs from 'node:fs';
import path from 'node:path';

const REL_LINK_IN_MARKDOWN = /\]\((\.\.[\\/][^)]*)\)/g;

function parseArgs(argv) {
	let change = '';
	let changeDir = '';
	for (let i = 2; i < argv.length; i += 1) {
		if (argv[i] === '--change' && argv[i + 1]) {
			change = argv[++i];
		} else if (argv[i] === '--change-dir' && argv[i + 1]) {
			changeDir = argv[++i];
		} else if (argv[i] === '-h' || argv[i] === '--help') {
			console.log(`Использование:
  node tools/sync-delta-to-main.mjs --change <change-id>
  node tools/sync-delta-to-main.mjs --change-dir <путь-к-specs-в-change>`);
			process.exit(0);
		}
	}
	if (!changeDir && !change) {
		console.error('Укажите --change <id> или --change-dir <путь>');
		process.exit(1);
	}
	return { change, changeDir };
}

function rewriteRelativeMarkdownLinks(markdown, fromDirAbs, toDirAbs) {
	return markdown.replace(REL_LINK_IN_MARKDOWN, (full, relUrl) => {
		const hashIdx = relUrl.indexOf('#');
		const urlPath = hashIdx >= 0 ? relUrl.slice(0, hashIdx) : relUrl;
		const hashPart = hashIdx >= 0 ? relUrl.slice(hashIdx) : '';
		const resolved = path.normalize(path.join(fromDirAbs, urlPath));
		let newRel = path.relative(toDirAbs, resolved).split(path.sep).join('/');
		if (newRel === '') {
			newRel = '.';
		} else if (!newRel.startsWith('.')) {
			newRel = `./${newRel}`;
		}
		return `](${newRel}${hashPart})`;
	});
}

function deltaToMainBody(deltaText, cap) {
	const purposeM = deltaText.match(/## Purpose\s*\n+([\s\S]*?)\n+## ADDED Requirements/);
	const addedM = deltaText.match(/## ADDED Requirements\s*\n([\s\S]*)$/);
	if (!purposeM || !addedM) {
		throw new Error(`не удалось разобрать delta: ${cap}`);
	}
	const purpose = purposeM[1].trimEnd();
	const requirements = addedM[1].trimEnd();
	return `# ${cap} Specification\n\n## Purpose\n\n${purpose}\n\n## Requirements\n\n${requirements}\n`;
}

function listCapabilities(deltaSpecsRoot) {
	if (!fs.existsSync(deltaSpecsRoot)) {
		throw new Error(`каталог delta specs не найден: ${deltaSpecsRoot}`);
	}
	return fs
		.readdirSync(deltaSpecsRoot, { withFileTypes: true })
		.filter((d) => d.isDirectory() && fs.existsSync(path.join(deltaSpecsRoot, d.name, 'spec.md')))
		.map((d) => d.name);
}

const repoRoot = process.cwd();
const { change, changeDir } = parseArgs(process.argv);
const deltaSpecsRoot = changeDir
	? path.resolve(repoRoot, changeDir)
	: path.join(repoRoot, 'openspec', 'changes', change, 'specs');

const caps = listCapabilities(deltaSpecsRoot);

for (const cap of caps) {
	const deltaPath = path.join(deltaSpecsRoot, cap, 'spec.md');
	const deltaDirAbs = path.dirname(deltaPath);
	const mainDirAbs = path.join(repoRoot, 'openspec', 'specs', cap);
	const mainPath = path.join(mainDirAbs, 'spec.md');

	const deltaText = fs.readFileSync(deltaPath, 'utf8');
	let main = deltaToMainBody(deltaText, cap);
	main = rewriteRelativeMarkdownLinks(main, deltaDirAbs, mainDirAbs);

	fs.mkdirSync(mainDirAbs, { recursive: true });
	fs.writeFileSync(mainPath, main, 'utf8');
	console.log('synced', cap);
}

console.log(`готово: ${caps.length} capability → openspec/specs/`);
