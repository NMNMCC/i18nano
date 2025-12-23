/**
 * A function that returns a promise resolving to a value.
 * Used for lazy loading of resources.
 *
 * @template T The type of the value.
 */
export type Lazy<T> = () => PromiseLike<T>
