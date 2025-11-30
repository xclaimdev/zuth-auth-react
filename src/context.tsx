import { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { Zuth, User, LoginRequest, RegisterRequest, ZuthSDKError } from '@zuth/auth';
import { AuthContextValue, ZuthProviderProps } from './types';

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

/**
 * Storage interface for token persistence
 */
interface TokenStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

/**
 * Memory storage implementation
 */
class MemoryStorage implements TokenStorage {
  private storage: Map<string, string> = new Map();

  getItem(key: string): string | null {
    return this.storage.get(key) || null;
  }

  setItem(key: string, value: string): void {
    this.storage.set(key, value);
  }

  removeItem(key: string): void {
    this.storage.delete(key);
  }
}

/**
 * Get storage implementation based on type
 */
function getStorage(type: 'localStorage' | 'sessionStorage' | 'memory'): TokenStorage {
  if (type === 'memory') {
    return new MemoryStorage();
  }

  if (typeof window === 'undefined') {
    return new MemoryStorage();
  }

  try {
    const storage = type === 'localStorage' ? window.localStorage : window.sessionStorage;
    // Test if storage is available
    const testKey = '__zuth_storage_test__';
    storage.setItem(testKey, 'test');
    storage.removeItem(testKey);
    return storage as TokenStorage;
  } catch {
    // Storage not available, fallback to memory
    return new MemoryStorage();
  }
}

/**
 * ZuthProvider - React Context Provider for Zuth authentication
 * 
 * @example
 * ```tsx
 * import { ZuthProvider } from '@zuth/auth-react';
 * 
 * function App() {
 *   return (
 *     <ZuthProvider config={{ baseUrl: 'https://api.zuth.example.com' }}>
 *       <YourApp />
 *     </ZuthProvider>
 *   );
 * }
 * ```
 */
export function ZuthProvider({ config, children }: ZuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const zuthRef = useRef<Zuth | null>(null);
  const storageRef = useRef<TokenStorage | null>(null);

  // Initialize Zuth instance and storage
  useEffect(() => {
    zuthRef.current = new Zuth(config);
    
    // Security: Default to memory storage for better security
    // localStorage is vulnerable to XSS attacks
    const storageType = config.storageType || 'memory';
    
    if (storageType === 'localStorage' && typeof window !== 'undefined') {
      console.warn(
        '⚠️ Security Warning: Using localStorage for token storage. ' +
        'localStorage is vulnerable to XSS attacks. ' +
        'Consider using "memory" storage for better security, or implement ' +
        'encrypted storage for sensitive applications.'
      );
    }
    
    storageRef.current = getStorage(storageType);
    
    const tokenKey = config.tokenStorageKey || 'zuth_token';
    const savedToken = storageRef.current.getItem(tokenKey);
    
    if (savedToken) {
      zuthRef.current.setAccessToken(savedToken);
      // Verify token is still valid
      zuthRef.current.auth.getCurrentUser()
        .then((userData) => {
          setUser(userData);
          setIsLoading(false);
        })
        .catch(() => {
          // Token invalid, clear it
          zuthRef.current?.clearAuth();
          storageRef.current?.removeItem(tokenKey);
          setIsLoading(false);
        });
    } else {
      setIsLoading(false);
    }
  }, [config]);

  const login = useCallback(async (credentials: LoginRequest) => {
    if (!zuthRef.current) {
      throw new Error('Zuth not initialized');
    }

    try {
      setError(null);
      setIsLoading(true);
      const response = await zuthRef.current.auth.login(credentials);
      
      // Save token to storage
      const tokenKey = config.tokenStorageKey || 'zuth_token';
      const storage = storageRef.current || getStorage(config.storageType || 'localStorage');
      storage.setItem(tokenKey, response.access_token);
      
      setUser(response.user);
      setIsLoading(false);
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Login failed');
      setError(error);
      setIsLoading(false);
      throw error;
    }
  }, [config]);

  const register = useCallback(async (data: RegisterRequest) => {
    if (!zuthRef.current) {
      throw new Error('Zuth not initialized');
    }

    try {
      setError(null);
      setIsLoading(true);
      const newUser = await zuthRef.current.auth.register(data);
      setIsLoading(false);
      // After registration, user should login
      return newUser;
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Registration failed');
      setError(error);
      setIsLoading(false);
      throw error;
    }
  }, []);

  const logout = useCallback(async () => {
    if (!zuthRef.current) {
      return;
    }

    try {
      setError(null);
      await zuthRef.current.auth.logout();
    } catch (err) {
      // Continue with logout even if API call fails
      console.warn('Logout API call failed:', err);
    } finally {
      // Always clear local state
      zuthRef.current.clearAuth();
      const tokenKey = config.tokenStorageKey || 'zuth_token';
      storageRef.current?.removeItem(tokenKey);
      setUser(null);
      setIsLoading(false);
    }
  }, [config]);

  const refreshUser = useCallback(async () => {
    if (!zuthRef.current) {
      return;
    }

    try {
      setError(null);
      const userData = await zuthRef.current.auth.getCurrentUser();
      setUser(userData);
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to refresh user');
      setError(error);
      
      // If unauthorized, clear auth state
      if (err instanceof ZuthSDKError && err.statusCode === 401) {
        zuthRef.current.clearAuth();
        const tokenKey = config.tokenStorageKey || 'zuth_token';
        storageRef.current?.removeItem(tokenKey);
        setUser(null);
      }
    }
  }, [config]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const value: AuthContextValue = {
    user,
    isAuthenticated: user !== null,
    isLoading,
    error,
    login,
    register,
    logout,
    refreshUser,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/**
 * Hook to access Zuth authentication context
 * 
 * @throws Error if used outside ZuthProvider
 * 
 * @example
 * ```tsx
 * import { useAuth } from '@zuth/auth-react';
 * 
 * function MyComponent() {
 *   const { user, isAuthenticated, login, logout } = useAuth();
 *   
 *   if (!isAuthenticated) {
 *     return <button onClick={() => login({ email, password })}>Login</button>;
 *   }
 *   
 *   return <div>Welcome, {user.name}!</div>;
 * }
 * ```
 */
export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within a ZuthProvider');
  }
  return context;
}

