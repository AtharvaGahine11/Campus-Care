import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  FilePlus2,
  Inbox,
  Loader2,
  Search,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api, { getApiErrorMessage } from '../api/client';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { CareBot } from '../components/ui/CareBot';
import { ComplaintTicket } from '../components/ui/ComplaintTicket';
import { GlowCard } from '../components/ui/GlowCard';
import { SkeletonCard, SkeletonTable } from '../components/ui/Skeleton';
import { StatCard } from '../components/ui/StatCard';
import { COMPLAINT_STATUSES } from '../constants/complaints';
import { useAuth } from '../context/AuthContext';

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

const PAGE_SIZE = 5;

export function StudentDashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [stats, setStats] = useState({ total: 0, pending: 0, inProgress: 0, resolved: 0 });
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [page, setPage] = useState(1);

  const loadDashboard = () => {
    setLoading(true);
    setError('');
    api
      .get('/dashboard/student')
      .then((res) => {
        setStats(res.data.stats || { total: 0, pending: 0, inProgress: 0, resolved: 0 });
        setComplaints(res.data.recentComplaints || []);
      })
      .catch((err) => {
        setError(getApiErrorMessage(err, 'Unable to load dashboard data.'));
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const filtered = useMemo(() => {
    return complaints.filter((item) => {
      const matchesSearch =
        !search.trim() ||
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.complaintId.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === 'All' || item.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [complaints, search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const recentActivity = useMemo(() => {
    return complaints
      .flatMap((c) =>
        (c.statusHistory || []).map((h) => ({
          complaintId: c.complaintId,
          title: c.title,
          status: h.status,
          updatedAt: h.updatedAt,
        }))
      )
      .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
      .slice(0, 4);
  }, [complaints]);

  const greeting = getGreeting();

  return (
    <DashboardLayout
      title="Student Ledger"
      breadcrumb="STUDENT / DASHBOARD"
      role="student"
    >
      {/* Welcome Banner */}
      <GlowCard className="mb-6 p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 data-testid="welcome-message" className="font-display text-2xl font-semibold text-[var(--paper)] sm:text-3xl">
              {greeting}, <em className="italic text-[var(--ember)]">{user?.name || 'Student'}</em>.
            </h2>
            <p className="mt-1.5 text-sm text-[var(--paper-dim)]">
              Your voice matters. Here&apos;s what&apos;s happening with your requests.
            </p>
          </div>
          <Link
            to="/student/submit"
            data-testid="quick-submit-complaint"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-[8px] bg-[var(--ember)] px-5 py-2.5 text-sm font-semibold text-[#0E1210] shadow-[var(--shadow-1)] transition-all hover:bg-[var(--ember-hover)] active:scale-[0.98]"
          >
            <FilePlus2 className="h-4 w-4" aria-hidden="true" />
            <span>Submit New Complaint</span>
          </Link>
        </div>
      </GlowCard>

      {error && (
        <div
          role="alert"
          className="mb-6 rounded-[14px] border border-[var(--rose)]/40 bg-[var(--rose)]/10 p-4 text-sm text-[var(--rose)]"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="font-medium">Something went wrong. Please try again in a moment.</span>
            </div>
            <button
              type="button"
              onClick={loadDashboard}
              className="rounded-[8px] border border-[var(--rose)]/40 px-3 py-1 text-xs font-semibold hover:bg-[var(--rose)]/15"
            >
              Retry
            </button>
          </div>
          <details className="mt-2 text-xs opacity-90">
            <summary className="cursor-pointer">Error details</summary>
            <p className="mt-1 font-mono-code">{error}</p>
          </details>
        </div>
      )}

      {/* KPI Cards */}
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard title="Total Complaints" value={stats.total} icon={Inbox} accent="sky" testId="stat-total" />
          <StatCard title="Pending" value={stats.pending} icon={Clock} accent="amber" testId="stat-pending" />
          <StatCard title="In Progress" value={stats.inProgress} icon={Loader2} accent="ember" testId="stat-in-progress" />
          <StatCard title="Resolved" value={stats.resolved} icon={CheckCircle2} accent="sage" testId="stat-resolved" />
        </div>
      )}

      {/* Recent Complaints Tickets */}
      <div className="mt-8 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-display text-xl font-semibold text-[var(--paper)]">Recent Tickets</h3>
            <p className="text-xs text-[var(--paper-dim)]">Click any ticket to open its tracking timeline</p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
              <input
                type="search"
                aria-label="Search recent complaints"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search tickets..."
                className="min-h-[44px] w-44 rounded-[8px] border border-[var(--line)] bg-[var(--surface)] py-2 pl-9 pr-3 text-sm text-[var(--paper)] placeholder-[var(--muted)] focus:border-[var(--ember)] focus:outline-none sm:w-56"
              />
            </div>
            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className="min-h-[44px] rounded-[8px] border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--paper)] focus:border-[var(--ember)] focus:outline-none"
            >
              <option value="All">All Statuses</option>
              {COMPLAINT_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        {loading ? (
          <SkeletonTable rows={3} />
        ) : paginated.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-[14px] border border-[var(--line)] bg-[var(--surface)] px-6 py-14 text-center">
            <CareBot size={56} mood="happy" trackCursor />
            <h4 className="mt-4 font-display text-lg font-semibold text-[var(--paper)]">
              All quiet for now!
            </h4>
            <p className="mt-1 text-sm text-[var(--paper-dim)]">
              Your submitted complaints will appear here.
            </p>
            <Link
              to="/student/submit"
              className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-[8px] bg-[var(--ember)] px-4 py-2 text-sm font-semibold text-[#0E1210] hover:bg-[var(--ember-hover)]"
            >
              <FilePlus2 className="h-4 w-4" aria-hidden="true" />
              <span>Submit Complaint</span>
            </Link>
          </div>
        ) : (
          <div className="space-y-3" data-testid="complaints-list">
            {paginated.map((item) => (
              <ComplaintTicket
                key={item._id}
                complaint={item}
                onClick={() => navigate(`/student/complaints/${item._id}`)}
              />
            ))}

            {totalPages > 1 && (
              <div className="flex items-center justify-between pt-2 text-xs text-[var(--paper-dim)]">
                <span>
                  Page {page} of {totalPages}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={page === 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    aria-label="Previous page"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-[var(--line)] bg-[var(--surface)] disabled:opacity-40"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    disabled={page === totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    aria-label="Next page"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-[var(--line)] bg-[var(--surface)] disabled:opacity-40"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Real Activity Strip (only shown when real history exists) */}
      {recentActivity.length > 0 && (
        <section className="mt-8 rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-5">
          <h3 className="font-display text-base font-semibold text-[var(--paper)]">
            Recent Ledger Activity
          </h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {recentActivity.map((act, idx) => (
              <div key={idx} className="rounded-[10px] border border-[var(--line)] bg-[var(--ink-2)] p-3">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-mono-code text-[var(--ember)]">{act.complaintId}</span>
                  <span className="text-[var(--muted)]">{new Date(act.updatedAt).toLocaleDateString()}</span>
                </div>
                <p className="mt-1 text-xs font-semibold text-[var(--paper)]">{act.status}</p>
                <p className="mt-0.5 truncate text-xs text-[var(--paper-dim)]">{act.title}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </DashboardLayout>
  );
}
