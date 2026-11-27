import { ApiProperty } from "@nestjs/swagger";

export class PaymentResponseDto {
  @ApiProperty()
  clientSecret!: string;

  @ApiProperty()
  paymentId!: string;
}
