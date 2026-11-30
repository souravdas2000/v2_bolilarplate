import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { ROLES_KEY } from "../decorators/roles.decorator";
import { Role } from "../../policies/roles.enum";
import { JwtPayload } from "../../types/jwt-payload.types";
import { AppException } from "../exceptions/app.exception";
import { AppError } from "../constants/error-codes";

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requiredRoles || requiredRoles.length === 0) return true;

    const request = context.switchToHttp().getRequest<{ user: JwtPayload }>();
    const { user } = request;

    if (!user || !requiredRoles.includes(user.role as Role)) {
      throw new AppException(AppError.FORBIDDEN, "Insufficient permissions");
    }

    return true;
  }
}
