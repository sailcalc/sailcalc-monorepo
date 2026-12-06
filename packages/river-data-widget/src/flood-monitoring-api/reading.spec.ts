import { describe, it, expect } from 'vite-plus/test';

import { parseReadings, type ReadingDTO } from './reading.js';

describe('Flood monitoring API readings', function () {
	describe('parseReadings', function () {
		it('should parse a response with an undocumented value', function () {
			// xprettier-ignore
			const items = [
				{
					'@id': 'ignored',
					dateTime: '2024-01-08T13:00:00Z',
					measure: 'can/be/any/name',
					value: [355.858, 371.289],
				},
				{
					'@id': 'ignored',
					dateTime: '2024-01-08T12:45:00Z',
					measure: 'can/be/any/name',
					value: 372.456,
				},
			] as unknown as ReadingDTO[];
			const parsed = parseReadings(items);
			expect(parsed.name).to.eql([[1704717900, 372.456]]);
		});
	});
});
