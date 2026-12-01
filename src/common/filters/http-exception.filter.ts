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
import { AppError } from "../constants/error-codes";

export interface ErrorResponse {
  success: false;
  statusCode: number;
  errorCode: string;
  message: string;
  errors?: string[];
  path: string;
  method: string;
  timestamp: string;
  correlationId: string;
}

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
    const correlationId =
      (request.headers["x-correlation-id"] as string) ?? "unknown";

    // AppException: use its errorCode and resolve locale-aware message
    const errorCode =
      exception instanceof AppException
        ? exception.errorCode
        : AppError.VALIDATION_ERROR;

    const rawMessage =
      exception instanceof AppException
        ? resolveErrorMessage(exception.errorCode, locale)
        : typeof exceptionResponse === "string"
          ? exceptionResponse
          : ((exceptionResponse as Record<string, unknown>).message ??
            exception.message);

    const message: string = Array.isArray(rawMessage)
      ? "Validation failed"
      : String(rawMessage);

    // ValidationPipe produces an array of field errors — surface them in errors[]
    const rawErrors =
      typeof exceptionResponse === "object" &&
      exceptionResponse !== null &&
      Array.isArray((exceptionResponse as Record<string, unknown>).message)
        ? ((exceptionResponse as Record<string, unknown>).message as string[])
        : undefined;

    const body: ErrorResponse = {
      success: false,
      statusCode: status,
      errorCode,
      message: rawErrors ? "Validation failed" : message,
      ...(rawErrors && { errors: rawErrors }),
      path: request.url,
      method: request.method,
      timestamp: new Date().toISOString(),
      correlationId,
    };

    const logFields = {
      method: request.method,
      url: request.url,
      statusCode: status,
      errorCode,
    };
    if (status >= HttpStatus.INTERNAL_SERVER_ERROR) {
      this.logger.error({ ...logFields, err: exception }, "HTTP server error");
    } else {
      this.logger.warn(logFields, "HTTP client error");
    }

    response.status(status).json(body);
  }
}
