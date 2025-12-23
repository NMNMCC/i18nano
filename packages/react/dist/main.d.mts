import { Internationalization } from "@i18nano/core";

//#region src/main.d.ts

/**
 * React hook for using i18nano internationalization.
 *
 * @template T The type of the resource content.
 * @param i18n The Internationalization instance.
 * @param languages The preferred languages, in order of preference.
 * @returns The loaded resource content, or undefined while loading.
 */
declare function useI18n<T>(i18n: Internationalization<T>, ...languages: string[]): T | undefined;
/**
 * Creates a language store that can be used across components.
 *
 * @param initial The initial languages.
 * @returns A tuple of [getLanguages, setLanguages, subscribe].
 */
declare function createLanguageStore(...initial: string[]): [() => string[], (languages: string[]) => void, (cb: () => void) => () => void];
/**
 * React hook for using the language store.
 *
 * @param store The language store created by createLanguageStore.
 * @returns The current languages.
 */
declare function useLanguages(store: ReturnType<typeof createLanguageStore>): string[];
/**
 * React hook for using i18nano with a language store.
 *
 * @template T The type of the resource content.
 * @param i18n The Internationalization instance.
 * @param store The language store.
 * @returns The loaded resource content, or undefined while loading.
 */
declare function useI18nWithStore<T>(i18n: Internationalization<T>, store: ReturnType<typeof createLanguageStore>): T | undefined;
//#endregion
export { createLanguageStore, useI18n, useI18nWithStore, useLanguages };
//# sourceMappingURL=main.d.mts.map