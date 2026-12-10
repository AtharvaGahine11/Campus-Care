import { AlertCircle, AlertTriangle, CheckCircle2, Clock, Inbox, Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import api, { getApiErrorMessage } from '../api/client';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { PriorityBadge } from '../components/ui/Badge';
import { SkeletonCard, SkeletonTable } from '../components/ui/Skeleton';
import { StatCard } from '../components/ui/StatCard';
import { StatusStamp } from '../components/ui/StatusStamp';

const STATUS_COLOR_MAP = {
  Submitted: '#7FB8FF',
  'Under Review': '#F5B841',
  'In Progress': '#FF7A3D',
  Resolved: '#9CC9A4',
  Rejected: '#FF5C6C',
};

export function AdminDashboardPage() {
  const [stats, setStats] = useState({ total: 0, pending: 0, inProgress: 0, resolved: 0, urgent: 0 });
  const [categoryData, setCategoryData] = useState([]);
  const [statusData, setStatusData] = useState([]);
  const [recentComplaints, setRecentComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    api
      .get('/dashboard/admin')
      .then((res) => {
        if (!cancelled) {
          setStats(res.data.stats || { total: 0, pending: 0, inProgress: 0, resolved: 0, urgent: 0 });
          setCategoryData(
            (res.data.categoryDistribution || []).map((d) => ({
              name: d.category.split(' ')[0],
              fullName: d.category,
              count: d.count,
            }))
          );
          setStatusData(
            (res.data.statusDistribution || []).map((d) => ({
              name: d.status,
              value: d.count,
            }))
          );
          setRecentComplaints(res.data.recentComplaints || []);
        }
      })
      .catch((err) => {
        if (!cancelled) setError(getApiErrorMessage(err, 'Failed to load admin dashboard.'));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const highPriority = recentComplaints.filter(
    (c) => c.priority === 'Urgent' || c.priority === 'High'
  );

  return (
    <DashboardLayout
      title="Admin Control Room"
      subtitle="Campus-wide complaint triage, urgency metrics, and status distribution"
      breadcrumb="ADMIN / CONTROL ROOM"
      role="admin"
    >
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
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <StatCard title="Total" value={stats.total} icon={Inbox} accent="sky" testId="admin-stat-total" />
          <StatCard title="Pending" value={stats.pending} icon={Clock} accent="amber" testId="admin-stat-pending" />
          <StatCard title="In Progress" value={stats.inProgress} icon={Loader2} accent="ember" testId="admin-stat-in-progress" />
          <StatCard title="Resolved" value={stats.resolved} icon={CheckCircle2} accent="sage" testId="admin-stat-resolved" />
          <StatCard title="High / Urgent" value={stats.urgent} icon={AlertTriangle} accent="rose" testId="admin-stat-urgent" />
        </div>
      )}

      {/* Charts */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-6">
          <h2 className="font-display text-lg font-semibold text-[var(--paper)]">
            Complaints by Category
          </h2>
          <p className="mt-0.5 text-xs text-[var(--paper-dim)]">Distribution across campus departments</p>
          <div className="mt-6 h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#7C8A83" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis allowDecimals={false} stroke="#7C8A83" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                  cursor={{ fill: 'rgba(255, 122, 61, 0.08)' }}
                  contentStyle={{
                    backgroundColor: '#1B2521',
                    borderColor: 'rgba(244,239,228,0.12)',
                    borderRadius: '8px',
                    color: '#F4EFE4',
                  }}
                />
                <Bar dataKey="count" fill="#FF7A3D" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <details className="mt-3 text-xs text-[var(--muted)]">
            <summary className="cursor-pointer hover:text-[var(--paper)]">Accessible data summary</summary>
            <ul className="mt-2 space-y-1">
              {categoryData.map((d) => (
                <li key={d.fullName}>
                  {d.fullName}: {d.count}
                </li>
              ))}
            </ul>
          </details>
        </div>

        <div className="rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-6">
          <h2 className="font-display text-lg font-semibold text-[var(--paper)]">
            Status Distribution
          </h2>
          <p className="mt-0.5 text-xs text-[var(--paper-dim)]">Tickets across ledger stages</p>
          <div className="mt-6 h-60">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={84}
                  paddingAngle={4}
                >
                  {statusData.map((entry) => (
                    <Cell key={entry.name} fill={STATUS_COLOR_MAP[entry.name] || '#7FB8FF'} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1B2521',
                    borderColor: 'rgba(244,239,228,0.12)',
                    borderRadius: '8px',
                    color: '#F4EFE4',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <details className="mt-3 text-xs text-[var(--muted)]">
            <summary className="cursor-pointer hover:text-[var(--paper)]">Accessible data summary</summary>
            <ul className="mt-2 space-y-1">
              {statusData.map((d) => (
                <li key={d.name}>
                  {d.name}: {d.value}
                </li>
              ))}
            </ul>
          </details>
        </div>
      </div>

      {/* High-Priority + Recent Submissions */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-5">
          <h2 className="font-display text-lg font-semibold text-[var(--paper)]">High-Priority Issues</h2>
          <p className="mt-0.5 text-xs text-[var(--paper-dim)]">Urgent &amp; high-priority tickets</p>
          <div className="mt-4 space-y-3">
            {highPriority.length === 0 ? (
              <p className="text-xs text-[var(--muted)]">No high-priority tickets in recent submissions.</p>
            ) : (
              highPriority.map((item) => (
                <div
                  key={item._id}
                  className="rounded-[10px] border border-[var(--line)] bg-[var(--ink-2)] p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-code text-xs text-[var(--ember)]">{item.complaintId}</span>
                    <PriorityBadge priority={item.priority} />
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-[var(--paper)]">{item.title}</p>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="rounded-[14px] border border-[var(--line)] bg-[var(--surface)] overflow-hidden lg:col-span-2">
          <div className="flex items-center justify-between border-b border-[var(--line)] p-5">
            <div>
              <h2 className="font-display text-lg font-semibold text-[var(--paper)]">Recent Submissions</h2>
              <p className="mt-0.5 text-xs text-[var(--paper-dim)]">Latest tickets requiring review</p>
            </div>
            <Link
              to="/admin/complaints"
              className="rounded-[8px] bg-[var(--ember)] px-3.5 py-1.5 text-xs font-semibold text-[#0E1210] hover:bg-[var(--ember-hover)]"
            >
              Manage all →
            </Link>
          </div>

          {loading ? (
            <SkeletonTable rows={4} />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[var(--line)] bg-[var(--ink-2)] text-[11px] uppercase tracking-wider text-[var(--muted)]">
                  <tr>
                    <th scope="col" className="px-5 py-3 font-medium">ID</th>
                    <th scope="col" className="px-5 py-3 font-medium">Title</th>
                    <th scope="col" className="px-5 py-3 font-medium">Priority</th>
                    <th scope="col" className="px-5 py-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--line)]">
                  {recentComplaints.map((item) => (
                    <tr key={item._id} className="hover:bg-[var(--surface-raised)]/45">
                      <td className="px-5 py-3.5 font-mono-code text-xs text-[var(--ember)]">{item.complaintId}</td>
                      <td className="px-5 py-3.5 font-medium text-[var(--paper)]">{item.title}</td>
                      <td className="px-5 py-3.5">
                        <PriorityBadge priority={item.priority} />
                      </td>
                      <td className="px-5 py-3.5">
                        <StatusStamp status={item.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
