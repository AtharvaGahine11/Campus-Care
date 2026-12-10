import { AlertCircle, ArrowLeft, CheckCircle2, Circle, MessageSquare } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api, { getApiErrorMessage } from '../api/client';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { ComplaintTicket } from '../components/ui/ComplaintTicket';
import { SkeletonCard } from '../components/ui/Skeleton';
import { STATUS_EXPLANATIONS } from '../constants/complaints';

const TRACKING_STAGES = ['Submitted', 'Under Review', 'In Progress', 'Resolved'];

export function ComplaintDetailsPage({ role = 'student' }) {
  const { id } = useParams();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);

  const backPath = role === 'admin' ? '/admin/complaints' : '/student/complaints';

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(100);
      } else {
        setScrollProgress(Math.min(100, Math.round((window.scrollY / docHeight) * 100)));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    let cancelled = false;
    api
      .get(`/complaints/${id}`)
      .then((res) => {
        if (!cancelled) setComplaint(res.data.complaint);
      })
      .catch((err) => {
        if (!cancelled) setError(getApiErrorMessage(err, 'Unable to load complaint details.'));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  const recordedByStatus = new Map(
    (complaint?.statusHistory || []).map((entry) => [entry.status, entry])
  );

  return (
    <DashboardLayout
      title={complaint ? `Ticket ${complaint.complaintId}` : 'Complaint Tracking'}
      subtitle="Live ledger timeline and administrative remarks"
      breadcrumb={`${role.toUpperCase()} / TRACKING`}
      role={role}
    >
      {/* Thin Ember Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 z-50 h-[2px] bg-[var(--ember)] transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="mb-5">
        <Link
          to={backPath}
          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--paper-dim)] hover:text-[var(--paper)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to my complaints</span>
        </Link>
      </div>

      {loading ? (
        <div className="space-y-4">
          <SkeletonCard />
          <SkeletonCard />
        </div>
      ) : error || !complaint ? (
        <div
          role="alert"
          className="rounded-[14px] border border-[var(--rose)]/40 bg-[var(--rose)]/10 p-4 text-sm text-[var(--rose)]"
        >
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{error || 'Complaint not found.'}</span>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Large Perforated Ticket */}
          <ComplaintTicket complaint={complaint} variant="full" testId="complaint-detail-ticket" />

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Vertical Timeline */}
            <div className="rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-6 lg:col-span-2">
              <h2 className="font-display text-xl font-semibold text-[var(--paper)]">
                Resolution Timeline
              </h2>
              <p className="mt-1 text-xs text-[var(--paper-dim)]">
                Stages are marked complete only when confirmed by the backend ledger.
              </p>

              <ol className="mt-6 space-y-6 border-l-2 border-[var(--line)] pl-6">
                {TRACKING_STAGES.map((stage) => {
                  const event = recordedByStatus.get(stage);
                  const isCompleted = Boolean(event);
                  const isCurrent = complaint.status === stage;

                  return (
                    <li key={stage} className="relative">
                      <span className="absolute -left-[35px] top-0.5 rounded-full bg-[var(--surface)] p-0.5">
                        {isCompleted ? (
                          <CheckCircle2
                            className={`h-5 w-5 ${
                              isCurrent ? 'text-[var(--ember)]' : 'text-[var(--sage)]'
                            }`}
                            aria-hidden="true"
                          />
                        ) : (
                          <Circle className="h-5 w-5 text-[var(--muted)]/40" aria-hidden="true" />
                        )}
                      </span>

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3
                          className={`font-display text-base font-semibold ${
                            isCompleted ? 'text-[var(--paper)]' : 'text-[var(--muted)]'
                          }`}
                        >
                          {stage === 'Submitted' ? 'Complaint Submitted' : stage}
                        </h3>
                        {event?.updatedAt ? (
                          <span className="font-mono-code text-xs text-[var(--muted)]">
                            {new Date(event.updatedAt).toLocaleString()}
                          </span>
                        ) : (
                          <span className="font-mono-code text-xs text-[var(--muted)]">
                            Not yet reached.
                          </span>
                        )}
                      </div>

                      <p className="mt-1 text-xs text-[var(--paper-dim)]">
                        {STATUS_EXPLANATIONS[stage]}
                      </p>

                      {event?.note && (
                        <p className="mt-1.5 rounded-[8px] border border-[var(--line)] bg-[var(--ink-2)] px-3 py-2 text-xs text-[var(--paper)]">
                          {event.note}
                        </p>
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Admin Remarks */}
            <div className="rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-6">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-[var(--ember)]" aria-hidden="true" />
                <h2 className="font-display text-lg font-semibold text-[var(--paper)]">
                  Administrative Remarks
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[var(--paper-dim)]">
                {complaint.adminRemarks
                  ? complaint.adminRemarks
                  : 'No administrative remarks have been recorded yet.'}
              </p>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
