import { AlertCircle, ArrowRight, Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getApiErrorMessage } from '../api/client';
import { FloatingField } from '../components/auth/FloatingField';
import { useAuth } from '../context/AuthContext';

export function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'Admin Sign In · CampusCare';
  }, []);

  const validateField = (name, val) => {
    if (name === 'email') {
      if (!val.trim()) return 'Admin email is required.';
      if (!/^\S+@\S+\.\S+$/.test(val.trim())) return 'Please enter a valid email address.';
    }
    if (name === 'password') {
      if (!val.trim()) return 'Password is required.';
    }
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    const nextErrors = {
      email: validateField('email', email),
      password: validateField('password', password),
    };
    setFieldErrors(nextErrors);

    if (nextErrors.email || nextErrors.password) {
      return;
    }

    setLoading(true);
    try {
      await login(email.trim(), password, 'admin');
      navigate('/admin/dashboard');
    } catch (err) {
      setServerError(getApiErrorMessage(err, 'Invalid administrator credentials.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section aria-labelledby="admin-login-heading">
      <div className="mb-8">
        <p className="font-mono-code text-[14px] uppercase tracking-[0.08em] text-[var(--paper-dim)]">
          ADMIN ACCESS
        </p>
        <h1
          id="admin-login-heading"
          className="mt-2 font-display text-[32px] lg:text-[40px] leading-[1.1] tracking-[-0.02em] font-semibold text-[var(--paper)]"
        >
          Staff <em className="italic text-[var(--ember)]">sign in</em>.
        </h1>
        <p className="mt-2 text-[15px] text-[var(--paper-dim)]">
          Sign in with authorized staff credentials to manage campus complaints.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <FloatingField
          id="admin-email"
          name="email"
          type="email"
          label="Admin email"
          autoComplete="email"
          placeholder="admin@campuscare.edu"
          testId="admin-email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: '' }));
          }}
          onBlur={() => setFieldErrors((p) => ({ ...p, email: validateField('email', email) }))}
          error={fieldErrors.email}
          required
        />

        <FloatingField
          id="admin-password"
          name="password"
          label="Password"
          autoComplete="current-password"
          placeholder="Enter admin password"
          testId="admin-password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (fieldErrors.password) setFieldErrors((p) => ({ ...p, password: '' }));
          }}
          onBlur={() =>
            setFieldErrors((p) => ({ ...p, password: validateField('password', password) }))
          }
          error={fieldErrors.password}
          showPasswordToggle
          required
        />

        {serverError && (
          <div
            role="alert"
            data-testid="admin-login-error"
            className="cc-auth-error flex items-start gap-2.5 rounded-[10px] border border-[var(--rose)] bg-[var(--rose)]/10 px-3.5 py-3 text-[14px] text-[var(--rose)]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{serverError}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          aria-busy={loading}
          data-testid="admin-login-button"
          className="inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-[12px] bg-[var(--ember)] px-5 text-[16px] font-semibold text-[var(--ink)] shadow-[0_8px_24px_rgba(255,122,61,0.22)] transition-all duration-[120ms] hover:bg-[var(--ember-hover)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ember)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ink)] disabled:pointer-events-none disabled:opacity-70"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Signing in…</span>
            </>
          ) : (
            <>
              <span>Sign in as Admin</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </form>

      <div className="mt-7 border-t border-[var(--line)] pt-5 text-[14px] text-[var(--paper-dim)]">
        <Link
          to="/login"
          className="font-semibold text-[var(--paper)] underline decoration-[var(--ember)] underline-offset-4 hover:text-[var(--ember)]"
        >
          Back to Student Login
        </Link>
      </div>
    </section>
  );
}
