//#region src/util.d.ts
/**
 * A function that returns a promise resolving to a value.
 * Used for lazy loading of resources.
 *
 * @template T The type of the value.
 */
type Lazy<T> = () => PromiseLike<T>;
//#endregion
export { Lazy as t };
//# sourceMappingURL=util-C7jl02KG.d.mts.map