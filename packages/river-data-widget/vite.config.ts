import { defineConfig } from 'vite-plus';

const postBanner = `/*!
 * RiverDataWidget https://github.com/sailcalc/sailcalc-monorepo/packages/river-data-widget.
 *
 * @copyright Copyright (C) 2022-26 pbuk https://github.com/pb-uk.
 * @license MIT see LICENSE.
 */`;

export default defineConfig({
	pack: [
		{
			// dts: { tsgo: true },
			dts: true,
			exports: true,
			sourcemap: true,
		},
		// Load directly in browser to populate identified targets.
		{
			entry: './src/autoload.ts',
			dts: false,

			// Create a minified bundle.
			outputOptions: {
				comments: {
					jsdoc: false,
					annotation: false,
					legal: false,
				},
				minify: true,
				postBanner,
				sourcemap: true,
			},
		},
	],
});
