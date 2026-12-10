import { PRIORITY_STYLES, STATUS_STYLES } from '../../constants/complaints';

export function StatusBadge({ status }) {
  const style = STATUS_STYLES[status] || STATUS_STYLES.Submitted;
  return (
    <span
      data-testid="complaint-status"
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${style}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {status}
    </span>
  );
}

export function PriorityBadge({ priority }) {
  const style = PRIORITY_STYLES[priority] || PRIORITY_STYLES.Medium;
  return (
    <span
      data-testid="complaint-priority-badge"
      className={`inline-flex items-center rounded-[6px] border px-2 py-0.5 text-xs font-medium ${style}`}
    >
      {priority}
    </span>
  );
}
