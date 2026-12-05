import { defineConfig } from 'vite-plus';

export default defineConfig({
	fmt: {
		useTabs: true,
		tabWidth: 2,
		singleQuote: true,
		endOfLine: 'lf',
		experimentalOperatorPosition: 'start',
		printWidth: 80,
		proseWrap: 'always',
		overrides: [
			{
				files: ['**/**.astro', '**/**.svelte'],
				options: {
					printWidth: 100,
				},
			},
			{
				files: ['**/*.mdx'],
				options: {
					// Wrapping in mdx files can cause problems.
					// proseWrap: 'preserve'
				},
			},
		],
	},
	lint: {
		jsPlugins: [{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
		rules: { 'vite-plus/prefer-vite-plus-imports': 'error' },
		options: { typeAware: true, typeCheck: true },
	},
	run: {
		cache: true,
	},
});
