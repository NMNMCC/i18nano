//#region src/helpers/match.ts
/**
* Matches if the language string starts with the given prefix.
* @param a The prefix to check for.
*/
const begin = (a) => (b) => b.startsWith(a);
/**
* Matches if the language string ends with the given suffix.
* @param a The suffix to check for.
*/
const end = (a) => (b) => b.endsWith(a);
/**
* Matches if the language string is exactly equal to the given string.
* @param a The string to compare against.
*/
const exact = (a) => (b) => a === b;
/**
* Matches if the language string is one of the provided strings.
* @param a The list of allowed strings.
*/
const oneOf = (...a) => (b) => a.includes(b);
/**
* Matches if the language string matches the given regular expression.
* @param regexp The regular expression to test against.
*/
const regexp = (regexp$1) => regexp$1.test.bind(regexp$1);
/**
* Applies a weight to the result of another matcher.
* Useful for prioritizing certain matches over others.
*
* @param w The weight multiplier.
* @param match The matcher to wrap.
*/
const weight = (w, match) => (b) => Number(match(b)) * w;
/**
* Calculates the average score of multiple matchers.
*
* @param functions The matchers to average.
*/
const average = (...functions) => (b) => functions.reduce((prev, curr) => prev + Number(curr(b)), 0) / functions.length;

//#endregion
export { average, begin, end, exact, oneOf, regexp, weight };
//# sourceMappingURL=match.mjs.map