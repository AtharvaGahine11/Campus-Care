import { AlertCircle, ArrowRight, Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getApiErrorMessage } from '../api/client';
import { FloatingField } from '../components/auth/FloatingField';
import { DEPARTMENTS } from '../constants/complaints';
import { useAuth } from '../context/AuthContext';

export function RegisterPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    studentId: '',
    department: DEPARTMENTS[0],
    password: '',
    confirmPassword: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'Create Account · CampusCare';
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateField = (name, val, currentForm = form) => {
    if (name === 'name' && (!val.trim() || val.trim().length < 2)) {
      return 'Full name must be at least 2 characters.';
    }
    if (name === 'studentId' && !val.trim()) {
      return 'Student ID is required.';
    }
    if (name === 'email') {
      if (!val.trim()) return 'College email is required.';
      if (!/^\S+@\S+\.\S+$/.test(val.trim())) return 'Please enter a valid college email.';
    }
    if (name === 'password' && val.length < 6) {
      return 'Password must be at least 6 characters long.';
    }
    if (name === 'confirmPassword' && val !== currentForm.password) {
      return 'Passwords do not match.';
    }
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    const nextErrors = {
      name: validateField('name', form.name),
      studentId: validateField('studentId', form.studentId),
      email: validateField('email', form.email),
      password: validateField('password', form.password),
      confirmPassword: validateField('confirmPassword', form.confirmPassword),
    };
    setFieldErrors(nextErrors);

    if (Object.values(nextErrors).some(Boolean)) {
      return;
    }

    setLoading(true);
    try {
      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        studentId: form.studentId.trim(),
        department: form.department,
        password: form.password,
      });
      navigate('/student/dashboard');
    } catch (err) {
      setServerError(getApiErrorMessage(err, 'Registration failed.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section aria-labelledby="register-heading">
      <div className="mb-8">
        <p className="font-mono-code text-[14px] uppercase tracking-[0.08em] text-[var(--paper-dim)]">
          STUDENT REGISTRATION
        </p>
        <h1
          id="register-heading"
          className="mt-2 font-display text-[32px] lg:text-[40px] leading-[1.1] tracking-[-0.02em] font-semibold text-[var(--paper)]"
        >
          Create your <em className="italic text-[var(--ember)]">account</em>.
        </h1>
        <p className="mt-2 text-[15px] text-[var(--paper-dim)]">
          One place to raise and track every campus concern.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <FloatingField
            id="reg-name"
            name="name"
            label="Full name"
            autoComplete="name"
            placeholder="Aarav Sharma"
            testId="register-name"
            value={form.name}
            onChange={handleChange}
            onBlur={() => setFieldErrors((p) => ({ ...p, name: validateField('name', form.name) }))}
            error={fieldErrors.name}
            required
          />

          <FloatingField
            id="reg-student-id"
            name="studentId"
            label="Student ID"
            placeholder="STU2026001"
            testId="register-student-id"
            value={form.studentId}
            onChange={handleChange}
            onBlur={() =>
              setFieldErrors((p) => ({ ...p, studentId: validateField('studentId', form.studentId) }))
            }
            error={fieldErrors.studentId}
            required
          />
        </div>

        <FloatingField
          id="reg-email"
          name="email"
          type="email"
          label="College email"
          autoComplete="email"
          placeholder="aarav.sharma@campuscare.edu"
          testId="register-email"
          value={form.email}
          onChange={handleChange}
          onBlur={() => setFieldErrors((p) => ({ ...p, email: validateField('email', form.email) }))}
          error={fieldErrors.email}
          required
        />

        <div>
          <label htmlFor="reg-dept" className="block text-[14px] font-medium text-[var(--paper)]">
            Department
          </label>
          <select
            id="reg-dept"
            name="department"
            data-testid="register-department"
            value={form.department}
            onChange={handleChange}
            className="mt-2 h-[48px] w-full rounded-[10px] border border-[var(--line)] bg-[var(--surface)] px-3.5 text-[16px] text-[var(--paper)] transition-colors duration-150 hover:border-[var(--paper)]/20 hover:bg-[var(--surface-raised)] focus:border-[var(--ember)] focus:ring-[3px] focus:ring-[var(--ember)]/20 focus:outline-none"
          >
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>

        <FloatingField
          id="reg-password"
          name="password"
          label="Password"
          autoComplete="new-password"
          placeholder="Min 6 characters"
          testId="register-password"
          value={form.password}
          onChange={handleChange}
          onBlur={() =>
            setFieldErrors((p) => ({ ...p, password: validateField('password', form.password) }))
          }
          error={fieldErrors.password}
          helperText="At least 6 characters."
          showPasswordToggle
          required
        />

        <FloatingField
          id="reg-confirm"
          name="confirmPassword"
          type="password"
          label="Confirm password"
          autoComplete="new-password"
          placeholder="Re-enter password"
          testId="register-confirm-password"
          value={form.confirmPassword}
          onChange={handleChange}
          onBlur={() =>
            setFieldErrors((p) => ({
              ...p,
              confirmPassword: validateField('confirmPassword', form.confirmPassword),
            }))
          }
          error={fieldErrors.confirmPassword}
          required
        />

        {serverError && (
          <div
            role="alert"
            data-testid="register-error"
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
          data-testid="register-submit"
          className="mt-2 inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-[12px] bg-[var(--ember)] px-5 text-[16px] font-semibold text-[var(--ink)] shadow-[0_8px_24px_rgba(255,122,61,0.22)] transition-all duration-[120ms] hover:bg-[var(--ember-hover)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ember)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ink)] disabled:pointer-events-none disabled:opacity-70"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Creating account…</span>
            </>
          ) : (
            <>
              <span>Create account.</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </form>

      <div className="mt-7 border-t border-[var(--line)] pt-5 text-[14px] text-[var(--paper-dim)]">
        Already have an account?{' '}
        <Link
          to="/login"
          className="font-semibold text-[var(--paper)] underline decoration-[var(--ember)] underline-offset-4 hover:text-[var(--ember)]"
        >
          Sign in.
        </Link>
      </div>
    </section>
  );
}
