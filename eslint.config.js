import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';

const noDefaultExportRules = {
	'no-restricted-syntax': [
		'error',
		{
			selector: 'ExportDefaultDeclaration',
			message:
				'Не используйте export default в src/. Используйте named export. См. docs/project/tech-stack-frontend.md',
		},
		{
			selector: 'ExportNamedDeclaration[specifiers.0.type="ExportDefaultSpecifier"]',
			message:
				'Не используйте export { … as default } в src/. Используйте named export. См. docs/project/tech-stack-frontend.md',
		},
	],
};

const aliasImportRules = {
	'no-restricted-imports': [
		'error',
		{
			patterns: [
				{
					group: ['../*', '../**'],
					message:
						'Используйте alias @/ (src/) вместо parent-relative импортов (../). См. docs/project/project-structure.md',
				},
			],
		},
	],
};

export default defineConfig([
	globalIgnores(['dist', 'temp']),
	{
		files: ['**/*.{js,mjs}'],
		ignores: ['src/**'],
		extends: [js.configs.recommended],
		languageOptions: {
			globals: globals.node,
			sourceType: 'module',
		},
	},
	{
		files: ['**/*.cjs'],
		extends: [js.configs.recommended],
		languageOptions: {
			globals: globals.node,
			sourceType: 'commonjs',
		},
	},
	{
		files: ['src/**/*.js'],
		extends: [js.configs.recommended],
		languageOptions: {
			globals: globals.browser,
		},
		rules: {
			...noDefaultExportRules,
			...aliasImportRules,
		},
	},
]);
