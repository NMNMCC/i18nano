import {useEffect, useState, useSyncExternalStore} from "react"
import type {Internationalization} from "@i18nano/core"

/**
 * React hook for using i18nano internationalization.
 *
 * @template T The type of the resource content.
 * @param i18n The Internationalization instance.
 * @param languages The preferred languages, in order of preference.
 * @returns The loaded resource content, or undefined while loading.
 */
export function useI18n<T>(
	i18n: Internationalization<T>,
	...languages: string[]
): T | undefined {
	const [resource, setResource] = useState<T>()

	useEffect(() => {
		let cancelled = false
		i18n.get(...languages).then(res => {
			if (!cancelled) setResource(res)
		})
		return () => {
			cancelled = true
		}
	}, [i18n, ...languages])

	return resource
}

/**
 * Creates a language store that can be used across components.
 *
 * @param initial The initial languages.
 * @returns A tuple of [getLanguages, setLanguages, subscribe].
 */
export function createLanguageStore(
	...initial: string[]
): [
	() => string[],
	(languages: string[]) => void,
	(cb: () => void) => () => void
] {
	let languages = initial
	const listeners = new Set<() => void>()

	const get = () => languages
	const set = (newLanguages: string[]) => {
		languages = newLanguages
		listeners.forEach(l => l())
	}
	const subscribe = (cb: () => void) => {
		listeners.add(cb)
		return () => listeners.delete(cb)
	}

	return [get, set, subscribe]
}

/**
 * React hook for using the language store.
 *
 * @param store The language store created by createLanguageStore.
 * @returns The current languages.
 */
export function useLanguages(
	store: ReturnType<typeof createLanguageStore>
): string[] {
	const [get, , subscribe] = store
	return useSyncExternalStore(subscribe, get, get)
}

/**
 * React hook for using i18nano with a language store.
 *
 * @template T The type of the resource content.
 * @param i18n The Internationalization instance.
 * @param store The language store.
 * @returns The loaded resource content, or undefined while loading.
 */
export function useI18nWithStore<T>(
	i18n: Internationalization<T>,
	store: ReturnType<typeof createLanguageStore>
): T | undefined {
	const languages = useLanguages(store)
	return useI18n(i18n, ...languages)
}
