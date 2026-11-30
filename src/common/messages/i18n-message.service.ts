import { Injectable } from "@nestjs/common";
import { DEFAULT_LOCALE, Locale, MessageCatalog, locales } from "./locales";

/**
 * Resolves a human-readable message from the message catalog.
 *
 * Usage:
 *   const msg = i18n.t("authMessages", "INVALID_CREDENTIALS", "ar");
 *   // → "البريد الإلكتروني أو كلمة المرور غير صحيحة."
 */
@Injectable()
export class I18nMessageService {
  /**
   * Look up a message by module and key.
   *
   * @param module   - Top-level key of the catalog, e.g. "authMessages"
   * @param key      - Message key inside that module, e.g. "INVALID_CREDENTIALS"
   * @param locale   - BCP-47 locale code; falls back to DEFAULT_LOCALE when not supplied or unknown
   */
  t(module: keyof MessageCatalog, key: string, locale?: string): string {
    const resolvedLocale: Locale =
      locale && locale in locales ? (locale as Locale) : DEFAULT_LOCALE;

    const section = locales[resolvedLocale][module];
    return section?.[key] ?? key;
  }

  /**
   * Resolve the locale from an HTTP Accept-Language header value.
   * Returns the first supported locale found, or DEFAULT_LOCALE.
   *
   * Example header: "ar-SA,ar;q=0.9,en;q=0.8"
   */
  resolveLocale(acceptLanguageHeader?: string): Locale {
    if (!acceptLanguageHeader) return DEFAULT_LOCALE;

    const tags = acceptLanguageHeader
      .split(",")
      .map((part) => part.split(";")[0].trim().toLowerCase().slice(0, 2));

    for (const tag of tags) {
      if (tag in locales) return tag as Locale;
    }

    return DEFAULT_LOCALE;
  }
}
