# Security Audit Report - @zuth/auth-react

## Executive Summary

This security audit reviews the `@zuth/auth-react` React SDK package for potential security vulnerabilities and best practices.

**Overall Security Rating: ⚠️ GOOD with Recommendations**

## Security Issues Found

### 🔴 Critical Issues

#### 1. localStorage XSS Vulnerability
**Location:** `src/context.tsx:86-123`
**Issue:** Tokens stored in localStorage by default are vulnerable to XSS attacks.
**Risk:** If an XSS vulnerability exists in the application, tokens can be stolen from localStorage.
**Recommendation:** 
- Default to 'memory' storage for better security
- Add strong warnings in documentation
- Consider httpOnly cookies as alternative (server-side)

#### 2. Token Stored in Plain Text
**Location:** `src/context.tsx:123`
**Issue:** Access tokens are stored in plain text in localStorage/sessionStorage.
**Risk:** If storage is compromised, tokens are immediately usable.
**Recommendation:** Document encryption options for sensitive applications.

### 🟡 High Priority Issues

#### 3. No CSRF Protection for OAuth
**Location:** `src/components/ProtectedRoute.tsx` (when used with OAuth)
**Issue:** No CSRF token validation for OAuth flows.
**Risk:** CSRF attacks during OAuth authorization.
**Recommendation:** Implement state parameter validation.

#### 4. Error Messages Exposed to UI
**Location:** `src/components/LoginForm.tsx:62-66`, `src/components/SignupForm.tsx`
**Issue:** Error messages from API are directly displayed to users.
**Risk:** Information leakage, though necessary for UX.
**Recommendation:** Sanitize error messages before display.

#### 5. No Input Validation in Forms
**Location:** `src/components/LoginForm.tsx`, `src/components/SignupForm.tsx`
**Issue:** Forms only use HTML5 validation, no additional client-side validation.
**Risk:** Malformed data sent to API (though backend should validate).
**Recommendation:** Add client-side validation.

#### 6. Password in Component State
**Location:** `src/components/LoginForm.tsx:46`, `src/components/SignupForm.tsx:46`
**Issue:** Passwords stored in React component state (in memory).
**Risk:** Low - memory is cleared on unmount, but could be inspected in dev tools.
**Recommendation:** Clear password from state immediately after use.

### 🟢 Medium Priority Issues

#### 7. No Token Refresh Before Expiry
**Location:** `src/context.tsx`
**Issue:** No automatic token refresh before expiration.
**Risk:** Users may experience unexpected logouts.
**Recommendation:** Implement automatic token refresh.

#### 8. Storage Key Predictable
**Location:** `src/context.tsx:88, 121`
**Issue:** Default storage key 'zuth_token' is predictable.
**Risk:** Low - but makes token location obvious to attackers.
**Recommendation:** Allow custom storage keys (already implemented).

#### 9. No Secure Storage Option
**Location:** `src/context.tsx:38-58`
**Issue:** No encrypted storage option for tokens.
**Risk:** Tokens readable if storage is compromised.
**Recommendation:** Document encryption libraries for sensitive apps.

### ✅ Security Strengths

1. ✅ **Memory storage option** - Most secure option available
2. ✅ **Token validation on init** - Invalid tokens are cleared
3. ✅ **Automatic token clearing** - Tokens cleared on logout/error
4. ✅ **No secrets in code** - No hardcoded credentials
5. ✅ **Type safety** - Full TypeScript support
6. ✅ **Error handling** - Proper error boundaries

## Recommendations

### Immediate Actions

1. **Change default storage to 'memory'** or add strong warnings
2. **Add password clearing** after form submission
3. **Add input validation** in forms
4. **Implement OAuth state validation**
5. **Add HTTPS enforcement**

### Future Enhancements

1. Automatic token refresh
2. Encrypted storage option
3. Request signing
4. Client-side rate limiting
5. Content Security Policy helpers

## Dependencies Security

- ✅ `@zuth/auth` - Depends on core SDK (reviewed separately)
- ✅ `react@^18.2.0` - Latest stable version
- ✅ All dev dependencies are up to date

## React-Specific Security

- ✅ No dangerous HTML rendering (no `dangerouslySetInnerHTML`)
- ✅ Proper event handling
- ✅ No direct DOM manipulation
- ⚠️ Storage vulnerabilities (XSS risk with localStorage)

## Compliance

- ✅ OWASP Top 10 considerations addressed
- ⚠️ XSS protection needs improvement (storage choice)
- ⚠️ CSRF protection needs improvement (OAuth state)

