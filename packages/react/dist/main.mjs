import { useEffect, useState, useSyncExternalStore } from "react";

//#region src/main.ts
/**
* React hook for using i18nano internationalization.
*
* @template T The type of the resource content.
* @param i18n The Internationalization instance.
* @param languages The preferred languages, in order of preference.
* @returns The loaded resource content, or undefined while loading.
*/
function useI18n(i18n, ...languages) {
	const [resource, setResource] = useState();
	useEffect(() => {
		let cancelled = false;
		i18n.get(...languages).then((res) => {
			if (!cancelled) setResource(res);
		});
		return () => {
			cancelled = true;
		};
	}, [i18n, ...languages]);
	return resource;
}
/**
* Creates a language store that can be used across components.
*
* @param initial The initial languages.
* @returns A tuple of [getLanguages, setLanguages, subscribe].
*/
function createLanguageStore(...initial) {
	let languages = initial;
	const listeners = /* @__PURE__ */ new Set();
	const get = () => languages;
	const set = (newLanguages) => {
		languages = newLanguages;
		listeners.forEach((l) => l());
	};
	const subscribe = (cb) => {
		listeners.add(cb);
		return () => listeners.delete(cb);
	};
	return [
		get,
		set,
		subscribe
	];
}
/**
* React hook for using the language store.
*
* @param store The language store created by createLanguageStore.
* @returns The current languages.
*/
function useLanguages(store) {
	const [get, , subscribe] = store;
	return useSyncExternalStore(subscribe, get, get);
}
/**
* React hook for using i18nano with a language store.
*
* @template T The type of the resource content.
* @param i18n The Internationalization instance.
* @param store The language store.
* @returns The loaded resource content, or undefined while loading.
*/
function useI18nWithStore(i18n, store) {
	return useI18n(i18n, ...useLanguages(store));
}

//#endregion
export { createLanguageStore, useI18n, useI18nWithStore, useLanguages };
//# sourceMappingURL=main.mjs.map