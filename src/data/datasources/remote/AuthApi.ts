import axios, { AxiosError } from 'axios';
import { API_BASE_URL, AUTH_HEADER } from '../../../utils/constants';
import { AuthResponse } from '../../models/AuthResponse';

export class AuthApi {
  private static instance: AuthApi;
  private baseURL = API_BASE_URL;

  private constructor() {}

  static getInstance(): AuthApi {
    if (!AuthApi.instance) {
      AuthApi.instance = new AuthApi();
    }
    return AuthApi.instance;
  }

  async login(username: string, password: string): Promise<AuthResponse> {
    try {
      const response = await axios.post<AuthResponse>(
        `${this.baseURL}oauth/token`,
        new URLSearchParams({
          username,
          password,
          grant_type: 'password',
        }),
        {
          headers: {
            'Authorization': AUTH_HEADER,
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        }
      );

      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError;
        if (axiosError.response) {
          // Server responded with error status
          const status = axiosError.response.status;
          if (status === 401) {
            throw new Error('Invalid username or password');
          } else if (status === 400) {
            throw new Error('Bad request. Please check your input.');
          } else if (status >= 500) {
            throw new Error('Server error. Please try again later.');
          }
          throw new Error('Login failed. Please try again.');
        } else if (axiosError.request) {
          // Request made but no response
          throw new Error('Network error. Please check your internet connection.');
        }
      }
      throw new Error('An unexpected error occurred during login.');
    }
  }
}
