import { FloodMonitoringApiError } from './error.js';
import { apiFetch, type ApiResponse } from './api.js';

export interface MeasureDTO {
	/** id as a URL. */
	'@id': string;
	/** Measure name. */
	label: string;
	latestReading: {
		dateTime: string;
		value: number | string | number[];
	};
}

export function parseMeasureId(measureId: string) {
	// ............base/ stat-paramet-qualifi- type  -interva-unit
	const regExp = /(.*)-([^-]*)-([^-]*)-([^-]*)-([^-]*)-([^-]*)$/;
	const matches = measureId.match(regExp);
	if (matches === null) {
		throw new FloodMonitoringApiError('Cannot parse measure id', { measureId });
	}
	const [unit, interval, type, qualifier, parameter, stationId] =
		matches.reverse();
	const qualifiedParameter = qualifier.length
		? `${parameter}-${qualifier}`
		: parameter;
	return {
		stationId,
		parameter,
		qualifier,
		type,
		interval,
		unit,
		qualifiedParameter,
	};
}

const measureTranslations: Record<string, Record<string, string>> = {
	unit: {
		m3_s: 'm³/s',
		mAOD: 'm',
		mASD: 'm',
	},
	qualifiedParameter: {
		'level-stage': 'level',
		'level-downstage': 'downstream level',
	},
} as const;

export function translateMeasureProperties(measure: Record<string, string>) {
	const translated: Record<string, string> = {};
	for (const prop in measure) {
		const value = measure[prop];
		if (measureTranslations[prop] && measureTranslations[prop][value]) {
			translated[prop] = measureTranslations[prop][value];
		} else {
			translated[prop] = value;
		}
	}
	return translated;
}

export async function fetchMeasure(id: string) {
	return (await apiFetch(`/id/measures/${id}`)) as ApiResponse<MeasureDTO>;
}
