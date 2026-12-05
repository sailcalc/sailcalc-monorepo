/**
 * Prepare the web browser package including documenting the SRI.
 */
import fs from 'node:fs';
import { createHash } from 'node:crypto';

import { version } from '../dist/index.mjs';
import pkg from '../package.json' with { type: 'json' };

function generateSri() {
	const algorithm = 'sha384';
	const bytes = fs.readFileSync('./dist/autoload.mjs');
	const sri = createHash(algorithm).update(bytes).digest('base64');
	return `${algorithm}-${sri}`;
}

const sri = generateSri();

if (version !== pkg.version) {
	throw new Error(
		`Version ${version} in dist/index.mjs does not match package.json (${pkg.version}`,
	);
}

const readme = fs
	.readFileSync('./README.md', { encoding: 'utf8' })
	.split('')
	.join('')
	.split('');
let pos = readme.indexOf(`@${version}/dist/autoload.mjs"`);

if (pos < 0) {
	throw new Error(`README does not point to current version ${version}`);
}

pos = readme.indexOf(`integrity="${sri}"`);

if (pos < 0) {
	throw new Error(`README does not include SRI ${sri}`);
}
