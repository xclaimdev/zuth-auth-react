import { useCallback } from 'react';
import { useAuth } from './context';
import { User, LoginRequest, RegisterRequest } from '@zuth/auth';

/**
 * Hook to get current user
 * 
 * @example
 * ```tsx
 * import { useUser } from '@zuth/auth-react';
 * 
 * function Profile() {
 *   const user = useUser();
 *   return <div>{user?.name}</div>;
 * }
 * ```
 */
export function useUser(): User | null {
  const { user } = useAuth();
  return user;
}

/**
 * Hook to check authentication status
 * 
 * @example
 * ```tsx
 * import { useIsAuthenticated } from '@zuth/auth-react';
 * 
 * function App() {
 *   const isAuthenticated = useIsAuthenticated();
 *   return isAuthenticated ? <Dashboard /> : <Login />;
 * }
 * ```
 */
export function useIsAuthenticated(): boolean {
  const { isAuthenticated } = useAuth();
  return isAuthenticated;
}

/**
 * Hook for login functionality
 * 
 * @example
 * ```tsx
 * import { useLogin } from '@zuth/auth-react';
 * 
 * function LoginForm() {
 *   const { login, isLoading, error } = useLogin();
 *   
 *   const handleSubmit = async (e) => {
 *     e.preventDefault();
 *     try {
 *       await login({ email: 'user@example.com', password: 'pass' });
 *     } catch (err) {
 *       console.error(err);
 *     }
 *   };
 * }
 * ```
 */
export function useLogin() {
  const { login, isLoading, error } = useAuth();

  const loginWithErrorHandling = useCallback(async (credentials: LoginRequest) => {
    try {
      await login(credentials);
    } catch (err) {
      throw err;
    }
  }, [login]);

  return {
    login: loginWithErrorHandling,
    isLoading,
    error,
  };
}

/**
 * Hook for registration functionality
 * 
 * @example
 * ```tsx
 * import { useRegister } from '@zuth/auth-react';
 * 
 * function SignupForm() {
 *   const { register, isLoading, error } = useRegister();
 *   
 *   const handleSubmit = async (e) => {
 *     e.preventDefault();
 *     try {
 *       await register({ email, password, name });
 *       // Redirect to login
 *     } catch (err) {
 *       console.error(err);
 *     }
 *   };
 * }
 * ```
 */
export function useRegister() {
  const { register, isLoading, error } = useAuth();

  const registerWithErrorHandling = useCallback(async (data: RegisterRequest) => {
    try {
      return await register(data);
    } catch (err) {
      throw err;
    }
  }, [register]);

  return {
    register: registerWithErrorHandling,
    isLoading,
    error,
  };
}

/**
 * Hook for logout functionality
 * 
 * @example
 * ```tsx
 * import { useLogout } from '@zuth/auth-react';
 * 
 * function LogoutButton() {
 *   const { logout, isLoading } = useLogout();
 *   
 *   return (
 *     <button onClick={logout} disabled={isLoading}>
 *       Logout
 *     </button>
 *   );
 * }
 * ```
 */
export function useLogout() {
  const { logout, isLoading } = useAuth();

  const logoutWithErrorHandling = useCallback(async () => {
    try {
      await logout();
    } catch (err) {
      console.error('Logout failed:', err);
      // Still clear local state even if API call fails
    }
  }, [logout]);

  return {
    logout: logoutWithErrorHandling,
    isLoading,
  };
}

/**
 * Hook to refresh user data
 * 
 * @example
 * ```tsx
 * import { useRefreshUser } from '@zuth/auth-react';
 * 
 * function RefreshButton() {
 *   const { refreshUser, isLoading } = useRefreshUser();
 *   
 *   return (
 *     <button onClick={refreshUser} disabled={isLoading}>
 *       Refresh Profile
 *     </button>
 *   );
 * }
 * ```
 */
export function useRefreshUser() {
  const { refreshUser, isLoading } = useAuth();

  return {
    refreshUser,
    isLoading,
  };
}

