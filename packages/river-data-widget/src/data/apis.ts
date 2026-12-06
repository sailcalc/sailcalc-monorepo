/** Extract an API name and id from a compound `api/id`. */
export function parseApiId(apiId: string) {
	const parts = apiId.split('/');
	const id = parts.pop() ?? '';
	const api = parts[0] ?? 'fm';
	return { api, id };
}
