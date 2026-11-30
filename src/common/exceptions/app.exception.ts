import { HttpException, HttpStatus } from "@nestjs/common";
import { AppError } from "../constants/error-codes";
import { resolveErrorMessage } from "../messages/error-message.map";

/**
 * Maps each AppError code to an HTTP status.
 * Add new codes here as the enum grows.
 */
const ERROR_STATUS_MAP: Record<AppError, HttpStatus> = {
  // Auth
  [AppError.INVALID_CREDENTIALS]: HttpStatus.UNAUTHORIZED,
  [AppError.TOKEN_EXPIRED]: HttpStatus.UNAUTHORIZED,
  [AppError.TOKEN_REVOKED]: HttpStatus.UNAUTHORIZED,
  [AppError.UNAUTHORIZED]: HttpStatus.UNAUTHORIZED,

  // Users
  [AppError.USER_NOT_FOUND]: HttpStatus.NOT_FOUND,
  [AppError.USER_ALREADY_EXISTS]: HttpStatus.CONFLICT,
  [AppError.USER_DEACTIVATED]: HttpStatus.FORBIDDEN,

  // Payments
  [AppError.PAYMENT_FAILED]: HttpStatus.BAD_GATEWAY,
  [AppError.PAYMENT_NOT_FOUND]: HttpStatus.NOT_FOUND,
  [AppError.DUPLICATE_PAYMENT]: HttpStatus.CONFLICT,

  // Webhooks
  [AppError.WEBHOOK_NOT_FOUND]: HttpStatus.NOT_FOUND,
  [AppError.WEBHOOK_DELIVERY_FAILED]: HttpStatus.BAD_GATEWAY,

  // Generic
  [AppError.INTERNAL_ERROR]: HttpStatus.INTERNAL_SERVER_ERROR,
  [AppError.VALIDATION_ERROR]: HttpStatus.UNPROCESSABLE_ENTITY,
  [AppError.FORBIDDEN]: HttpStatus.FORBIDDEN,
};

export class AppException extends HttpException {
  public readonly errorCode: AppError;

  /**
   * @param errorCode  - One of the AppError enum values
   * @param locale     - BCP-47 locale code from the request (e.g. "ar", "fr").
   *                     Defaults to "en". The human-readable message is resolved
   *                     automatically from the messages catalog.
   * @param message    - Override the catalog message with a literal string.
   */
  constructor(errorCode: AppError, locale?: string, message?: string) {
    const status = ERROR_STATUS_MAP[errorCode];
    const resolvedMessage =
      message ?? resolveErrorMessage(errorCode, locale ?? "en");

    super(
      {
        errorCode,
        message: resolvedMessage,
        statusCode: status,
      },
      status,
    );
    this.errorCode = errorCode;
  }
}
