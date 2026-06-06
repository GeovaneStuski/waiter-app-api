import { AuthTokenPayload } from './auth-token-payload.interface';

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export const TOKEN_SERVICE = Symbol('TOKEN_SERVICE');

export interface TokenService {
  generateTokens(payload: AuthTokenPayload): Promise<AuthTokens>;
  verifyAccessToken(token: string): Promise<AuthTokenPayload>;
  verifyRefreshToken(token: string): Promise<AuthTokenPayload>;
}
