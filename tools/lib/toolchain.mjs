import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..', '..');

export function getRepoRoot() {
	return repoRoot;
}

export function loadToolchain() {
	const configPath = join(repoRoot, 'config', 'toolchain.json');
	const raw = readFileSync(configPath, 'utf8');
	const config = JSON.parse(raw);
	if (!config.gcompExe) {
		throw new Error(`В config/toolchain.json отсутствует gcompExe`);
	}
	return config;
}
