import { fetchMeasure as fetchFloodMonitoringMeasure } from '../flood-monitoring-api/index.js';
import { parseApiId } from './apis.js';
import { RiverDataWidgetError } from '../error.js';

export async function fetchMeasure(measureId: string) {
	// Use the correct API to fetch the data.
	const { api, id } = parseApiId(measureId);

	switch (api) {
		case 'fm': {
			return fetchFloodMonitoringMeasure(id);
		}
		default:
			throw new RiverDataWidgetError(`Invalid API: ${api}`);
	}
}
