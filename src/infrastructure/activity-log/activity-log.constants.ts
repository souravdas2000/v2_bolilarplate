export const ACTIVITY_LOGGER = Symbol("ACTIVITY_LOGGER");
export const ACTIVITY_ACTIONS = {
  AUTH_REGISTER: "auth.register",
  AUTH_LOGIN: "auth.login",
  AUTH_LOGIN_FAILED: "auth.login-failed",
  AUTH_LOGOUT: "auth.logout",
  AUTH_TOKEN_REFRESHED: "auth.token-refreshed",
  USER_CREATED: "user.created",
  USER_UPDATED: "user.updated",
  USER_DELETED: "user.deleted",
  PAYMENT_INTENT_CREATED: "payment.intent-created",
  PAYMENT_CONFIRMED: "payment.confirmed",
} as const;

export type ActivityAction =
  (typeof ACTIVITY_ACTIONS)[keyof typeof ACTIVITY_ACTIONS];

/** Module types used in `resource.type`. */
export const ACTIVITY_RESOURCES = {
  USER: "user",
  SESSION: "session",
  PAYMENT: "payment",
} as const;

export type ActivityResourceType =
  (typeof ACTIVITY_RESOURCES)[keyof typeof ACTIVITY_RESOURCES];
