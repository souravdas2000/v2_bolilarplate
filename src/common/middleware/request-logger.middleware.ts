import { Injectable, Logger, NestMiddleware } from "@nestjs/common";
import { NextFunction, Request, Response } from "express";

@Injectable()
export class RequestLoggerMiddleware implements NestMiddleware {
  private readonly logger = new Logger("HTTP");

  use(req: Request, res: Response, next: NextFunction): void {
    const { method, originalUrl, ip } = req;
    const correlationId = req.headers["x-correlation-id"] ?? "n/a";
    const start = Date.now();

    res.on("finish", () => {
      const duration = Date.now() - start;
      const { statusCode } = res;
      this.logger.log(
        `[${correlationId as string}] ${method} ${originalUrl} ${statusCode} ${duration}ms — ${ip}`,
      );
    });

    next();
  }
}
