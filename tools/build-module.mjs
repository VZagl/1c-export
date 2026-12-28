import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { formatProcedureOrderErrors } from './lib/check-module-procedure-order.mjs';
import { formatGcompCharsetIssues, sanitizeGcompModule } from './lib/sanitize-gcomp-module.mjs';
import { getRepoRoot } from './lib/toolchain.mjs';

const root = getRepoRoot();
const productDir = join(root, 'src', '1c-export');
const manifestPath = join(productDir, 'manifest.txt');
const fragmentsDir = join(productDir, 'fragments');
const distDir = join(root, 'dist');
const outPath = join(distDir, '1c-export.МодульФормы.1s');

const manifest = readFileSync(manifestPath, 'utf8');
const files = manifest
	.split(/\r?\n/)
	.map((line) => line.trim())
	.filter((line) => line && !line.startsWith('#'));

const parts = [];
for (const name of files) {
	const path = join(fragmentsDir, name);
	parts.push(readFileSync(path, 'utf8').replace(/\r\n/g, '\n'));
}

let assembled = parts.join('\n');
const orderError = formatProcedureOrderErrors(assembled, outPath);
if (orderError) {
	console.error(orderError);
	process.exit(1);
}

const { text: sanitized, issues } = sanitizeGcompModule(assembled);
const charsetError = formatGcompCharsetIssues('1c-export.МодульФормы.1s', issues);
if (charsetError) {
	console.error(charsetError);
	process.exit(1);
}
assembled = sanitized;

mkdirSync(distDir, { recursive: true });
writeFileSync(outPath, assembled, 'utf8');
console.log(`build:module OK → ${outPath} (${files.length} фрагментов)`);
