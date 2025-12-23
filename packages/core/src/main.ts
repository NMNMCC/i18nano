import type {Resource} from "./resource.js"

/**
 * The main interface for handling internationalization.
 *
 * @template T The type of the resource content.
 */
export interface Internationalization<T> {
	/**
	 * Retrieves the resource content for the specified languages.
	 *
	 * @param languages A list of preferred languages, in order of preference.
	 * @returns A promise that resolves to the best matching resource content.
	 */
	get: (...languages: string[]) => Promise<T>
}

/**
 * Implementation of the Internationalization interface.
 * Manages a list of resources and selects the best match based on language preferences.
 *
 * @template T The type of the resource content.
 */
export class Internationalization<T> implements Internationalization<T> {
	private reversed

	/**
	 * Creates a new Internationalization instance.
	 *
	 * @param resources A list of resources. The first resource is used as a fallback.
	 *                  Later resources have higher priority if they match equally well.
	 */
	constructor(
		...resources: [Fallback: Resource<T>, ...Others: Resource<NoInfer<T>>[]]
	) {
		this.reversed = resources.toReversed()
	}

	/**
	 * Retrieves the resource content for the specified languages.
	 * It iterates through the provided languages and resources to find the best match.
	 *
	 * @param languages A list of preferred languages, in order of preference.
	 * @returns A promise that resolves to the best matching resource content.
	 */
	public get = async (...languages: string[]): Promise<T> => {
		let max = 0
		let res = this.reversed.at(-1)!
		for (const language of languages) {
			for (const resource of this.reversed) {
				const score = Number(resource.match(language))
				if (score > max) {
					max = score
					res = resource
				}
			}
		}
		return res.load()
	}
}
