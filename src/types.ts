import { User, ZuthConfig, LoginRequest, RegisterRequest } from '@zuth/auth';
import { ReactNode } from 'react';

/**
 * Configuration for ZuthProvider
 */
export interface ZuthProviderConfig extends ZuthConfig {
  /** Storage key for persisting token (default: 'zuth_token') */
  tokenStorageKey?: string;
  /** Storage type: 'localStorage' | 'sessionStorage' | 'memory' (default: 'memory' for security) */
  storageType?: 'localStorage' | 'sessionStorage' | 'memory';
  /** Auto-refresh token before expiry (default: true) */
  autoRefresh?: boolean;
  /** Redirect path after login (default: '/') */
  redirectPath?: string;
  /** Redirect path after logout (default: '/login') */
  logoutRedirectPath?: string;
}

/**
 * Auth context value
 */
export interface AuthContextValue {
  /** Current user or null if not authenticated */
  user: User | null;
  /** Whether user is authenticated */
  isAuthenticated: boolean;
  /** Whether auth state is being loaded */
  isLoading: boolean;
  /** Error state */
  error: Error | null;
  /** Login function */
  login: (credentials: LoginRequest) => Promise<void>;
  /** Register function */
  register: (data: RegisterRequest) => Promise<User>;
  /** Logout function */
  logout: () => Promise<void>;
  /** Refresh current user data */
  refreshUser: () => Promise<void>;
  /** Clear error state */
  clearError: () => void;
}

/**
 * Props for ZuthProvider
 */
export interface ZuthProviderProps {
  /** Zuth configuration */
  config: ZuthProviderConfig;
  /** Child components */
  children: ReactNode;
}

/**
 * Props for ProtectedRoute
 */
export interface ProtectedRouteProps {
  /** Child components to render if authenticated */
  children: ReactNode;
  /** Redirect path if not authenticated (default: '/login') */
  redirectTo?: string;
  /** Require specific role */
  requiredRole?: string;
  /** Custom fallback component */
  fallback?: ReactNode;
}

/**
 * Props for LoginForm component
 */
export interface LoginFormProps {
  /** Callback when login succeeds */
  onSuccess?: () => void;
  /** Callback when login fails */
  onError?: (error: Error) => void;
  /** Custom submit button text */
  submitText?: string;
  /** Show register link */
  showRegisterLink?: boolean;
  /** Register link path */
  registerPath?: string;
}

/**
 * Props for SignupForm component
 */
export interface SignupFormProps {
  /** Callback when signup succeeds */
  onSuccess?: () => void;
  /** Callback when signup fails */
  onError?: (error: Error) => void;
  /** Custom submit button text */
  submitText?: string;
  /** Show login link */
  showLoginLink?: boolean;
  /** Login link path */
  loginPath?: string;
}

