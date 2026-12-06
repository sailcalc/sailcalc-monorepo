import { apiFetch, toTimeParameter } from './api.js';

import type { ApiParameters, ApiResponse } from './api.js';
import type { Reading } from '../data/reading.js';

/**
 * Internal format for readings.
 */
type ReadingResponse = [a: Reading[], b: ApiResponse<ReadingDTO[]>];

/**
 * Data transfer object for readings provided by the API.
 */
export interface ReadingDTO {
	'@id': string; // The URL of this reading.
	dateTime: string; // e.g. '2023-05-13T09:00:00Z'.
	measure: string; // The URL of the measure.
	// See https://github.com/pb-uk/river-data-widget/issues/5.
	value?: unknown; // The value in the appropriate units.
}

/**
 * Fetch the readings for a measure.
 *
 * Note that if the measure does not exist the API simply returns an empty
 * `items` array.
 *
 * @param id The EA measure id.
 * @returns A promise for an array of readings for the measure.
 */
export async function fetchMeasureReadings(
	id: string,
	options: { since?: Date } = {},
): Promise<ReadingResponse> {
	// Set the parameters for the request.
	const params: ApiParameters = { _sorted: '' };
	if (options.since) {
		params.since = toTimeParameter(options.since);
	}
	// Get the response, casting the items to ReadingDTOs.
	const response = <ApiResponse<ReadingDTO[]>>(
		await apiFetch(`/id/measures/${id}/readings`, params)
	);
	return [parseReadings(response.data.items)[id] || [], response];
}

export const parseReadings = (
	items: ReadingDTO[],
): Record<string, Reading[]> => {
	const ranges: Record<string, Reading[]> = {};
	for (const { measure, dateTime, value } of items) {
		if (ranges[measure] == null) {
			ranges[measure] = [];
		}
		// Ignore missing or unexpected values - see
		// https://github.com/pb-uk/river-data-widget/issues/5
		if (typeof value === 'number' && !isNaN(value)) {
			ranges[measure].unshift([new Date(dateTime).valueOf() / 1000, value]);
		}
	}

	const rangesById: Record<string, Reading[]> = {};
	for (const [key, range] of Object.entries(ranges)) {
		rangesById[key.substring(key.lastIndexOf('/') + 1)] = range;
	}

	return rangesById;
};
