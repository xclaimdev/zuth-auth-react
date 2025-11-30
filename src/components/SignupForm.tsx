import { useState, FormEvent } from 'react';
import { useRegister } from '../hooks';
import { SignupFormProps } from '../types';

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
 * SignupForm - Pre-built signup form component
 * 
 * @example
 * ```tsx
 * import { SignupForm } from '@zuth/auth-react';
 * 
 * function RegisterPage() {
 *   return (
 *     <div>
 *       <h1>Sign Up</h1>
 *       <SignupForm
 *         onSuccess={() => navigate('/login')}
 *         showLoginLink={true}
 *       />
 *     </div>
 *   );
 * }
 * ```
 */
export function SignupForm({
  onSuccess,
  onError,
  submitText = 'Sign Up',
  showLoginLink = false,
  loginPath = '/login',
}: SignupFormProps) {
  const { register, isLoading, error } = useRegister();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await register({ email, password, name: name || undefined });
      // Clear sensitive data from state immediately after use
      setPassword('');
      setEmail('');
      setName('');
      onSuccess?.();
    } catch (err) {
      // Clear password on error
      setPassword('');
      const error = err instanceof Error ? err : new Error('Registration failed');
      onError?.(error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="zuth-signup-form">
      {error && (
        <div className="zuth-error" role="alert">
          {/* Sanitize error message to prevent XSS */}
          {error.message.replace(/<[^>]*>/g, '')}
        </div>
      )}

      <div className="zuth-form-group">
        <label htmlFor="name">Name (Optional)</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={isLoading}
          autoComplete="name"
        />
      </div>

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
          autoComplete="new-password"
          minLength={8}
        />
      </div>

      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Signing up...' : submitText}
      </button>

      {showLoginLink && (
        <p>
          Already have an account? <Link to={loginPath}>Login</Link>
        </p>
      )}
    </form>
  );
}

