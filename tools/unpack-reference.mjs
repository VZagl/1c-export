import { existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { getRepoRoot, loadToolchain } from './lib/toolchain.mjs';

const root = getRepoRoot();
const { gcompExe } = loadToolchain();
const referenceErt = join(root, 'temp', 'Uni_print_spr.ERT');
const destDir = join(root, 'ert-src', '1c-export');

if (!existsSync(referenceErt)) {
	console.error(`Эталон не найден: ${referenceErt}`);
	process.exit(1);
}

mkdirSync(dirname(destDir), { recursive: true });

const result = spawnSync(gcompExe, ['-d', '-F', referenceErt, '-DD', destDir], {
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
console.log(`unpack:reference OK → ${destDir}`);
