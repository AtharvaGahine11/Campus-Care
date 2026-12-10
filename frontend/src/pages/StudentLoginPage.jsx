import { AlertCircle, AtSign, Eye, EyeOff, Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getApiErrorMessage } from '../api/client';
import { Logo } from '../components/brand/Logo';
import { useAuth } from '../context/AuthContext';

export function StudentLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'Log In · CampusCare';
  }, []);

  const validateField = (name, val) => {
    if (name === 'email') {
      if (!val.trim()) return 'College email is required.';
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
      await login(email.trim(), password, 'student');
      navigate('/student/dashboard');
    } catch (err) {
      setServerError(getApiErrorMessage(err, 'Invalid email or password.'));
    } finally {
      setLoading(false);
    }
  };

  const emailErrorId = fieldErrors.email ? 'student-email-error' : undefined;
  const passwordErrorId = fieldErrors.password ? 'student-password-error' : undefined;

  return (
    <main className="min-h-screen bg-[var(--ink)] text-[var(--paper)] flex items-center justify-center p-4 md:p-8 overflow-x-hidden">
      <div className="cc-auth-form-enter w-full md:max-w-[720px] lg:max-w-[1100px] lg:min-h-[640px] rounded-[24px] border border-[var(--line)] bg-[var(--surface)] shadow-[var(--shadow-2)] overflow-hidden grid grid-cols-1 md:grid-cols-[60%_40%] lg:grid-cols-2">
        {/* Left Half: Form Column */}
        <section
          aria-labelledby="login-heading"
          className="relative order-2 md:order-1 flex flex-col justify-center p-6 md:p-10 lg:p-12 md:border-r md:border-[var(--line)]"
        >
          <div className="mb-6 lg:mb-0 lg:absolute lg:top-8 lg:left-8">
            <Logo variant="full" size={32} to="/" />
          </div>

          <div className="mx-auto w-full max-w-[340px] flex flex-col gap-5">
            <div>
              <h1
                id="login-heading"
                className="font-display text-[32px] lg:text-[36px] leading-[1.1] tracking-[-0.02em] font-semibold text-[var(--paper)]"
              >
                Welcome <em className="italic text-[var(--ember)]">back</em>.
              </h1>
              <p className="mt-2 text-[15px] text-[var(--paper-dim)]">
                Sign in to follow your complaints.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              {/* College email */}
              <div>
                <label
                  htmlFor="student-email"
                  className="block text-[14px] font-medium text-[var(--paper)]"
                >
                  College email
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="student-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="student@campuscare.edu"
                    data-testid="login-email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: '' }));
                    }}
                    onBlur={() =>
                      setFieldErrors((p) => ({ ...p, email: validateField('email', email) }))
                    }
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={emailErrorId}
                    required
                    className={`h-[48px] w-full rounded-[10px] border bg-[var(--surface-raised)] pl-3.5 pr-11 text-[16px] text-[var(--paper)] placeholder-[var(--muted)] transition-colors duration-150 focus:border-[var(--ember)] focus:ring-[3px] focus:ring-[var(--ember)]/20 focus:outline-none ${
                      fieldErrors.email
                        ? 'border-[var(--rose)] hover:border-[var(--rose)]'
                        : 'border-[var(--line)] hover:border-[var(--paper)]/20'
                    }`}
                  />
                  <AtSign
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--paper-dim)]"
                  />
                </div>
                {fieldErrors.email && (
                  <p
                    id={emailErrorId}
                    aria-live="polite"
                    data-testid="error-email"
                    className="cc-auth-error mt-1.5 flex items-center gap-1.5 text-[13px] text-[var(--rose)]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{fieldErrors.email}</span>
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="student-password"
                  className="block text-[14px] font-medium text-[var(--paper)]"
                >
                  Password
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="student-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    data-testid="login-password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (fieldErrors.password) setFieldErrors((p) => ({ ...p, password: '' }));
                    }}
                    onBlur={() =>
                      setFieldErrors((p) => ({
                        ...p,
                        password: validateField('password', password),
                      }))
                    }
                    aria-invalid={Boolean(fieldErrors.password)}
                    aria-describedby={passwordErrorId}
                    required
                    className={`h-[48px] w-full rounded-[10px] border bg-[var(--surface-raised)] pl-3.5 pr-12 text-[16px] text-[var(--paper)] placeholder-[var(--muted)] transition-colors duration-150 focus:border-[var(--ember)] focus:ring-[3px] focus:ring-[var(--ember)]/20 focus:outline-none ${
                      fieldErrors.password
                        ? 'border-[var(--rose)] hover:border-[var(--rose)]'
                        : 'border-[var(--line)] hover:border-[var(--paper)]/20'
                    }`}
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    aria-pressed={showPassword}
                    data-testid="toggle-password-visibility"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-0.5 top-1/2 -translate-y-1/2 inline-flex h-[44px] w-[44px] items-center justify-center rounded-[8px] text-[var(--paper-dim)] hover:text-[var(--paper)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ember)]"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {fieldErrors.password && (
                  <p
                    id={passwordErrorId}
                    aria-live="polite"
                    data-testid="error-password"
                    className="cc-auth-error mt-1.5 flex items-center gap-1.5 text-[13px] text-[var(--rose)]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{fieldErrors.password}</span>
                  </p>
                )}
              </div>

              {serverError && (
                <div
                  role="alert"
                  data-testid="login-error"
                  className="cc-auth-error flex items-start gap-2 rounded-[10px] border border-[var(--rose)] bg-[var(--rose)]/10 px-3.5 py-2.5 text-[14px] text-[var(--rose)]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{serverError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                aria-busy={loading}
                data-testid="login-submit"
                className="inline-flex h-[48px] w-full items-center justify-center gap-2 rounded-[12px] bg-[var(--ember)] px-5 text-[16px] font-semibold text-[var(--ink)] transition-all duration-[120ms] hover:bg-[var(--ember-hover)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ember)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)] disabled:pointer-events-none disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Signing in…</span>
                  </>
                ) : (
                  <span>Log in</span>
                )}
              </button>
            </form>

            <p className="text-center text-[14px] text-[var(--paper-dim)]">
              Don&apos;t have an account?{' '}
              <Link
                to="/register"
                className="font-semibold text-[var(--ember)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ember)] rounded"
              >
                Sign up
              </Link>
            </p>
          </div>
        </section>

        {/* Right Half: Framed Illustration + Static Flat CampusCare Ticket Tiles */}
        <div className="relative order-1 md:order-2 h-[160px] md:h-auto overflow-hidden bg-[var(--ink-2)]">
          <picture>
            <source srcSet="/images/students-hero.webp" type="image/webp" />
            <img
              src="/images/students-hero.png"
              alt="Students on a campus lawn with a clipboard and a backpack"
              width={1024}
              height={1024}
              className="h-full w-full object-cover object-top md:object-center"
            />
          </picture>

          {/* At most two static flat ticket tiles at the edges on tablet/desktop */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-6 right-6 rounded-[10px] border border-[var(--line)] bg-[var(--paper)] px-3.5 py-2.5 text-[var(--ink)] shadow-[var(--shadow-2)]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-dashed border-[var(--ink)]/20 pb-1.5">
              <span className="font-mono-code text-[11px] font-semibold">CC-1042</span>
              <span className="rounded border border-[var(--ink)]/40 px-1.5 py-0.5 font-mono-code text-[10px] font-bold uppercase">
                Resolved
              </span>
            </div>
            <p className="mt-1.5 text-[11px] font-medium text-[var(--ink)]/80">
              Hostel Block B · Fan repaired
            </p>
          </div>

          <div
            aria-hidden="true"
            className="hidden md:block absolute bottom-6 left-6 rounded-[10px] border border-[var(--line)] bg-[var(--paper)] px-3.5 py-2.5 text-[var(--ink)] shadow-[var(--shadow-2)]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-dashed border-[var(--ink)]/20 pb-1.5">
              <span className="font-mono-code text-[11px] font-semibold">CC-1058</span>
              <span className="rounded border border-[var(--ember)] px-1.5 py-0.5 font-mono-code text-[10px] font-bold uppercase text-[var(--ember)]">
                In Progress
              </span>
            </div>
            <p className="mt-1.5 text-[11px] font-medium text-[var(--ink)]/80">
              IT Desk · Lab 4 Wi-Fi check
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
