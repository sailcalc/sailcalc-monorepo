export const FONT_STACK =
	'system-ui, "Segoe UI", Roboto, Helvetica, Arial, sans-serif' as const;

export const round3 = (value: number) =>
	value < 100 ? value.toPrecision(3) : Math.round(value).toString();
