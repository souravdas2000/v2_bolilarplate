import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpStatus,
  Logger,
} from "@nestjs/common";
import { Prisma } from "@prisma/client";
import { Response } from "express";

@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(PrismaExceptionFilter.name);

  catch(
    exception: Prisma.PrismaClientKnownRequestError,
    host: ArgumentsHost,
  ): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = "Database error";

    switch (exception.code) {
      case "P2002": // Unique constraint violation
        status = HttpStatus.CONFLICT;
        message = `Unique constraint failed on: ${(exception.meta?.target as string[])?.join(", ")}`;
        break;
      case "P2025": // Record not found
        status = HttpStatus.NOT_FOUND;
        message = "Record not found";
        break;
      case "P2003": // Foreign key constraint
        status = HttpStatus.BAD_REQUEST;
        message = "Foreign key constraint failed";
        break;
      default:
        this.logger.error(
          `Unhandled Prisma error [${exception.code}]`,
          exception.stack,
        );
    }

    response.status(status).json({
      statusCode: status,
      message,
      prismaCode: exception.code,
      timestamp: new Date().toISOString(),
    });
  }
}
