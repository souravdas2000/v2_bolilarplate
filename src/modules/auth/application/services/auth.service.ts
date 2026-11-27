import { Injectable, ConflictException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { UsersService } from "../../../users/application/services/users.service";
import { TokenService } from "./token.service";
import { RegisterDto } from "../dto/register.dto";
import { AuthResponseDto } from "../dto/auth-response.dto";
import { JwtPayload } from "../../../../types/jwt-payload.types";
import { compareHash } from "../../../../common/utils/crypto.util";

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly tokenService: TokenService,
  ) {}

  async validateUser(email: string, pass: string): Promise<any> {
    const user = await this.usersService.findByEmail(email);
    if (user && (await compareHash(pass, user.passwordHash))) {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { passwordHash, ...result } = user;
      return result;
    }
    return null;
  }

  async register(dto: RegisterDto): Promise<AuthResponseDto> {
    const existing = await this.usersService.findByEmail(dto.email);
    if (existing) throw new ConflictException("User already exists");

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
      expiresIn: 3600, // example
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    };
  }

  async refresh(user: JwtPayload): Promise<any> {
    // Implement refresh logic with TokenService check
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
