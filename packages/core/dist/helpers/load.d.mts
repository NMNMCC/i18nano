import { t as Lazy } from "../util-C7jl02KG.mjs";

//#region src/helpers/load.d.ts

/**
 * Picks a property from the result of a lazy loader.
 *
 * @param key The key of the property to pick.
 * @param lazy The lazy loader to wrap.
 */
declare const pick: <K extends keyof T, T>(key: K, lazy: Lazy<T>) => Lazy<T[K]>;
/**
 * Maps the result of a lazy loader using a transformation function.
 *
 * @param lazy The lazy loader to wrap.
 * @param fn The function to transform the result.
 */
declare const map: <T, U>(lazy: Lazy<T>, fn: (t: T) => U) => Lazy<U>;
/**
 * Caches the result of a lazy loader so it's only executed once.
 *
 * @param lazy The lazy loader to cache.
 */
declare const cache: <T>(lazy: Lazy<T>) => Lazy<T>;
//#endregion
export { cache, map, pick };
//# sourceMappingURL=load.d.mts.map