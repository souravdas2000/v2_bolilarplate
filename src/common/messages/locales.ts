import * as en from "./en";

export type Locale = "en";

export const DEFAULT_LOCALE: Locale = "en";

export type MessageCatalog = {
  [Module in keyof typeof en]: Record<string, string>;
};

export const locales: Record<Locale, MessageCatalog> = {
  en: en as unknown as MessageCatalog,
};
