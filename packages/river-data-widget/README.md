# river-data-widget

A web widget to display river flow and other data.

## Quick start

Import from CDN:

```html
<script
	src="https://cdn.jsdelivr.net/npm/river-data-widget@2.0.0/dist/autoload.mjs"
	integrity="sha384-cermYgaMJQQDtCP+90Ps6Nv4pPJxrhT2rl4WhK7Q4nRQ5G+FGmBRRJNAEcJZACJX"
	crossorigin="anonymous"
></script>
```

Create an element with a `data-river-data-widget` attribute:

```html
<h3>Flow at Kingston</h3>
<div
	style="max-width: 480px; margin: 1em 0;"
	data-river-data-widget="measure/3400TH-flow--i-15_min-m3_s"
	data-river-data-widget-min-value="0"
></div>
```
