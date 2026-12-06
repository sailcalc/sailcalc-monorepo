const PREFIX = 'riverDataWidget' as const;

const addPrefix = (key: string): string => `${PREFIX}|${key}`;

let instance: Store;

/**
 * A key-value store using localStorage.
 *
 * A list of keys is kept in localStorage[PREFIX] but nothing is cached: there
 * may be more than one instance open and potentially writing.
 */
class Store {
	/** An array of (unprefixed) keys. */
	get keys(): string[] {
		const storedKeys = localStorage.getItem(PREFIX);
		return storedKeys === null ? [] : JSON.parse(storedKeys);
	}

	clear(destroy = false) {
		for (const key of this.keys) {
			localStorage.removeItem(addPrefix(key));
		}
		if (destroy) {
			localStorage.removeItem(PREFIX);
			return;
		}
		localStorage.setItem(PREFIX, JSON.stringify([]));
	}

	/**
	 * Get the value associated with a key.
	 *
	 * @returns The value or `null` if the key is not set.
	 */
	get(key: string) {
		const value = localStorage.getItem(addPrefix(key));
		return value === null ? null : JSON.parse(value);
	}

	/** Return `true` if the key exists in localStorage. */
	has(key: string): boolean {
		return this.keys.includes(key);
	}

	/** Set a key. */
	set(key: string, value: unknown) {
		const json = JSON.stringify(value);
		const storedKeys = localStorage.getItem(PREFIX);
		const keys: string[] = storedKeys === null ? [] : JSON.parse(storedKeys);
		if (!keys.includes(key)) {
			keys.push(key);
			localStorage.setItem(PREFIX, JSON.stringify(keys));
		}
		localStorage.setItem(addPrefix(key), json);
	}

	/** Get the approximate size in bytes. */
	size() {
		// Start with the length of the keys.
		let size: number = localStorage.getItem(PREFIX)?.length ?? 0;
		// Add the length of the key store.
		if (size > 0) size += PREFIX.length;

		for (const key of this.keys) {
			const prefixed = addPrefix(key);
			const current = localStorage.getItem(prefixed);
			// If the key exists, add its length and the length of its value.
			if (current !== null) size += prefixed.length + current.length;
		}

		// Everything is UTF-16 so (approximately) twice the string length in bytes.
		return size * 2;
	}

	/**
	 * Delete a key.
	 *
	 * @returns `true` if the key was deleted, `false` if it did not exist.
	 */
	unset(key: string): boolean {
		// Remove it before we do anything else.
		localStorage.removeItem(addPrefix(key));

		// Then remove it from the list of keys.
		const storedKeys = localStorage.getItem(PREFIX);
		const keys: string[] = storedKeys === null ? [] : JSON.parse(storedKeys);
		const index = keys.indexOf(key);

		// If it doesn't exist we don't have to remove it.
		if (index === -1) return false;

		keys.splice(index, 1);
		localStorage.setItem(PREFIX, JSON.stringify(keys));
		return true;
	}
}

/** Get the singleton instance of the store, creating if necessary. */
export const useStore = (): Store => instance ?? (instance = new Store());
