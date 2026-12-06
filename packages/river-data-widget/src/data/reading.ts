// import { fetchMeasureReadings } from '../flood-monitoring-api/index.js';

import { fetchMeasureReadings as fetchFloodMonitoringReadings } from '../flood-monitoring-api/index.js';
import { RiverDataWidgetError } from '../error.js';
import { startOfDay, MINUTE_MS } from '../utils/time.js';
import { useStore } from './store.js';
// Throttle requests to five minutes.
const THROTTLE_MS = 5 * MINUTE_MS;

/** Readings are stored as tuples `[timestamp, value]`. */
export type Reading = [
	/** Unix epoch timestamp (seconds). */
	number,
	/** Value. */
	number, // Value.
];

export interface StoredReadings {
	storedSince: number;
	lastCheck: number;
	data: Reading[];
}

export async function fetchMeasureReadings(
	measureId: string,
	options: {
		/** Time from (>=). */
		since?: Date;
	} = {},
): Promise<Reading[]> {
	// Default to the last 7 days in local time.
	const requestedSince =
		(options.since ?? startOfDay(null, -7, true)).valueOf() / 1000;

	// Get the cached readings.
	const store = useStore();
	const key = `readings|${measureId}`;

	const stored: StoredReadings = store.get(key) ?? {
		data: [],
		lastCheck: 0,
		storedSince: Infinity,
	};
	const { data, lastCheck } = stored;
	let { storedSince } = stored;

	// Discard any older than requested.
	const discardBefore = requestedSince;
	while (data.length && data[0][0] < discardBefore) {
		storedSince = data[0][0];
		data.shift();
	}

	// If we have data early enough apply throttle.
	const lastStored = data.length ? data[data.length - 1][0] : 0;
	if (
		storedSince <= requestedSince
		&& Date.now() < lastCheck * 1000 + THROTTLE_MS
	) {
		// Throttled.
		return filterSince(data, requestedSince);
	}

	const fetchOptions = {
		...options,
		since: new Date(Math.max(requestedSince, lastStored) * 1000),
	};

	// Use the correct API to fetch the data.
	const parts = measureId.split('/');
	const id = parts.pop() ?? '';
	const api = parts[0] ?? 'fm';
	let newData: Reading[] = [];
	switch (api) {
		case 'fm': {
			[newData] = await fetchFloodMonitoringReadings(id, fetchOptions);
			break;
		}
		default:
			throw new RiverDataWidgetError(`Invalid API: ${api}`);
	}

	mergeReadings(data, newData);
	storedSince = Math.min(requestedSince, storedSince);
	store.set(key, { lastCheck: Date.now() / 1000, data, storedSince });
	return filterSince(data, requestedSince);
}

export function filterSince(data: Reading[], since: number) {
	const position = data.findIndex((reading) => reading[0] >= since);
	return position < 0 ? [] : data.slice(position);
}

export const mergeReadings = (first: Reading[], second: Reading[]): void => {
	if (!second.length) return;

	let firstPos = first.length - 1;
	while (firstPos >= 0 && first[firstPos][0] >= second[0][0]) {
		--firstPos;
	}
	first.splice(firstPos + 1, Infinity, ...second);
};
