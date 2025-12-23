import type {Match} from "./helpers/match.js"
import type {Lazy} from "./util.js"

/**
 * Represents a localizable resource.
 * Contains a matching strategy and a lazy loader for the content.
 *
 * @template T The type of the resource content.
 */
export interface Resource<T> {
	/**
	 * The function to determine if this resource matches a requested language.
	 */
	match: Match
	/**
	 * The lazy loader that retrieves the resource content.
	 */
	load: Lazy<T>
}
