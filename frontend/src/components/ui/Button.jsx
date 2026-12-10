import { Loader2 } from 'lucide-react';

export function Button({
  variant = 'primary',
  loading = false,
  disabled = false,
  children,
  className = '',
  type = 'button',
  ...props
}) {
  const variants = {
    primary:
      'bg-[var(--ember)] text-[#0E1210] font-semibold hover:bg-[var(--ember-hover)] active:scale-[0.98] shadow-[var(--shadow-1)]',
    secondary:
      'border border-[var(--paper)]/30 bg-transparent text-[var(--paper)] font-medium hover:bg-[var(--surface-raised)] active:scale-[0.98]',
    ghost:
      'bg-transparent text-[var(--paper-dim)] font-medium hover:bg-[var(--surface-raised)] hover:text-[var(--paper)]',
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[8px] px-4 py-2.5 text-sm transition-all duration-150 disabled:opacity-60 disabled:pointer-events-none ${
        variants[variant] || variants.primary
      } ${className}`}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  );
}
