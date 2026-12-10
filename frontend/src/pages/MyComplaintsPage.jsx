import { AlertCircle, ChevronLeft, ChevronRight, FilePlus2, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api, { getApiErrorMessage } from '../api/client';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { CareBot } from '../components/ui/CareBot';
import { ComplaintTicket } from '../components/ui/ComplaintTicket';
import { SkeletonTable } from '../components/ui/Skeleton';
import { COMPLAINT_CATEGORIES, COMPLAINT_STATUSES } from '../constants/complaints';

const PAGE_SIZE = 6;

export function MyComplaintsPage() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [page, setPage] = useState(1);

  const navigate = useNavigate();

  const loadComplaints = () => {
    setLoading(true);
    setError('');
    api
      .get('/complaints')
      .then((res) => {
        setComplaints(res.data.complaints || []);
      })
      .catch((err) => {
        setError(getApiErrorMessage(err, 'Failed to load complaints.'));
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    loadComplaints();
  }, []);

  const filtered = useMemo(() => {
    return complaints.filter((item) => {
      const matchesSearch =
        !search.trim() ||
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.complaintId.toLowerCase().includes(search.toLowerCase());
      const matchesCat = categoryFilter === 'All' || item.category === categoryFilter;
      const matchesStatus = statusFilter === 'All' || item.status === statusFilter;
      return matchesSearch && matchesCat && matchesStatus;
    });
  }, [complaints, search, categoryFilter, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const clearFilters = () => {
    setSearch('');
    setCategoryFilter('All');
    setStatusFilter('All');
    setPage(1);
  };

  return (
    <DashboardLayout
      title="My Complaints"
      subtitle="Search, filter, and track every ticket you have submitted"
      breadcrumb="STUDENT / MY COMPLAINTS"
      role="student"
    >
      {/* Filters */}
      <div className="mb-6 flex flex-col gap-3 rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-4 sm:flex-row sm:items-center sm:justify-between">
        <search className="flex flex-1 flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
            <input
              type="search"
              data-testid="search-complaints"
              aria-label="Search complaints"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search by title or ticket ID..."
              className="w-full min-h-[44px] rounded-[8px] border border-[var(--line)] bg-[var(--ink)] py-2 pl-9 pr-3 text-sm text-[var(--paper)] placeholder-[var(--muted)] focus:border-[var(--ember)] focus:outline-none"
            />
          </div>

          <select
            data-testid="filter-category"
            aria-label="Filter by category"
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setPage(1);
            }}
            className="min-h-[44px] rounded-[8px] border border-[var(--line)] bg-[var(--ink)] px-3 py-2 text-sm text-[var(--paper)] focus:border-[var(--ember)] focus:outline-none"
          >
            <option value="All">All Categories</option>
            {COMPLAINT_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            data-testid="filter-status"
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            className="min-h-[44px] rounded-[8px] border border-[var(--line)] bg-[var(--ink)] px-3 py-2 text-sm text-[var(--paper)] focus:border-[var(--ember)] focus:outline-none"
          >
            <option value="All">All Statuses</option>
            {COMPLAINT_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </search>

        <Link
          to="/student/submit"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[8px] bg-[var(--ember)] px-4 py-2 text-sm font-semibold text-[#0E1210] hover:bg-[var(--ember-hover)]"
        >
          <FilePlus2 className="h-4 w-4" aria-hidden="true" />
          <span>New Complaint</span>
        </Link>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-6 rounded-[14px] border border-[var(--rose)]/40 bg-[var(--rose)]/10 p-4 text-sm text-[var(--rose)]"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Something went wrong. Please try again in a moment.</span>
            </div>
            <button
              type="button"
              onClick={loadComplaints}
              className="rounded-[8px] border border-[var(--rose)]/40 px-3 py-1 text-xs font-semibold"
            >
              Retry
            </button>
          </div>
          <details className="mt-2 text-xs">
            <summary className="cursor-pointer">Error details</summary>
            <p className="mt-1 font-mono-code">{error}</p>
          </details>
        </div>
      )}

      {loading ? (
        <div className="rounded-[14px] border border-[var(--line)] bg-[var(--surface)]">
          <SkeletonTable rows={4} />
        </div>
      ) : complaints.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-[14px] border border-[var(--line)] bg-[var(--surface)] px-6 py-16 text-center">
          <CareBot size={60} mood="happy" trackCursor />
          <h2 className="mt-4 font-display text-xl font-semibold text-[var(--paper)]">
            All quiet for now!
          </h2>
          <p className="mt-1 text-sm text-[var(--paper-dim)]">
            Your submitted complaints will appear here.
          </p>
          <Link
            to="/student/submit"
            className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-[8px] bg-[var(--ember)] px-4 py-2 text-sm font-semibold text-[#0E1210]"
          >
            <FilePlus2 className="h-4 w-4" aria-hidden="true" />
            <span>Submit Complaint</span>
          </Link>
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-[14px] border border-[var(--line)] bg-[var(--surface)] px-6 py-14 text-center">
          <CareBot size={54} mood="happy" trackCursor />
          <h2 className="mt-4 font-display text-lg font-semibold text-[var(--paper)]">
            No matching complaints.
          </h2>
          <p className="mt-1 text-sm text-[var(--paper-dim)]">
            Try a different search or clear the filters.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-4 min-h-[44px] rounded-[8px] border border-[var(--line)] bg-[var(--ink-2)] px-4 py-2 text-sm font-medium text-[var(--paper)] hover:border-[var(--ember)]"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="space-y-3" data-testid="complaints-list">
          {paginated.map((item) => (
            <ComplaintTicket
              key={item._id}
              complaint={item}
              testId="complaint-row"
              onClick={() => navigate(`/student/complaints/${item._id}`)}
            />
          ))}

          {totalPages > 1 && (
            <div className="flex items-center justify-between pt-3 text-xs text-[var(--paper-dim)]">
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
    </DashboardLayout>
  );
}
