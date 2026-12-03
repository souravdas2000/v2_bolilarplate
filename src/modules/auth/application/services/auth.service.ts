import { Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { UsersService } from "../../../users/application/services/users.service";
import { TokenService } from "./token.service";
import { RegisterDto } from "../dto/register.dto";
import { AuthResponseDto } from "../dto/auth-response.dto";
import { JwtPayload } from "../../../../types/jwt-payload.types";
import { compareHash } from "../../../../common/utils/crypto.util";
import { AppException } from "../../../../common/exceptions/app.exception";
import { AppError } from "../../../../common/constants/error-codes";
import { ActivityLogService } from "../../../../infrastructure/activity-log/activity-log.service";
import {
  ACTIVITY_ACTIONS,
  ACTIVITY_RESOURCES,
} from "../../../../infrastructure/activity-log/activity-log.constants";

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly tokenService: TokenService,
    private readonly activityLog: ActivityLogService,
  ) {}

  async validateUser(email: string, pass: string): Promise<any> {
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      // No email in the record (PII); the IP is captured from the request.
      this.recordLoginFailure(AppError.INVALID_CREDENTIALS);
      throw new AppException(AppError.INVALID_CREDENTIALS);
    }

    const isMatch = await compareHash(pass, user.passwordHash);
    if (!isMatch) {
      this.recordLoginFailure(AppError.INVALID_CREDENTIALS, user.id);
      throw new AppException(AppError.INVALID_CREDENTIALS);
    }

    if (!user.isActive) {
      this.recordLoginFailure(AppError.USER_DEACTIVATED, user.id);
      throw new AppException(AppError.USER_DEACTIVATED);
    }

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { passwordHash, ...result } = user;
    return result;
  }

  async register(dto: RegisterDto): Promise<AuthResponseDto> {
    const existing = await this.usersService.findByEmail(dto.email);
    if (existing) throw new AppException(AppError.USER_ALREADY_EXISTS);

    const user = await this.usersService.create(dto);
    this.activityLog.record({
      action: ACTIVITY_ACTIONS.AUTH_REGISTER,
      actor: { type: "user", id: user.id, role: user.role },
      resource: { type: ACTIVITY_RESOURCES.USER, id: user.id },
    });
    return this.login(user);
  }

  async login(user: any): Promise<any> {
    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };
    const accessToken = this.jwtService.sign(payload);
    const { refreshToken } = await this.tokenService.generateRefreshToken(
      user.id,
    );
    // Actor passed explicitly: on register the request has no user yet.
    this.activityLog.record({
      action: ACTIVITY_ACTIONS.AUTH_LOGIN,
      actor: { type: "user", id: user.id, role: user.role },
      resource: { type: ACTIVITY_RESOURCES.SESSION },
    });

    return {
      accessToken,
      refreshToken,
      expiresIn: 3600,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    };
  }

  async refresh(user: JwtPayload): Promise<any> {
    const payload: JwtPayload = {
      sub: user.sub,
      email: user.email,
      role: user.role,
    };
    const accessToken = this.jwtService.sign(payload);
    this.activityLog.record({
      action: ACTIVITY_ACTIONS.AUTH_TOKEN_REFRESHED,
      resource: { type: ACTIVITY_RESOURCES.SESSION },
    });
    return { accessToken };
  }

  async logout(userId: string): Promise<void> {
    await this.tokenService.revokeAllForUser(userId);
    this.activityLog.record({
      action: ACTIVITY_ACTIONS.AUTH_LOGOUT,
      resource: { type: ACTIVITY_RESOURCES.SESSION },
    });
  }

  private recordLoginFailure(reason: AppError, userId?: string): void {
    this.activityLog.record({
      action: ACTIVITY_ACTIONS.AUTH_LOGIN_FAILED,
      outcome: "failure",
      actor: userId ? { type: "user", id: userId } : { type: "anonymous" },
      resource: { type: ACTIVITY_RESOURCES.SESSION },
      reason,
    });
  }
}
