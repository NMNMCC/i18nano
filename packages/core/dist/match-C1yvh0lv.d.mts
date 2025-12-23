//#region src/helpers/match.d.ts
/**
 * A function that determines if a language string matches a criteria.
 * Returns a number (score) or boolean (match/no match).
 */
type Match = (b: string) => number | boolean;
/**
 * Matches if the language string starts with the given prefix.
 * @param a The prefix to check for.
 */
declare const begin: (a: string) => Match;
/**
 * Matches if the language string ends with the given suffix.
 * @param a The suffix to check for.
 */
declare const end: (a: string) => Match;
/**
 * Matches if the language string is exactly equal to the given string.
 * @param a The string to compare against.
 */
declare const exact: (a: string) => Match;
/**
 * Matches if the language string is one of the provided strings.
 * @param a The list of allowed strings.
 */
declare const oneOf: (...a: string[]) => Match;
/**
 * Matches if the language string matches the given regular expression.
 * @param regexp The regular expression to test against.
 */
declare const regexp: (regexp: RegExp) => Match;
/**
 * Applies a weight to the result of another matcher.
 * Useful for prioritizing certain matches over others.
 *
 * @param w The weight multiplier.
 * @param match The matcher to wrap.
 */
declare const weight: (w: number, match: Match) => Match;
/**
 * Calculates the average score of multiple matchers.
 *
 * @param functions The matchers to average.
 */
declare const average: (...functions: Match[]) => Match;
//#endregion
export { exact as a, weight as c, end as i, average as n, oneOf as o, begin as r, regexp as s, Match as t };
//# sourceMappingURL=match-C1yvh0lv.d.mts.map