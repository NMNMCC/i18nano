import {
	signal,
	computed,
	effect,
	type Signal,
	type ReadonlySignal
} from "@preact/signals"
import type {Internationalization} from "@i18nano/core"

/**
 * Creates a reactive i18n signal that automatically updates when languages change.
 *
 * @template T The type of the resource content.
 * @param i18n The Internationalization instance.
 * @param languages The initial preferred languages, in order of preference.
 * @returns A readonly signal containing the loaded resource content, or undefined while loading.
 */
export function createI18n<T>(
	i18n: Internationalization<T>,
	...languages: string[]
): ReadonlySignal<T | undefined> {
	const languagesSignal = signal(languages)
	const resource = signal<T | undefined>(undefined)

	effect(() => {
		const langs = languagesSignal.value
		i18n.get(...langs).then(res => {
			resource.value = res
		})
	})

	return computed(() => resource.value)
}

/**
 * Creates a language signal that can be used to reactively manage language preferences.
 *
 * @param initial The initial languages.
 * @returns A signal containing the current languages.
 */
export function createLanguageSignal(...initial: string[]): Signal<string[]> {
	return signal(initial)
}

/**
 * Creates a reactive i18n signal that uses a language signal for automatic updates.
 *
 * @template T The type of the resource content.
 * @param i18n The Internationalization instance.
 * @param languagesSignal A signal containing the preferred languages.
 * @returns A readonly signal containing the loaded resource content, or undefined while loading.
 */
export function createI18nWithSignal<T>(
	i18n: Internationalization<T>,
	languagesSignal: Signal<string[]>
): ReadonlySignal<T | undefined> {
	const resource = signal<T | undefined>(undefined)

	effect(() => {
		const langs = languagesSignal.value
		i18n.get(...langs).then(res => {
			resource.value = res
		})
	})

	return computed(() => resource.value)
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
export function selectFromI18n<T, R>(
	resourceSignal: ReadonlySignal<T | undefined>,
	selector: (resource: T) => R
): ReadonlySignal<R | undefined> {
	return computed(() => {
		const resource = resourceSignal.value
		if (resource === undefined) return undefined
		return selector(resource)
	})
}
