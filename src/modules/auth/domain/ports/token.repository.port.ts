import { RefreshToken } from "../entities/refresh-token.entity";

export interface ITokenRepository {
  save(token: RefreshToken): Promise<void>;
  findByToken(token: string): Promise<RefreshToken | null>;
  revokeByUserId(userId: string): Promise<void>;
}
