import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  Type,
} from "@nestjs/common";
import { plainToInstance } from "class-transformer";
import { map, Observable } from "rxjs";
import { Request, Response } from "express";

export interface SuccessResponse<T> {
  success: true;
  statusCode: number;
  data: T | null;
  timestamp: string;
  correlationId: string;
}

@Injectable()
export class ResponseTransformInterceptor<T> implements NestInterceptor {
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<SuccessResponse<T>> {
    const request = context.switchToHttp().getRequest<Request>();
    const response = context.switchToHttp().getResponse<Response>();

    return next.handle().pipe(
      map(
        (data: T): SuccessResponse<T> => ({
          success: true,
          statusCode: response.statusCode,
          data: data ?? null,
          timestamp: new Date().toISOString(),
          correlationId:
            (request.headers["x-correlation-id"] as string) ?? "unknown",
        }),
      ),
    );
  }
}

/** Used by @Serialize() decorator */
@Injectable()
export class SerializeInterceptor implements NestInterceptor {
  constructor(private readonly dto: Type<unknown>) {}
  intercept(
    _context: ExecutionContext,
    next: CallHandler,
  ): Observable<unknown> {
    return next
      .handle()
      .pipe(
        map((data: unknown) =>
          plainToInstance(this.dto, data, { excludeExtraneousValues: true }),
        ),
      );
  }
}
