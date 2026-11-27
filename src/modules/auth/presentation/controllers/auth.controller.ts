import { Controller, Post, Body, UseGuards, Res } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse } from "@nestjs/swagger";
import { Response } from "express";
import { AuthService } from "../../application/services/auth.service";
import { LocalAuthGuard } from "../../infrastructure/guards/local-auth.guard";
import { JwtRefreshGuard } from "../../infrastructure/guards/jwt-refresh.guard";
import { CurrentUser } from "../../../../common/decorators/current-user.decorator";
import { SkipAuth } from "../../../../common/decorators/skip-auth.decorator";
import { RegisterDto } from "../../application/dto/register.dto";
import { AuthResponseDto } from "../../application/dto/auth-response.dto";
import { JwtPayload } from "../../../../types/jwt-payload.types";

@ApiTags("Authentication")
@Controller({ version: "1", path: "auth" })
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @SkipAuth()
  @Post("register")
  @ApiOperation({ summary: "Register a new user" })
  @ApiResponse({ status: 201, type: AuthResponseDto })
  async register(@Body() dto: RegisterDto): Promise<AuthResponseDto> {
    return this.authService.register(dto);
  }

  @SkipAuth()
  @UseGuards(LocalAuthGuard)
  @Post("login")
  @ApiOperation({ summary: "Login with email and password" })
  @ApiResponse({ status: 200, type: AuthResponseDto })
  async login(
    @CurrentUser() user: JwtPayload,
    @Res({ passthrough: true }) res: Response,
  ): Promise<AuthResponseDto> {
    const tokens = await this.authService.login(user);

    // Attach refresh token to httpOnly cookie
    res.cookie("refreshToken", tokens.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/v1/auth/refresh",
    });

    return tokens;
  }

  @SkipAuth()
  @UseGuards(JwtRefreshGuard)
  @Post("refresh")
  @ApiOperation({ summary: "Refresh access token" })
  async refresh(
    @CurrentUser() user: JwtPayload,
  ): Promise<Partial<AuthResponseDto>> {
    return this.authService.refresh(user);
  }

  @Post("logout")
  @ApiOperation({ summary: "Log out and revoke token" })
  async logout(
    @CurrentUser() user: JwtPayload,
    @Res({ passthrough: true }) res: Response,
  ): Promise<void> {
    await this.authService.logout(user.sub);
    res.clearCookie("refreshToken");
  }
}
