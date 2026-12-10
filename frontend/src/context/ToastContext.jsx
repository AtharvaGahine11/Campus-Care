import { CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { createContext, useCallback, useContext, useState } from 'react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message, type = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      dismissToast(id);
    }, 4200);
  }, [dismissToast]);

  return (
    <ToastContext.Provider value={{ showToast, dismissToast }}>
      {children}
      <div
        aria-live="polite"
        className="fixed top-4 right-4 left-4 z-[60] flex flex-col gap-2 sm:top-auto sm:bottom-5 sm:left-auto sm:right-5 sm:w-88 pointer-events-none"
      >
        {toasts.map((toast) => {
          const iconMap = {
            success: <CheckCircle2 className="h-4 w-4 text-[var(--sage)] shrink-0" />,
            error: <XCircle className="h-4 w-4 text-[var(--rose)] shrink-0" />,
            info: <Info className="h-4 w-4 text-[var(--sky)] shrink-0" />,
          };
          return (
            <div
              key={toast.id}
              className="pointer-events-auto cc-page-enter flex items-center justify-between gap-3 rounded-xl border border-[var(--line)] bg-[var(--surface-raised)] px-4 py-3 text-sm text-[var(--paper)] shadow-[var(--shadow-2)]"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                {iconMap[toast.type] || iconMap.info}
                <span className="truncate">{toast.message}</span>
              </div>
              <button
                type="button"
                aria-label="Dismiss notification"
                onClick={() => dismissToast(toast.id)}
                className="rounded p-1 text-[var(--muted)] hover:text-[var(--paper)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside ToastProvider');
  return ctx;
}
