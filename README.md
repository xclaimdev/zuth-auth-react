# @zuth/auth-react

React hooks and components for Zuth Authentication - Easy integration for React applications.

## Features

- 🎣 **React Hooks** - `useAuth`, `useUser`, `useLogin`, `useLogout`, and more
- 🛡️ **Protected Routes** - Easy route protection with `ProtectedRoute` component
- 📦 **Pre-built Components** - `LoginForm` and `SignupForm` ready to use
- 🔄 **Automatic Token Management** - Automatic token storage and refresh
- 🎯 **TypeScript Support** - Full TypeScript types included
- 🔌 **React Router Integration** - Works seamlessly with React Router
- ⚡ **Next.js Support** - Ready for Next.js applications
- 🔒 **Secure by Default** - Follows security best practices

## Installation

```bash
npm install @zuth/auth-react @zuth/auth
# or
yarn add @zuth/auth-react @zuth/auth
# or
pnpm add @zuth/auth-react @zuth/auth
```

**Note:** `@zuth/auth-react` depends on `@zuth/auth` (the core SDK). Make sure to install both packages.

## Quick Start

### 1. Wrap your app with ZuthProvider

```tsx
import { ZuthProvider } from '@zuth/auth-react';

function App() {
  return (
    <ZuthProvider
      config={{
        baseUrl: 'https://api.zuth.example.com',
      }}
    >
      <YourApp />
    </ZuthProvider>
  );
}
```

### 2. Use authentication hooks

```tsx
import { useAuth } from '@zuth/auth-react';

function Dashboard() {
  const { user, isAuthenticated, logout } = useAuth();

  if (!isAuthenticated) {
    return <div>Please log in</div>;
  }

  return (
    <div>
      <h1>Welcome, {user?.name}!</h1>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

### 3. Protect routes

```tsx
import { ProtectedRoute } from '@zuth/auth-react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
```

## API Reference

### ZuthProvider

Context provider that wraps your application and provides authentication state.

#### Props

```typescript
interface ZuthProviderProps {
  config: ZuthProviderConfig;
  children: ReactNode;
}
```

#### Configuration

```typescript
interface ZuthProviderConfig {
  baseUrl: string;                    // Required: Zuth API base URL
  clientId?: string;                   // Optional: OAuth client ID
  clientSecret?: string;               // Optional: OAuth client secret (not recommended for client-side)
  redirectUri?: string;                // Optional: Default OAuth redirect URI
  timeout?: number;                    // Optional: Request timeout (default: 30000ms)
  headers?: Record<string, string>;    // Optional: Custom headers
  tokenStorageKey?: string;            // Optional: Storage key (default: 'zuth_token')
  storageType?: 'localStorage' | 'sessionStorage' | 'memory'; // Optional: Storage type (default: 'localStorage')
  autoRefresh?: boolean;               // Optional: Auto-refresh token (default: true)
  redirectPath?: string;               // Optional: Redirect after login (default: '/')
  logoutRedirectPath?: string;         // Optional: Redirect after logout (default: '/login')
}
```

#### Example

```tsx
<ZuthProvider
  config={{
    baseUrl: process.env.REACT_APP_ZUTH_API_URL!,
    tokenStorageKey: 'my_app_token',
    storageType: 'localStorage',
    autoRefresh: true,
  }}
>
  <App />
</ZuthProvider>
```

### Hooks

#### useAuth()

Main hook to access authentication state and methods.

```tsx
const {
  user,              // User | null
  isAuthenticated,   // boolean
  isLoading,         // boolean
  error,             // Error | null
  login,             // (credentials: LoginRequest) => Promise<void>
  register,          // (data: RegisterRequest) => Promise<User>
  logout,            // () => Promise<void>
  refreshUser,       // () => Promise<void>
  clearError,        // () => void
} = useAuth();
```

#### useUser()

Get the current user.

```tsx
const user = useUser(); // User | null
```

#### useIsAuthenticated()

Check if user is authenticated.

```tsx
const isAuthenticated = useIsAuthenticated(); // boolean
```

#### useLogin()

Hook for login functionality.

```tsx
const { login, isLoading, error } = useLogin();

