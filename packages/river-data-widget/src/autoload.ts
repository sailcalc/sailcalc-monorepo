import { loadWidget } from './widget/render.js';

const autoload = async () => {
	const promises: Promise<any>[] = [];
	for (const el of document.querySelectorAll('[data-river-data-widget]')) {
		try {
			promises.push(loadWidget(<HTMLElement>el));
		} catch (error) {
			console.error(error, { error });
		}
	}
	return Promise.allSettled(promises);
};

if (document.readyState === 'loading') {
	// Loading hasn't finished yet.
	document.addEventListener('DOMContentLoaded', autoload);
} else {
	// `DOMContentLoaded` has already fired.
	void autoload();
}
