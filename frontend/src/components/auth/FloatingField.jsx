import { AlertCircle, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

export function FloatingField({
  id,
  name,
  type = 'text',
  label,
  value,
  onChange,
  onBlur,
  onFocus,
  error,
  required = false,
  autoComplete,
  placeholder,
  testId,
  showPasswordToggle = false,
  helperText,
}) {
  const [showPassword, setShowPassword] = useState(false);

  const inputType = showPasswordToggle ? (showPassword ? 'text' : 'password') : type;
  const errorId = error ? `${id}-error` : undefined;
  const helperId = helperText && !error ? `${id}-helper` : undefined;
  const describedBy = errorId || helperId;

  const handleFocus = (e) => {
    if (window.innerWidth < 768) {
      e.target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    onFocus?.(e);
  };

  return (
    <div className="w-full">
      <label
        htmlFor={id}
        className="block text-[14px] font-medium text-[var(--paper)]"
      >
        {label}
      </label>

      <div className="relative mt-2">
        <input
          id={id}
          name={name}
          type={inputType}
          value={value}
          onChange={onChange}
          onFocus={handleFocus}
          onBlur={onBlur}
          autoComplete={autoComplete}
          placeholder={placeholder}
          data-testid={testId}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          required={required}
          className={`h-[48px] w-full rounded-[10px] border bg-[var(--surface)] px-3.5 text-[16px] text-[var(--paper)] placeholder-[var(--muted)] transition-colors duration-150 hover:bg-[var(--surface-raised)] focus:border-[var(--ember)] focus:ring-[3px] focus:ring-[var(--ember)]/20 focus:outline-none ${
            showPasswordToggle ? 'pr-12' : ''
          } ${
            error
              ? 'border-[var(--rose)] hover:border-[var(--rose)]'
              : 'border-[var(--line)] hover:border-[var(--paper)]/20'
          }`}
        />

        {showPasswordToggle && (
          <button
            type="button"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            aria-pressed={showPassword}
            data-testid="toggle-password-visibility"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-1 top-1/2 -translate-y-1/2 inline-flex h-[44px] w-[44px] items-center justify-center rounded-[8px] text-[var(--paper-dim)] hover:text-[var(--paper)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ember)]"
          >
            <span key={showPassword ? 'hide' : 'show'} className="cc-auth-icon-swap inline-flex">
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </span>
          </button>
        )}
      </div>

      {helperText && !error && (
        <p id={helperId} className="mt-1.5 font-mono-code text-[14px] text-[var(--paper-dim)]">
          {helperText}
        </p>
      )}

      {error && (
        <p
          id={errorId}
          aria-live="polite"
          data-testid={`error-${name}`}
          className="cc-auth-error mt-1.5 flex items-center gap-1.5 text-[14px] text-[var(--rose)]"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
