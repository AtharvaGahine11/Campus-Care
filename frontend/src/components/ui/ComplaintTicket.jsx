import { Calendar, Tag } from 'lucide-react';
import { PriorityBadge } from './Badge';
import { StatusStamp } from './StatusStamp';

function TicketBarcode() {
  const bars = [2, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2];
  return (
    <div className="flex h-6 items-end gap-[2px] opacity-45" aria-hidden="true">
      {bars.map((w, idx) => (
        <span
          key={idx}
          className="h-full bg-[var(--paper)]"
          style={{ width: `${w}px` }}
        />
      ))}
    </div>
  );
}

/**
 * ComplaintTicket — Perforated ledger ticket with left ID stub and right body.
 */
export function ComplaintTicket({
  complaint,
  variant = 'compact',
  onClick,
  actionSlot,
  testId = 'complaint-row',
}) {
  const formattedDate = complaint.createdAt
    ? new Date(complaint.createdAt).toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : '';

  return (
    <article
      data-testid={testId}
      onClick={onClick}
      className={`cc-ticket grid grid-cols-1 sm:grid-cols-[175px_1fr] ${
        onClick ? 'cursor-pointer' : ''
      }`}
    >
      {/* Left Stub */}
      <div className="cc-ticket-perforation flex flex-row items-center justify-between gap-3 bg-[var(--ink-2)]/65 px-4 py-3.5 sm:flex-col sm:items-start sm:justify-between">
        <div>
          <span className="block text-[10px] uppercase tracking-widest text-[var(--muted)]">
            Ticket ID
          </span>
          <span className="font-mono-code text-xs font-semibold text-[var(--paper)]">
            {complaint.complaintId}
          </span>
        </div>
        <TicketBarcode />
      </div>

      {/* Right Body */}
      <div className="flex flex-col justify-between gap-3 p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <h3
              className={`font-display font-semibold text-[var(--paper)] ${
                variant === 'full' ? 'text-xl sm:text-2xl' : 'text-base'
              }`}
            >
              {complaint.title}
            </h3>
            <div className="mt-2 flex flex-wrap items-center gap-2.5 text-xs text-[var(--paper-dim)]">
              <span className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--line)] bg-[var(--ink-2)] px-2 py-0.5">
                <Tag className="h-3 w-3 text-[var(--ember)]" aria-hidden="true" />
                {complaint.category}
              </span>
              <PriorityBadge priority={complaint.priority} />
              {formattedDate && (
                <span className="inline-flex items-center gap-1 text-[var(--muted)]">
                  <Calendar className="h-3 w-3" aria-hidden="true" />
                  {formattedDate}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <StatusStamp status={complaint.status} />
            {actionSlot}
          </div>
        </div>

        {variant === 'full' && complaint.description && (
          <p className="border-t border-[var(--line)] pt-3 text-sm leading-relaxed text-[var(--paper-dim)]">
            {complaint.description}
          </p>
        )}
      </div>
    </article>
  );
}
