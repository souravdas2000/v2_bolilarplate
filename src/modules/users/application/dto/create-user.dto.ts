import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { z } from "zod";

export const CreateUserSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(50),
  name: z.string().min(2).max(50).optional(),
});

export class CreateUserDto {
  @ApiProperty({ example: "user@example.com" })
  email!: string;

  @ApiProperty({ example: "password123" })
  password!: string;

  @ApiPropertyOptional({ example: "John Doe" })
  name?: string;
}
