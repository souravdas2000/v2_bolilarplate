import {
  Controller,
  Get,
  Patch,
  Delete,
  Body,
  Param,
  UseGuards,
} from "@nestjs/common";
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from "@nestjs/swagger";
import { UsersService } from "../../application/services/users.service";
import { CurrentUser } from "../../../../common/decorators/current-user.decorator";
import { RolesGuard } from "../../../../common/guards/roles.guard";
import { Roles } from "../../../../common/decorators/roles.decorator";
import { Role } from "../../../../policies/roles.enum";
import { UpdateUserDto } from "../../application/dto/update-user.dto";
import { UserResponseDto } from "../../application/dto/user-response.dto";
import { JwtPayload } from "../../../../types/jwt-payload.types";

@ApiTags("Users")
@ApiBearerAuth()
@Controller({ version: "1", path: "users" })
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get("me")
  @ApiOperation({ summary: "Get current user profile" })
  @ApiResponse({ status: 200, type: UserResponseDto })
  async getProfile(@CurrentUser() user: JwtPayload): Promise<UserResponseDto> {
    const entity = await this.usersService.findById(user.sub);
    return entity as unknown as UserResponseDto;
  }

  @Patch("me")
  @ApiOperation({ summary: "Update your own profile" })
  async updateProfile(
    @CurrentUser() user: JwtPayload,
    @Body() dto: UpdateUserDto,
  ): Promise<UserResponseDto> {
    const entity = await this.usersService.update(user.sub, dto);
    return entity as unknown as UserResponseDto;
  }

  @Delete(":id")
  @Roles(Role.ADMIN)
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: "Delete a user (Admin only)" })
  async remove(@Param("id") id: string): Promise<void> {
    return this.usersService.delete(id);
  }
}
