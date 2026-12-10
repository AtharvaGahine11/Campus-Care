import { X } from 'lucide-react';
import { useEffect, useRef } from 'react';

export function Drawer({ open, onClose, title, subtitle, children, ariaLabel = 'Detail Drawer' }) {
  const panelRef = useRef(null);
  const previousFocusRef = useRef(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    previousFocusRef.current = document.activeElement;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onCloseRef.current?.();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    panelRef.current?.focus();

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/65 transition-opacity duration-200"
        onClick={onClose}
      />
      <aside
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
        className="cc-page-enter relative z-10 flex h-full w-full max-w-md flex-col border-l border-[var(--line)] bg-[var(--surface)] p-6 shadow-[var(--shadow-3)] overflow-y-auto focus:outline-none"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-4">
          <div>
            {subtitle && (
              <span className="font-mono-code text-xs font-semibold text-[var(--ember)]">
                {subtitle}
              </span>
            )}
            <h2 className="mt-1 font-display text-xl font-semibold text-[var(--paper)]">
              {title}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close drawer"
            onClick={onClose}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[var(--muted)] hover:bg-[var(--surface-raised)] hover:text-[var(--paper)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="mt-5 flex-1">{children}</div>
      </aside>
    </div>
  );
}
