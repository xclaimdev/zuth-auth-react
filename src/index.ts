/**
 * @zuth/auth-react
 * React hooks and components for Zuth Authentication
 * 
 * @packageDocumentation
 */

// Context and Provider
export { ZuthProvider, useAuth } from './context';

// Hooks
export {
  useUser,
  useIsAuthenticated,
  useLogin,
  useRegister,
  useLogout,
  useRefreshUser,
} from './hooks';

// Components
export { ProtectedRoute } from './components/ProtectedRoute';
export { LoginForm } from './components/LoginForm';
export { SignupForm } from './components/SignupForm';

// Types
export type {
  ZuthProviderConfig,
  AuthContextValue,
  ZuthProviderProps,
  ProtectedRouteProps,
  LoginFormProps,
  SignupFormProps,
} from './types';

// Re-export core SDK types for convenience
// Note: These types are re-exported from @zuth/auth
// If @zuth/auth is not installed, import types directly from the package
export type {
  User,
  LoginRequest,
  RegisterRequest,
  ZuthConfig,
  ZuthSDKError,
} from '@zuth/auth';

