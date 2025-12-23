/**
 * A function that determines if a language string matches a criteria.
 * Returns a number (score) or boolean (match/no match).
 */
export type Match = (b: string) => number | boolean

/**
 * Matches if the language string starts with the given prefix.
 * @param a The prefix to check for.
 */
export const begin =
	(a: string): Match =>
	(b: string) =>
		b.startsWith(a)

/**
 * Matches if the language string ends with the given suffix.
 * @param a The suffix to check for.
 */
export const end =
	(a: string): Match =>
	(b: string) =>
		b.endsWith(a)

/**
 * Matches if the language string is exactly equal to the given string.
 * @param a The string to compare against.
 */
export const exact =
	(a: string): Match =>
	(b: string) =>
		a === b

/**
 * Matches if the language string is one of the provided strings.
 * @param a The list of allowed strings.
 */
export const oneOf =
	(...a: string[]): Match =>
	(b: string) =>
		a.includes(b)

/**
 * Matches if the language string matches the given regular expression.
 * @param regexp The regular expression to test against.
 */
export const regexp = (regexp: RegExp): Match => regexp.test.bind(regexp)

/**
 * Applies a weight to the result of another matcher.
 * Useful for prioritizing certain matches over others.
 *
 * @param w The weight multiplier.
 * @param match The matcher to wrap.
 */
export const weight =
	(w: number, match: Match): Match =>
	(b: string) =>
		Number(match(b)) * w

/**
 * Calculates the average score of multiple matchers.
 *
 * @param functions The matchers to average.
 */
export const average =
	(...functions: Match[]): Match =>
	(b: string) =>
		functions.reduce((prev, curr) => prev + Number(curr(b)), 0) /
		functions.length
