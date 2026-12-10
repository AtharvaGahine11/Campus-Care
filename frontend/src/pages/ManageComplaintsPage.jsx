import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Save,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import api, { getApiErrorMessage } from '../api/client';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { PriorityBadge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { CareBot } from '../components/ui/CareBot';
import { ComplaintTicket } from '../components/ui/ComplaintTicket';
import { Drawer } from '../components/ui/Drawer';
import { SkeletonTable } from '../components/ui/Skeleton';
import { StatusStamp } from '../components/ui/StatusStamp';
import {
  COMPLAINT_CATEGORIES,
  COMPLAINT_PRIORITIES,
  COMPLAINT_STATUSES,
} from '../constants/complaints';
import { useToast } from '../context/ToastContext';

const PAGE_SIZE = 8;

export function ManageComplaintsPage() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('newest');
  const [page, setPage] = useState(1);

  const [selectedId, setSelectedId] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const selectedComplaint = complaints.find((c) => c._id === selectedId) || null;

  const [editStatus, setEditStatus] = useState('Submitted');
  const [editPriority, setEditPriority] = useState('Medium');
  const [editRemarks, setEditRemarks] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');
  const [saveError, setSaveError] = useState('');

  const { showToast } = useToast();

  useEffect(() => {
    let cancelled = false;
    api
      .get('/complaints')
      .then((res) => {
        if (!cancelled) setComplaints(res.data.complaints || []);
      })
      .catch((err) => {
        if (!cancelled) setError(getApiErrorMessage(err, 'Failed to load complaints.'));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleSelect = (item) => {
    setSelectedId(item._id);
    setEditStatus(item.status);
    setEditPriority(item.priority);
    setEditRemarks(item.adminRemarks || '');
    setSaveMessage('');
    setSaveError('');
    setDrawerOpen(true);
  };

  const handleSaveUpdate = async (e) => {
    e.preventDefault();
    if (!selectedComplaint) return;

    const prevStatus = selectedComplaint.status;
    const prevPriority = selectedComplaint.priority;
    const prevRemarks = selectedComplaint.adminRemarks || '';

    setSaving(true);
    setSaveMessage('');
    setSaveError('');

    try {
      const res = await api.patch(`/complaints/${selectedComplaint._id}/status`, {
        status: editStatus,
        priority: editPriority,
        adminRemarks: editRemarks,
      });

      const updated = res.data.complaint;
      setComplaints((prev) =>
        prev.map((item) => (item._id === updated._id ? updated : item))
      );
      setSaveMessage(`Updated ${updated.complaintId} to "${updated.status}".`);
      showToast(`Ticket ${updated.complaintId} updated to ${updated.status}.`, 'success');
    } catch (err) {
      // Revert controls back to previous confirmed backend state on failure
      setEditStatus(prevStatus);
      setEditPriority(prevPriority);
      setEditRemarks(prevRemarks);
      const msg = getApiErrorMessage(err, 'Failed to update complaint status.');
      setSaveError(msg);
      showToast(msg, 'error');
    } finally {
      setSaving(false);
    }
  };

  const filtered = useMemo(() => {
    const list = complaints.filter((item) => {
      const matchesSearch =
        !search.trim() ||
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.complaintId.toLowerCase().includes(search.toLowerCase());
      const matchesCat = categoryFilter === 'All' || item.category === categoryFilter;
      const matchesStatus = statusFilter === 'All' || item.status === statusFilter;
      return matchesSearch && matchesCat && matchesStatus;
    });

    return [...list].sort((a, b) =>
      sortOrder === 'newest'
        ? new Date(b.createdAt) - new Date(a.createdAt)
        : new Date(a.createdAt) - new Date(b.createdAt)
    );
  }, [complaints, search, categoryFilter, statusFilter, sortOrder]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <DashboardLayout
      title="Manage Complaints"
      subtitle="Review student tickets, update status stamps, and add official remarks"
      breadcrumb="ADMIN / MANAGE COMPLAINTS"
      role="admin"
    >
      {/* Filters */}
      <search className="mb-6 flex flex-col gap-3 rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
          <input
            type="search"
            data-testid="admin-search-complaints"
            aria-label="Search all complaints"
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
          data-testid="admin-filter-category"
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
          data-testid="admin-filter-status"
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
        <select
          aria-label="Sort order"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="min-h-[44px] rounded-[8px] border border-[var(--line)] bg-[var(--ink)] px-3 py-2 text-sm text-[var(--paper)] focus:border-[var(--ember)] focus:outline-none"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
        </select>
      </search>

      {error && (
        <div
          role="alert"
          className="mb-6 flex items-center gap-2.5 rounded-[14px] border border-[var(--rose)]/40 bg-[var(--rose)]/10 px-4 py-3 text-sm text-[var(--rose)]"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div className="rounded-[14px] border border-[var(--line)] bg-[var(--surface)]">
          <SkeletonTable rows={5} />
        </div>
      ) : paginated.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-[14px] border border-[var(--line)] bg-[var(--surface)] px-6 py-14 text-center">
          <CareBot size={54} mood="happy" trackCursor />
          <p className="mt-3 font-display text-lg font-semibold text-[var(--paper)]">
            No matching complaints.
          </p>
          <p className="mt-1 text-sm text-[var(--paper-dim)]">
            Try a different search or clear the filters.
          </p>
        </div>
      ) : (
        <>
          {/* Desktop Table (>= 768px) */}
          <div className="hidden md:block rounded-[14px] border border-[var(--line)] bg-[var(--surface)] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm" data-testid="complaints-list">
                <thead className="border-b border-[var(--line)] bg-[var(--ink-2)] text-[11px] uppercase tracking-wider text-[var(--muted)]">
                  <tr>
                    <th scope="col" className="px-5 py-3.5 font-medium">ID</th>
                    <th scope="col" className="px-5 py-3.5 font-medium">Title</th>
                    <th scope="col" className="px-5 py-3.5 font-medium">Student</th>
                    <th scope="col" className="px-5 py-3.5 font-medium">Priority</th>
                    <th scope="col" className="px-5 py-3.5 font-medium">Status</th>
                    <th scope="col" className="px-5 py-3.5 text-right font-medium">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--line)]">
                  {paginated.map((item) => (
                    <tr
                      key={item._id}
                      data-testid="complaint-row"
                      onClick={() => handleSelect(item)}
                      className="cursor-pointer hover:bg-[var(--surface-raised)]/45 transition-colors"
                    >
                      <td className="px-5 py-4 font-mono-code text-xs text-[var(--ember)]">
                        {item.complaintId}
                      </td>
                      <td className="px-5 py-4">
                        <p className="font-medium text-[var(--paper)]">{item.title}</p>
                        <p className="text-xs text-[var(--muted)]">{item.category}</p>
                      </td>
                      <td className="px-5 py-4 text-xs text-[var(--paper-dim)]">
                        {item.submittedBy?.name || 'Student'}
                      </td>
                      <td className="px-5 py-4">
                        <PriorityBadge priority={item.priority} />
                      </td>
                      <td className="px-5 py-4">
                        <StatusStamp status={item.status} />
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelect(item);
                          }}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[8px] border border-[var(--line)] bg-[var(--ink)] px-3 py-1.5 text-xs font-medium text-[var(--paper)] hover:border-[var(--ember)]"
                        >
                          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Manage</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Cards (< 768px) */}
          <div className="space-y-3 md:hidden">
            {paginated.map((item) => (
              <ComplaintTicket
                key={item._id}
                complaint={item}
                onClick={() => handleSelect(item)}
              />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="mt-4 flex items-center justify-between text-xs text-[var(--paper-dim)]">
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
        </>
      )}

      {/* Slide-Over Detail Drawer */}
      <Drawer
        open={drawerOpen && Boolean(selectedComplaint)}
        onClose={() => setDrawerOpen(false)}
        title={selectedComplaint?.title || 'Manage Ticket'}
        subtitle={selectedComplaint?.complaintId}
        ariaLabel="Complaint Management Drawer"
      >
        {selectedComplaint && (
          <div className="space-y-5">
            <p className="text-sm leading-relaxed text-[var(--paper-dim)]">
              {selectedComplaint.description}
            </p>

            {saveError && (
              <div
                role="alert"
                className="flex items-center gap-2 rounded-[8px] border border-[var(--rose)]/40 bg-[var(--rose)]/10 px-3 py-2 text-xs text-[var(--rose)]"
              >
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{saveError}</span>
              </div>
            )}

            {saveMessage && (
              <div
                role="status"
                data-testid="admin-update-success"
                className="flex items-center gap-2 rounded-[8px] border border-[var(--sage)]/40 bg-[var(--sage)]/12 px-3 py-2 text-xs text-[var(--sage)]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{saveMessage}</span>
              </div>
            )}

            <form onSubmit={handleSaveUpdate} className="space-y-4">
              <div>
                <label htmlFor="admin-status" className="block text-xs font-medium text-[var(--paper-dim)]">
                  Complaint Status
                </label>
                <select
                  id="admin-status"
                  data-testid="admin-status-update"
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value)}
                  className="mt-1.5 w-full min-h-[44px] rounded-[8px] border border-[var(--line)] bg-[var(--ink)] px-3 py-2 text-sm text-[var(--paper)] focus:border-[var(--ember)] focus:outline-none"
                >
                  {COMPLAINT_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="admin-priority" className="block text-xs font-medium text-[var(--paper-dim)]">
                  Priority
                </label>
                <select
                  id="admin-priority"
                  data-testid="admin-priority-select"
                  value={editPriority}
                  onChange={(e) => setEditPriority(e.target.value)}
                  className="mt-1.5 w-full min-h-[44px] rounded-[8px] border border-[var(--line)] bg-[var(--ink)] px-3 py-2 text-sm text-[var(--paper)] focus:border-[var(--ember)] focus:outline-none"
                >
                  {COMPLAINT_PRIORITIES.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="admin-remarks" className="block text-xs font-medium text-[var(--paper-dim)]">
                  Administrative Remarks
                </label>
                <textarea
                  id="admin-remarks"
                  rows={4}
                  data-testid="admin-remarks-input"
                  value={editRemarks}
                  onChange={(e) => setEditRemarks(e.target.value)}
                  placeholder="Add official notes or resolution updates..."
                  className="mt-1.5 w-full rounded-[8px] border border-[var(--line)] bg-[var(--ink)] px-3 py-2.5 text-sm text-[var(--paper)] placeholder-[var(--muted)] focus:border-[var(--ember)] focus:outline-none"
                />
              </div>

              <Button type="submit" loading={saving} data-testid="admin-save-btn" className="w-full">
                <Save className="h-4 w-4" aria-hidden="true" />
                <span>{saving ? 'Saving...' : 'Save Changes'}</span>
              </Button>
            </form>
          </div>
        )}
      </Drawer>
    </DashboardLayout>
  );
}
