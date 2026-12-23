import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { getRepoRoot } from './lib/toolchain.mjs';

const root = getRepoRoot();
const src = join(root, 'spec', 'form', 'main.yaml');
const dest = join(root, 'ert-src', '1c-export', 'Форма.yaml');

mkdirSync(dirname(dest), { recursive: true });
copyFileSync(src, dest);
console.log(`build:form OK → ${dest}`);
