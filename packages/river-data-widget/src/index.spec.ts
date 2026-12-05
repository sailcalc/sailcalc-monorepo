import { describe, it, expect } from 'vite-plus/test';

import { version } from './version.js';

import pkg from '../package.json' with { type: 'json' };

describe('The esm/cjs module entry point', function () {
	it('should have the right version', function () {
		expect(version).to.equal(pkg.version);
	});
});