await login({ email: 'user@example.com', password: 'password' });
```

#### useRegister()

Hook for registration.

```tsx
const { register, isLoading, error } = useRegister();

await register({ 
  email: 'user@example.com', 
  password: 'password',
  name: 'John Doe' 
});
```

#### useLogout()

Hook for logout functionality.

```tsx
const { logout, isLoading } = useLogout();

await logout();
```

#### useRefreshUser()

Hook to refresh user data.

```tsx
const { refreshUser, isLoading } = useRefreshUser();

await refreshUser();
```

### Components

#### ProtectedRoute

Component to protect routes that require authentication.

```tsx
<ProtectedRoute
  redirectTo="/login"
  requiredRole="ADMIN"
  fallback={<LoadingSpinner />}
>
  <Dashboard />
</ProtectedRoute>
```

**Props:**
- `children: ReactNode` - Content to render if authenticated
- `redirectTo?: string` - Redirect path if not authenticated (default: '/login')
- `requiredRole?: string` - Require specific role
- `fallback?: ReactNode` - Custom fallback component

#### LoginForm

Pre-built login form component.

```tsx
<LoginForm
  onSuccess={() => navigate('/dashboard')}
  onError={(error) => console.error(error)}
  submitText="Sign In"
  showRegisterLink={true}
  registerPath="/register"
/>
```

**Props:**
- `onSuccess?: () => void` - Callback when login succeeds
- `onError?: (error: Error) => void` - Callback when login fails
- `submitText?: string` - Custom submit button text (default: 'Login')
- `showRegisterLink?: boolean` - Show register link (default: false)
- `registerPath?: string` - Register link path (default: '/register')

#### SignupForm

Pre-built signup form component.

```tsx
<SignupForm
  onSuccess={() => navigate('/login')}
  onError={(error) => console.error(error)}
  submitText="Create Account"
  showLoginLink={true}
  loginPath="/login"
/>
```

**Props:**
- `onSuccess?: () => void` - Callback when signup succeeds
- `onError?: (error: Error) => void` - Callback when signup fails
- `submitText?: string` - Custom submit button text (default: 'Sign Up')
- `showLoginLink?: boolean` - Show login link (default: false)
- `loginPath?: string` - Login link path (default: '/login')

## Complete Examples

### React Router Example

```tsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ZuthProvider, ProtectedRoute, useAuth } from '@zuth/auth-react';

function App() {
  return (
    <ZuthProvider config={{ baseUrl: 'https://api.zuth.example.com' }}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route path="/" element={<Navigate to="/dashboard" />} />
        </Routes>
      </BrowserRouter>
    </ZuthProvider>
  );
}

