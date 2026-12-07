import { defineStore } from "pinia";
import { computed } from "vue";

import {
  type AppLocale,
  DEFAULT_LOCALE,
  i18n,
  SUPPORTED_LOCALES,
} from "@/infrastructure/presentation/i18n";

/**
 * Global language state: the interface language, picked from the browser's languages, then English.
 */
export const useLocaleStore = defineStore("locale", () => {
  /**
   * The interface language currently in use, held by the i18n instance.
   */
  const locale = computed(() => {
    return i18n.global.locale.value;
  });

  /**
   * Maps a browser language tag ("en-US", "pt", "es-AR") to a supported language by its base language.
   *
   * @param tag - A language tag from the browser's preferences.
   * @returns The matching supported language, or `null` when there is none.
   */
  const fromBrowserTag = (tag: string) => {
    const base = tag.toLowerCase().split("-")[0];
    const match = SUPPORTED_LOCALES.find((supported) => {
      return supported.toLowerCase().split("-")[0] === base;
    });

    return match ?? null;
  };

  /**
   * Shows the interface in a language and declares it on `<html lang>` for screen readers and the browser.
   * @param next - The language to apply.
   */
  const applyLocale = (next: AppLocale) => {
    i18n.global.locale.value = next;
    document.documentElement.lang = next;
  };

  /**
   * Picks the language to start with: the first of the browser's preferred languages that is
   * supported, else English.
   *
   * @returns The language to start the app in.
   */
  const initialLocale = () => {
    for (const tag of navigator.languages) {
      const match = fromBrowserTag(tag);
      if (match) {
        return match;
      }
    }

    return DEFAULT_LOCALE;
  };

  /**
   * Applies the starting language: the browser's, else English. Called once at startup, before the
   * app mounts, so the first render is already in the user's language.
   */
  const initLocale = () => {
    applyLocale(initialLocale());
  };

  return { locale, initLocale };
});
