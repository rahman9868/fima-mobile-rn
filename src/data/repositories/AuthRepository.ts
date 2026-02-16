import { IAuthRepository } from '../../domain/repositories/IAuthRepository';
import { User } from '../../domain/entities/User';
import { AuthApi } from '../datasources/remote/AuthApi';
import { TokenStorage } from '../datasources/local/TokenStorage';

export class AuthRepository implements IAuthRepository {
  private authApi: AuthApi;
  private tokenStorage: TokenStorage;

  constructor() {
    this.authApi = AuthApi.getInstance();
    this.tokenStorage = new TokenStorage();
  }

  async login(username: string, password: string): Promise<User> {
    const authResponse = await this.authApi.login(username, password);

    return {
      username,
      accessToken: authResponse.access_token,
      refreshToken: authResponse.refresh_token,
    };
  }

  async saveTokens(accessToken: string, refreshToken: string): Promise<void> {
    await Promise.all([
      this.tokenStorage.saveAccessToken(accessToken),
      this.tokenStorage.saveRefreshToken(refreshToken),
    ]);
  }

  async getAccessToken(): Promise<string | null> {
    return await this.tokenStorage.getAccessToken();
  }

  async getRefreshToken(): Promise<string | null> {
    return await this.tokenStorage.getRefreshToken();
  }

  async clearTokens(): Promise<void> {
    await this.tokenStorage.clearTokens();
  }
}
