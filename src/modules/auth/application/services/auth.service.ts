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

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly tokenService: TokenService,
  ) {}

  async validateUser(email: string, pass: string): Promise<any> {
    const user = await this.usersService.findByEmail(email);
    if (!user) throw new AppException(AppError.INVALID_CREDENTIALS);

    const isMatch = await compareHash(pass, user.passwordHash);
    if (!isMatch) throw new AppException(AppError.INVALID_CREDENTIALS);

    if (!user.isActive) throw new AppException(AppError.USER_DEACTIVATED);

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { passwordHash, ...result } = user;
    return result;
  }

  async register(dto: RegisterDto): Promise<AuthResponseDto> {
    const existing = await this.usersService.findByEmail(dto.email);
    if (existing) throw new AppException(AppError.USER_ALREADY_EXISTS);

    const user = await this.usersService.create(dto);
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
    return { accessToken };
  }

  async logout(userId: string): Promise<void> {
    await this.tokenService.revokeAllForUser(userId);
  }
}
