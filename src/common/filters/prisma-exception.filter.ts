import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpStatus,
  Logger,
} from "@nestjs/common";
import { Prisma } from "@prisma/client";
import { Request, Response } from "express";
import { AppError } from "../constants/error-codes";
import { ErrorResponse } from "./http-exception.filter";

@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(PrismaExceptionFilter.name);

  catch(
    exception: Prisma.PrismaClientKnownRequestError,
    host: ArgumentsHost,
  ): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const correlationId =
      (request.headers["x-correlation-id"] as string) ?? "unknown";

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = "Database error";
    let errorCode: AppError = AppError.INTERNAL_ERROR;

    switch (exception.code) {
      case "P2002": // Unique constraint violation
        status = HttpStatus.CONFLICT;
        errorCode = AppError.USER_ALREADY_EXISTS;
        message = `Unique constraint failed on: ${(exception.meta?.target as string[])?.join(", ")}`;
        break;
      case "P2025": // Record not found
        status = HttpStatus.NOT_FOUND;
        errorCode = AppError.USER_NOT_FOUND;
        message = "Record not found";
        break;
      case "P2003": // Foreign key constraint
        status = HttpStatus.BAD_REQUEST;
        errorCode = AppError.VALIDATION_ERROR;
        message = "Foreign key constraint failed";
        break;
      default:
        this.logger.error(
          {
            err: exception,
            prismaCode: exception.code,
            method: request.method,
            url: request.url,
          },
          "Unhandled Prisma error",
        );
    }

    const body: ErrorResponse = {
      success: false,
      statusCode: status,
      errorCode,
      message,
      path: request.url,
      method: request.method,
      timestamp: new Date().toISOString(),
      correlationId,
    };

    response.status(status).json(body);
  }
}
