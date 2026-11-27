import { Controller, Post, Body, Get } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiBearerAuth } from "@nestjs/swagger";
import { PaymentsService } from "../../application/services/payments.service";
import { CurrentUser } from "../../../../common/decorators/current-user.decorator";
import { JwtPayload } from "../../../../types/jwt-payload.types";
import { CreatePaymentIntentDto } from "../../application/dto/create-payment-intent.dto";

@ApiTags("Payments")
@ApiBearerAuth()
@Controller({ version: "1", path: "payments" })
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post("intent")
  @ApiOperation({ summary: "Create a Stripe payment intent" })
  async createIntent(
    @CurrentUser() user: JwtPayload,
    @Body() dto: CreatePaymentIntentDto,
  ) {
    return this.paymentsService.createIntent(user.sub, dto);
  }

  @Get("history")
  @ApiOperation({ summary: "Get user payment history" })
  async getHistory(@CurrentUser() user: JwtPayload) {
    return this.paymentsService.listByUser(user.sub);
  }
}
