import { STATUS_STYLES } from '../../constants/complaints';

/**
 * StatusStamp — Rotated -4deg rubber-stamp badge with press-in animation.
 */
export function StatusStamp({ status, className = '' }) {
  const style = STATUS_STYLES[status] || STATUS_STYLES.Submitted;

  return (
    <span
      key={status}
      data-testid="complaint-status"
      className={`cc-stamp inline-flex items-center justify-center rounded-[6px] border-2 px-2.5 py-0.5 font-display text-[11px] font-bold uppercase tracking-widest select-none ${style} ${className}`}
    >
      {status}
    </span>
  );
}
