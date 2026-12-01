import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpStatus,
  Logger,
} from "@nestjs/common";
import { Request, Response } from "express";
import { AppError } from "../constants/error-codes";
import { ErrorResponse } from "./http-exception.filter";

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const correlationId =
      (request.headers["x-correlation-id"] as string) ?? "unknown";

    this.logger.error(
      {
        err: exception,
        method: request.method,
        url: request.url,
        statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
      },
      "Unhandled exception",
    );

    const body: ErrorResponse = {
      success: false,
      statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
      errorCode: AppError.INTERNAL_ERROR,
      message: "Internal server error",
      path: request.url,
      method: request.method,
      timestamp: new Date().toISOString(),
      correlationId,
    };

    response.status(HttpStatus.INTERNAL_SERVER_ERROR).json(body);
  }
}
