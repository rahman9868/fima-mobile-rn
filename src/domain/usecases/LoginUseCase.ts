import { IAuthRepository } from '../repositories/IAuthRepository';
import { User } from '../entities/User';

export class LoginUseCase {
  constructor(private authRepository: IAuthRepository) {}

  async execute(username: string, password: string): Promise<User> {
    // Validate input
    if (!username || !password) {
      throw new Error('Username and password are required');
    }

    if (username.trim().length === 0) {
      throw new Error('Username cannot be empty');
    }

    if (password.length < 1) {
      throw new Error('Password cannot be empty');
    }

    // Call repository to login
    const user = await this.authRepository.login(username, password);

    // Save tokens
    await this.authRepository.saveTokens(user.accessToken, user.refreshToken);

    return user;
  }
}
