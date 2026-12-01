/** Header used to propagate the request correlation ID across services. */
export const CORRELATION_ID_HEADER = "x-correlation-id";

/** Responses at or above this status are access-logged at `warn`. */
export const HTTP_ERROR_MIN = 400;

/** Routes excluded from automatic request logging (probes are noisy). */
export const LOG_IGNORED_PATH_PREFIXES = ["/v1/health/live"];

/**
 * Paths that are masked in every log line. Keep this list in sync with any
 * new sensitive payload field (tokens, passwords, card data, PHI).
 */
export const LOG_REDACT_PATHS = [
  "req.headers.authorization",
  "req.headers.cookie",
  'req.headers["x-api-key"]',
  'res.headers["set-cookie"]',
  "*.password",
  "*.newPassword",
  "*.currentPassword",
  "*.token",
  "*.accessToken",
  "*.refreshToken",
  "*.secret",
  "*.cardNumber",
  "*.cvv",
];
