import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from "@nestjs/common";
import { Request, Response } from "express";
import { AppException } from "../exceptions/app.exception";
import { resolveErrorMessage } from "../messages/error-message.map";
import { I18nMessageService } from "../messages/i18n-message.service";

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);
  private readonly i18n = new I18nMessageService();

  catch(exception: HttpException, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    const status = exception.getStatus();
    const exceptionResponse = exception.getResponse();

    const locale = this.i18n.resolveLocale(request.headers["accept-language"]);

    // For AppException: re-resolve the message in the request locale
    const errorCode =
      exception instanceof AppException ? exception.errorCode : undefined;

    const message = errorCode
      ? resolveErrorMessage(errorCode, locale)
      : typeof exceptionResponse === "string"
        ? exceptionResponse
        : ((exceptionResponse as Record<string, unknown>).message ??
          exception.message);

    const correlationId =
      (request.headers["x-correlation-id"] as string) ?? "unknown";

    const body: Record<string, unknown> = {
      statusCode: status,
      message,
      path: request.url,
      method: request.method,
      timestamp: new Date().toISOString(),
      correlationId,
    };

    if (errorCode) {
      body.errorCode = errorCode;
    }

    if (status >= HttpStatus.INTERNAL_SERVER_ERROR) {
      this.logger.error(
        `[${correlationId}] ${request.method} ${request.url} → ${status}`,
        exception.stack,
      );
    } else {
      this.logger.warn(
        `[${correlationId}] ${request.method} ${request.url} → ${status} ${errorCode ?? ""}`,
      );
    }

    response.status(status).json(body);
  }
}
