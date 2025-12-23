import { t as Lazy } from "./util-C7jl02KG.mjs";
import { t as Match } from "./match-C1yvh0lv.mjs";

//#region src/resource.d.ts

/**
 * Represents a localizable resource.
 * Contains a matching strategy and a lazy loader for the content.
 *
 * @template T The type of the resource content.
 */
interface Resource<T> {
  /**
   * The function to determine if this resource matches a requested language.
   */
  match: Match;
  /**
   * The lazy loader that retrieves the resource content.
   */
  load: Lazy<T>;
}
//#endregion
//#region src/main.d.ts
/**
 * The main interface for handling internationalization.
 *
 * @template T The type of the resource content.
 */
interface Internationalization<T> {
  /**
   * Retrieves the resource content for the specified languages.
   *
   * @param languages A list of preferred languages, in order of preference.
   * @returns A promise that resolves to the best matching resource content.
   */
  get: (...languages: string[]) => Promise<T>;
}
/**
 * Implementation of the Internationalization interface.
 * Manages a list of resources and selects the best match based on language preferences.
 *
 * @template T The type of the resource content.
 */
declare class Internationalization<T> implements Internationalization<T> {
  private reversed;
  /**
   * Creates a new Internationalization instance.
   *
   * @param resources A list of resources. The first resource is used as a fallback.
   *                  Later resources have higher priority if they match equally well.
   */
  constructor(...resources: [Fallback: Resource<T>, ...Others: Resource<NoInfer<T>>[]]);
  /**
   * Retrieves the resource content for the specified languages.
   * It iterates through the provided languages and resources to find the best match.
   *
   * @param languages A list of preferred languages, in order of preference.
   * @returns A promise that resolves to the best matching resource content.
   */
  get: (...languages: string[]) => Promise<T>;
}
//#endregion
export { Internationalization, Lazy, Resource };
//# sourceMappingURL=index.d.mts.map