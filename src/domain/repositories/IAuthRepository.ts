import { User } from '../entities/User';

export interface IAuthRepository {
  login(username: string, password: string): Promise<User>;
  saveTokens(accessToken: string, refreshToken: string): Promise<void>;
  getAccessToken(): Promise<string | null>;
  getRefreshToken(): Promise<string | null>;
  clearTokens(): Promise<void>;
}
