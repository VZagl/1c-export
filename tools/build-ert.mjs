import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { getRepoRoot, loadToolchain } from './lib/toolchain.mjs';

const root = getRepoRoot();
const { gcompExe } = loadToolchain();
const srcDir = join(root, 'ert-src', '1c-export');
const outErt = join(root, 'dist', '1c-export.ert');
const distModule = join(root, 'dist', '1c-export.МодульФормы.1s');
const ertModule = join(srcDir, 'МодульФормы.1s');

const marker = '// 1c-export:assembled';
if (existsSync(distModule)) {
	const head = readFileSync(distModule, 'utf8').slice(0, 200);
	if (head.includes(marker)) {
		copyFileSync(distModule, ertModule);
		console.log('build:ert: модуль из dist/ подставлен в ert-src');
	}
}

mkdirSync(dirname(outErt), { recursive: true });

const result = spawnSync(gcompExe, ['-c', '-F', outErt, '-DD', srcDir], {
	cwd: root,
	stdio: 'inherit',
	shell: false,
});

if (result.error) {
	console.error(result.error.message);
	process.exit(1);
}
if (result.status !== 0) {
	process.exit(result.status ?? 1);
}
console.log(`build:ert OK → ${outErt}`);
