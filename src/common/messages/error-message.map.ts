import { AppError } from "../constants/error-codes";
import { Locale, MessageCatalog, locales, DEFAULT_LOCALE } from "./locales";

/**
 * Maps every AppError code to its catalog location: [module, key].
 * When AppException is thrown without an explicit message string,
 * this map is used to pull the human-readable text from the catalog.
 */
const ERROR_MESSAGE_MAP: Record<
  AppError,
  { module: keyof MessageCatalog; key: string }
> = {
  // Auth
  [AppError.INVALID_CREDENTIALS]: {
    module: "authMessages",
    key: "INVALID_CREDENTIALS",
  },
  [AppError.TOKEN_EXPIRED]: { module: "authMessages", key: "TOKEN_EXPIRED" },
  [AppError.TOKEN_REVOKED]: { module: "authMessages", key: "TOKEN_REVOKED" },
  [AppError.UNAUTHORIZED]: { module: "authMessages", key: "UNAUTHORIZED" },

  // Users
  [AppError.USER_NOT_FOUND]: { module: "usersMessages", key: "USER_NOT_FOUND" },
  [AppError.USER_ALREADY_EXISTS]: {
    module: "usersMessages",
    key: "USER_ALREADY_EXISTS",
  },
  [AppError.USER_DEACTIVATED]: {
    module: "usersMessages",
    key: "USER_DEACTIVATED",
  },

  // Payments
  [AppError.PAYMENT_FAILED]: {
    module: "paymentsMessages",
    key: "PAYMENT_FAILED",
  },
  [AppError.PAYMENT_NOT_FOUND]: {
    module: "paymentsMessages",
    key: "PAYMENT_NOT_FOUND",
  },
  [AppError.DUPLICATE_PAYMENT]: {
    module: "paymentsMessages",
    key: "DUPLICATE_PAYMENT",
  },

  // Webhooks
  [AppError.WEBHOOK_NOT_FOUND]: {
    module: "webhooksMessages",
    key: "WEBHOOK_NOT_FOUND",
  },
  [AppError.WEBHOOK_DELIVERY_FAILED]: {
    module: "webhooksMessages",
    key: "WEBHOOK_DELIVERY_FAILED",
  },

  // Generic
  [AppError.INTERNAL_ERROR]: {
    module: "genericMessages",
    key: "INTERNAL_ERROR",
  },
  [AppError.VALIDATION_ERROR]: {
    module: "genericMessages",
    key: "VALIDATION_ERROR",
  },
  [AppError.FORBIDDEN]: { module: "genericMessages", key: "FORBIDDEN" },
};

/**
 * Returns the human-readable message for a given AppError in the requested locale.
 * Falls back to DEFAULT_LOCALE, then to the raw error code string.
 */
export function resolveErrorMessage(
  errorCode: AppError,
  locale: string = DEFAULT_LOCALE,
): string {
  const entry = ERROR_MESSAGE_MAP[errorCode];
  if (!entry) return errorCode;

  const resolvedLocale: Locale =
    locale in locales ? (locale as Locale) : DEFAULT_LOCALE;

  const section = locales[resolvedLocale][entry.module];
  return section?.[entry.key] ?? errorCode;
}
