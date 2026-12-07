import { createI18n } from "vue-i18n";

import {
  en,
  type MessageSchema,
} from "@/infrastructure/presentation/i18n/locales/en";
import { es } from "@/infrastructure/presentation/i18n/locales/es";
import { ptBR } from "@/infrastructure/presentation/i18n/locales/pt-BR";

/**
 * Languages the interface is available in.
 */
export const SUPPORTED_LOCALES = ["en", "pt-BR", "es"] as const;

/**
 * A language the interface is available in.
 */
export type AppLocale = (typeof SUPPORTED_LOCALES)[number];

/**
 * Language used when none of the browser's languages is supported, and the fallback for missing text.
 */
export const DEFAULT_LOCALE = "en";

/**
 * The app's translation instance, in Composition API mode, typed against the English message schema.
 * Starts in the default language; `initLocale` in the locale store applies the user's language at startup.
 */
export const i18n = createI18n<[MessageSchema], AppLocale, false>({
  legacy: false,
  locale: DEFAULT_LOCALE,
  fallbackLocale: DEFAULT_LOCALE,
  messages: { en, "pt-BR": ptBR, es },
});
