import { defineConfig } from 'vite-plus';

export default defineConfig({
	pack: {
		dts: true,
		// dts: { tsgo: true },
		exports: true,
	},
});