function LoginPage() {
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = async (email: string, password: string) => {
    try {
      await login({ email, password });
      const from = location.state?.from?.pathname || '/dashboard';
      navigate(from);
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  return (
    <div>
      <h1>Login</h1>
      {/* Your login form */}
    </div>
  );
}

function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div>
      <h1>Welcome, {user?.name}!</h1>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

### Next.js Example

```tsx
// app/layout.tsx
import { ZuthProvider } from '@zuth/auth-react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <ZuthProvider
          config={{
            baseUrl: process.env.NEXT_PUBLIC_ZUTH_API_URL!,
            storageType: 'localStorage',
          }}
        >
          {children}
        </ZuthProvider>
      </body>
    </html>
  );
}

// app/dashboard/page.tsx
'use client';

import { useAuth } from '@zuth/auth-react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function DashboardPage() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div>
      <h1>Welcome, {user?.name}!</h1>
    </div>
  );
}
```

### Custom Login Form Example

```tsx
import { useLogin } from '@zuth/auth-react';
import { useState } from 'react';

function CustomLoginForm() {
  const { login, isLoading, error } = useLogin();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login({ email, password });
      // Redirect or show success message
    } catch (err) {
      // Error is already set in the hook
      console.error('Login failed:', err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="error">{error.message}</div>}
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        required
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        required
      />
      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Logging in...' : 'Login'}
      </button>
    </form>
  );
}
```

### Role-Based Access Control

```tsx
import { ProtectedRoute, useAuth } from '@zuth/auth-react';

function AdminDashboard() {
  return (
    <ProtectedRoute requiredRole="ORG_ADMIN">
      <div>Admin Content</div>
    </ProtectedRoute>
  );
}

function UserProfile() {
  const { user } = useAuth();
  
  // Check role manually
  if (user?.role !== 'ORG_ADMIN') {
    return <div>Access Denied</div>;
  }
  
  return <div>Admin Profile</div>;
}
```

## Storage Options

### localStorage (Default)

```tsx
<ZuthProvider
  config={{
    baseUrl: 'https://api.zuth.example.com',
    storageType: 'localStorage', // Default
    tokenStorageKey: 'zuth_token', // Default
  }}
>
```

**Pros:**
- Persists across browser sessions
- Good for "Remember me" functionality

**Cons:**
- Accessible to JavaScript (XSS risk)
- Not available in some privacy modes

### sessionStorage

```tsx
<ZuthProvider
  config={{
    baseUrl: 'https://api.zuth.example.com',
    storageType: 'sessionStorage',
  }}
>
```

**Pros:**
- Cleared when tab closes
- More secure than localStorage

**Cons:**
- Lost on tab close
- Still accessible to JavaScript

### memory

```tsx
<ZuthProvider
  config={{
    baseUrl: 'https://api.zuth.example.com',
    storageType: 'memory',
  }}
>
```

**Pros:**
- Most secure (not persisted)
- No XSS risk from storage

**Cons:**
- Lost on page refresh
- Not suitable for "Remember me"

## Error Handling

```tsx
import { useAuth, ZuthSDKError } from '@zuth/auth-react';

function LoginComponent() {
  const { login, error } = useAuth();

  const handleLogin = async () => {
    try {
      await login({ email, password });
    } catch (err) {
      if (err instanceof ZuthSDKError) {
        switch (err.statusCode) {
          case 401:
            console.error('Invalid credentials');
            break;
          case 429:
            console.error('Too many requests');
            break;
          default:
            console.error('Login failed:', err.message);
        }
      }
    }
  };

  return (
    <div>
      {error && <div className="error">{error.message}</div>}
      {/* Login form */}
    </div>
  );
}
```

## TypeScript Support

Full TypeScript support with comprehensive types:

```typescript
import type {
  User,
  LoginRequest,
  RegisterRequest,
  AuthContextValue,
  ZuthProviderConfig,
} from '@zuth/auth-react';
```

## Security Best Practices

1. **Never store client secrets in client-side code**
2. **Use HTTPS in production**
3. **Validate tokens on the server side**
4. **Implement proper error handling**
5. **Use secure storage options**
6. **Implement CSRF protection for OAuth flows**

See [Security Documentation](./SECURITY.md) for more details.

## Contributing

Contributions are welcome! Please read our contributing guidelines first.

## License

MIT

## Support

- Documentation: [GitHub Repository](https://github.com/xclaimdev/zuth-auth-react)
- Issues: [GitHub Issues](https://github.com/xclaimdev/zuth-auth-react/issues)
- Core SDK: [@zuth/auth](https://github.com/xclaimdev/zuth-ts-package)

## Changelog

### 1.0.0

- Initial release
- React hooks (useAuth, useUser, useLogin, etc.)
- ProtectedRoute component
- LoginForm and SignupForm components
- React Router integration
- Next.js support
- Full TypeScript support

