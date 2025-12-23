import type {Lazy} from "../util.js"

/**
 * Picks a property from the result of a lazy loader.
 *
 * @param key The key of the property to pick.
 * @param lazy The lazy loader to wrap.
 */
export const pick =
	<K extends keyof T, T>(key: K, lazy: Lazy<T>): Lazy<T[K]> =>
	() =>
		lazy().then(o => o[key])

/**
 * Maps the result of a lazy loader using a transformation function.
 *
 * @param lazy The lazy loader to wrap.
 * @param fn The function to transform the result.
 */
export const map =
	<T, U>(lazy: Lazy<T>, fn: (t: T) => U): Lazy<U> =>
	() =>
		lazy().then(fn)

/**
 * Caches the result of a lazy loader so it's only executed once.
 *
 * @param lazy The lazy loader to cache.
 */
export const cache = <T>(lazy: Lazy<T>): Lazy<T> => {
	let promise: PromiseLike<T> | undefined
	return () => (promise ||= lazy())
}
