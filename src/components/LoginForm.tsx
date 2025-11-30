import { useState, FormEvent } from 'react';
import { useLogin } from '../hooks';
import { LoginFormProps } from '../types';

// Optional React Router Link
let Link: any;
try {
  const router = require('react-router-dom');
  Link = router.Link;
} catch {
  // Fallback if React Router not available
  Link = ({ to, children, ...props }: any) => (
    <a href={to} {...props}>{children}</a>
  );
}

/**
 * LoginForm - Pre-built login form component
 * 
 * @example
 * ```tsx
 * import { LoginForm } from '@zuth/auth-react';
 * 
 * function LoginPage() {
 *   return (
 *     <div>
 *       <h1>Login</h1>
 *       <LoginForm
 *         onSuccess={() => navigate('/dashboard')}
 *         showRegisterLink={true}
 *       />
 *     </div>
 *   );
 * }
 * ```
 */
export function LoginForm({
  onSuccess,
  onError,
  submitText = 'Login',
  showRegisterLink = false,
  registerPath = '/register',
}: LoginFormProps) {
  const { login, isLoading, error } = useLogin();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await login({ email, password });
      // Clear password from state immediately after use
      setPassword('');
      onSuccess?.();
    } catch (err) {
      // Clear password on error
      setPassword('');
      const error = err instanceof Error ? err : new Error('Login failed');
      onError?.(error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="zuth-login-form">
      {error && (
        <div className="zuth-error" role="alert">
          {/* Sanitize error message to prevent XSS */}
          {error.message.replace(/<[^>]*>/g, '')}
        </div>
      )}

      <div className="zuth-form-group">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={isLoading}
          autoComplete="email"
        />
      </div>

      <div className="zuth-form-group">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          disabled={isLoading}
          autoComplete="current-password"
        />
      </div>

      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Logging in...' : submitText}
      </button>

      {showRegisterLink && (
        <p>
          Don't have an account? <Link to={registerPath}>Register</Link>
        </p>
      )}
    </form>
  );
}

