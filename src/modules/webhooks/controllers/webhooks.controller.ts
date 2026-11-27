import { Controller, Post, Body } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiBearerAuth } from "@nestjs/swagger";
import { WebhooksService } from "../services/webhooks.service";
import { CurrentUser } from "../../../common/decorators/current-user.decorator";
import { JwtPayload } from "../../../types/jwt-payload.types";

@ApiTags("Outbound Webhooks")
@ApiBearerAuth()
@Controller({ version: "1", path: "webhooks" })
export class WebhooksController {
  constructor(private readonly webhooksService: WebhooksService) {}

  @Post("register")
  @ApiOperation({ summary: "Register a new webhook endpoint" })
  async register(@CurrentUser() user: JwtPayload, @Body() dto: any) {
    return this.webhooksService.register(user.sub, dto);
  }

  // Additional CRUD operations for endpoints
}
