import { RegisterDto } from "../../application/dto/register.dto";
import { AuthResponseDto } from "../../application/dto/auth-response.dto";
import { JwtPayload } from "../../../../types/jwt-payload.types";

export interface IAuthService {
  register(dto: RegisterDto): Promise<AuthResponseDto>;
  login(user: JwtPayload): Promise<AuthResponseDto>;
  refresh(user: JwtPayload): Promise<Partial<AuthResponseDto>>;
  logout(userId: string): Promise<void>;
}
