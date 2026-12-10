import { AlertCircle } from 'lucide-react';

export function Input({
  id,
  label,
  error,
  required = false,
  className = '',
  ...props
}) {
  const errorId = error && id ? `${id}-error` : undefined;

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-[var(--paper-dim)]">
          {label}{' '}
          {required && (
            <span aria-hidden="true" className="text-[var(--rose)]">
              *
            </span>
          )}
        </label>
      )}
      <input
        id={id}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={errorId}
        className={`w-full min-h-[44px] rounded-[8px] border bg-[var(--ink)] px-3.5 py-2.5 text-sm text-[var(--paper)] placeholder-[var(--muted)] transition-all duration-150 focus:border-[var(--ember)] focus:ring-3 focus:ring-[var(--ember)]/20 focus:outline-none ${
          error ? 'border-[var(--rose)]' : 'border-[var(--line)]'
        } ${className}`}
        {...props}
      />
      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--rose)]"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
