import { useState, useCallback } from 'react';
import { LoginUseCase } from '../../domain/usecases/LoginUseCase';
import { User } from '../../domain/entities/User';

export interface LoginState {
  isLoading: boolean;
  error: string | null;
  user: User | null;
}

export const useLoginViewModel = (loginUseCase: LoginUseCase) => {
  const [state, setState] = useState<LoginState>({
    isLoading: false,
    error: null,
    user: null,
  });

  const login = useCallback(async (username: string, password: string) => {
    setState({ isLoading: true, error: null, user: null });

    try {
      const user = await loginUseCase.execute(username, password);
      setState({ isLoading: false, error: null, user });
      return user;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred';
      setState({ isLoading: false, error: errorMessage, user: null });
      throw error;
    }
  }, [loginUseCase]);

  const clearError = useCallback(() => {
    setState(prev => ({ ...prev, error: null }));
  }, []);

  return {
    ...state,
    login,
    clearError,
  };
};
