import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from "@nestjs/common";
import { Observable } from "rxjs";
import { RequestContext } from "../context/request-context";

/**
 * Copies the authenticated user into the RequestContext. Interceptors run
 * after guards, so `req.user` is already set by JwtAuthGuard / LocalAuthGuard.
 * `sub` comes from a JWT payload, `id` from the local (login) strategy.
 */
@Injectable()
export class RequestContextInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    if (context.getType() === "http") {
      const user = context.switchToHttp().getRequest().user as
        | { sub?: string; id?: string; role?: string }
        | undefined;
      const id = user?.sub ?? user?.id;
      if (id) RequestContext.setActor({ id, role: user?.role });
    }
    return next.handle();
  }
}
