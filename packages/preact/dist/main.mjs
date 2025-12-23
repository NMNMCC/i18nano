import { computed, effect, signal } from "@preact/signals";

//#region src/main.ts
/**
* Creates a reactive i18n signal that automatically updates when languages change.
*
* @template T The type of the resource content.
* @param i18n The Internationalization instance.
* @param languages The initial preferred languages, in order of preference.
* @returns A readonly signal containing the loaded resource content, or undefined while loading.
*/
function createI18n(i18n, ...languages) {
	const languagesSignal = signal(languages);
	const resource = signal(void 0);
	effect(() => {
		const langs = languagesSignal.value;
		i18n.get(...langs).then((res) => {
			resource.value = res;
		});
	});
	return computed(() => resource.value);
}
/**
* Creates a language signal that can be used to reactively manage language preferences.
*
* @param initial The initial languages.
* @returns A signal containing the current languages.
*/
function createLanguageSignal(...initial) {
	return signal(initial);
}
/**
* Creates a reactive i18n signal that uses a language signal for automatic updates.
*
* @template T The type of the resource content.
* @param i18n The Internationalization instance.
* @param languagesSignal A signal containing the preferred languages.
* @returns A readonly signal containing the loaded resource content, or undefined while loading.
*/
function createI18nWithSignal(i18n, languagesSignal) {
	const resource = signal(void 0);
	effect(() => {
		const langs = languagesSignal.value;
		i18n.get(...langs).then((res) => {
			resource.value = res;
		});
	});
	return computed(() => resource.value);
}
/**
* Creates a computed signal that derives a value from the i18n resource.
*
* @template T The type of the resource content.
* @template R The type of the derived value.
* @param resourceSignal A readonly signal containing the resource.
* @param selector A function to select a value from the resource.
* @returns A readonly signal containing the derived value.
*/
function selectFromI18n(resourceSignal, selector) {
	return computed(() => {
		const resource = resourceSignal.value;
		if (resource === void 0) return void 0;
		return selector(resource);
	});
}

//#endregion
export { createI18n, createI18nWithSignal, createLanguageSignal, selectFromI18n };
//# sourceMappingURL=main.mjs.map