//#region src/helpers/load.ts
/**
* Picks a property from the result of a lazy loader.
*
* @param key The key of the property to pick.
* @param lazy The lazy loader to wrap.
*/
const pick = (key, lazy) => () => lazy().then((o) => o[key]);
/**
* Maps the result of a lazy loader using a transformation function.
*
* @param lazy The lazy loader to wrap.
* @param fn The function to transform the result.
*/
const map = (lazy, fn) => () => lazy().then(fn);
/**
* Caches the result of a lazy loader so it's only executed once.
*
* @param lazy The lazy loader to cache.
*/
const cache = (lazy) => {
	let promise;
	return () => promise ||= lazy();
};

//#endregion
export { cache, map, pick };
//# sourceMappingURL=load.mjs.map