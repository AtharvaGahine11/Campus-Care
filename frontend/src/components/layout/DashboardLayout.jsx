import {
  Bell,
  ChevronDown,
  FilePlus2,
  FolderKanban,
  HelpCircle,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Sun,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { Logo } from '../brand/Logo';
import { CareBot } from '../ui/CareBot';
import { Modal } from '../ui/Modal';

function SidebarContent({
  role,
  navLinks,
  user,
  collapsed,
  onToggleCollapse,
  onLinkClick,
  onLogout,
  onOpenHelp,
  onOpenSettings,
}) {
  return (
    <div className="flex h-full flex-col justify-between border-r border-[var(--line)] bg-[var(--ink-2)] p-3.5 transition-all duration-200">
      <div>
        {/* Wordmark + Collapse Toggle */}
        <div className="flex items-center justify-between gap-2 px-1 py-1.5">
          <Logo
            variant={collapsed ? 'mark' : 'full'}
            size={collapsed ? 44 : 58}
            to={role === 'admin' ? '/admin/dashboard' : '/student/dashboard'}
          />

          {onToggleCollapse && (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="hidden h-9 w-9 items-center justify-center rounded-lg text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--paper)] lg:inline-flex"
            >
              {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
            </button>
          )}
        </div>

        {/* Navigation Links */}
        <nav aria-label="Sidebar Navigation" className="mt-6 space-y-1">
          {navLinks.map(({ to, label, icon: Icon, testId }) => (
            <NavLink
              key={to}
              to={to}
              data-testid={testId}
              title={collapsed ? label : undefined}
              onClick={onLinkClick}
              className={({ isActive }) =>
                `group relative flex min-h-[44px] items-center gap-3 rounded-[8px] px-3 py-2 text-sm font-medium transition-all duration-150 ${
                  collapsed ? 'justify-center px-2' : 'hover:translate-x-0.5'
                } ${
                  isActive
                    ? 'bg-[var(--surface)] text-[var(--paper)]'
                    : 'text-[var(--paper-dim)] hover:bg-[var(--surface)]/60 hover:text-[var(--paper)]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-[var(--ember)] transition-all duration-200"
                    />
                  )}
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? 'text-[var(--ember)]' : 'text-[var(--muted)] group-hover:text-[var(--paper)]'
                    }`}
                    aria-hidden="true"
                  />
                  {!collapsed && <span className="truncate">{label}</span>}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Utility Links */}
        <div className="mt-6 border-t border-[var(--line)] pt-4 space-y-1">
          <button
            type="button"
            onClick={onOpenHelp}
            title={collapsed ? 'Help & Support' : undefined}
            className={`flex min-h-[44px] w-full items-center gap-3 rounded-[8px] px-3 py-2 text-sm font-medium text-[var(--paper-dim)] transition-all duration-150 hover:bg-[var(--surface)]/60 hover:text-[var(--paper)] ${
              collapsed ? 'justify-center px-2' : 'hover:translate-x-0.5'
            }`}
          >
            <HelpCircle className="h-4 w-4 shrink-0 text-[var(--ember)]" aria-hidden="true" />
            {!collapsed && <span>Help &amp; Support</span>}
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            title={collapsed ? 'Settings' : undefined}
            className={`flex min-h-[44px] w-full items-center gap-3 rounded-[8px] px-3 py-2 text-sm font-medium text-[var(--paper-dim)] transition-all duration-150 hover:bg-[var(--surface)]/60 hover:text-[var(--paper)] ${
              collapsed ? 'justify-center px-2' : 'hover:translate-x-0.5'
            }`}
          >
            <Settings className="h-4 w-4 shrink-0 text-[var(--muted)]" aria-hidden="true" />
            {!collapsed && <span>Settings</span>}
          </button>
        </div>
      </div>

      {/* Profile & Logout */}
      <div className="border-t border-[var(--line)] pt-3">
        {!collapsed && (
          <div className="mb-2.5 flex items-center gap-2.5 rounded-[10px] border border-[var(--line)] bg-[var(--surface)] px-3 py-2">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--ember)]/20 font-mono-code text-xs font-semibold text-[var(--ember)]">
              {(user?.name || (role === 'admin' ? 'AD' : 'ST')).slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-[var(--paper)]">
                {user?.name || (role === 'admin' ? 'Campus Admin' : 'Student Account')}
              </p>
              <p className="truncate font-mono-code text-[11px] text-[var(--muted)]">
                {user?.email || (role === 'admin' ? 'admin@campuscare.edu' : 'student@campuscare.edu')}
              </p>
            </div>
          </div>
        )}

        <button
          type="button"
          data-testid="logout-btn"
          title={collapsed ? 'Sign Out' : undefined}
          onClick={onLogout}
          className={`flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[8px] border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-xs font-medium text-[var(--paper-dim)] transition-colors hover:border-[var(--rose)]/40 hover:bg-[var(--rose)]/10 hover:text-[var(--rose)] ${
            collapsed ? 'px-2' : ''
          }`}
        >
          <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
          {!collapsed && <span>Sign Out</span>}
        </button>
      </div>
    </div>
  );
}

export function DashboardLayout({ title, subtitle, breadcrumb, role = 'student', children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem('campuscare_sidebar_collapsed') === 'true');
  const [condensed, setCondensed] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [carebotDismissed, setCarebotDismissed] = useState(
    () => localStorage.getItem('campuscare_carebot_dismissed') === 'true'
  );

  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = title ? `${title} · CampusCare` : 'CampusCare';
  }, [title]);

  useEffect(() => {
    localStorage.setItem('campuscare_sidebar_collapsed', String(collapsed));
  }, [collapsed]);

  useEffect(() => {
    const onScroll = () => {
      setCondensed(window.scrollY > 80);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const studentLinks = [
    { to: '/student/dashboard', label: 'Dashboard', icon: LayoutDashboard, testId: 'nav-student-dashboard' },
    { to: '/student/complaints', label: 'My Complaints', icon: ListChecks, testId: 'nav-my-complaints' },
    { to: '/student/submit', label: 'Submit Complaint', icon: FilePlus2, testId: 'nav-submit-complaint' },
  ];

  const adminLinks = [
    { to: '/admin/dashboard', label: 'Admin Dashboard', icon: LayoutDashboard, testId: 'nav-admin-dashboard' },
    { to: '/admin/complaints', label: 'Manage Complaints', icon: FolderKanban, testId: 'nav-manage-complaints' },
  ];

  const navLinks = role === 'admin' ? adminLinks : studentLinks;

  const handleLogout = () => {
    logout();
    navigate(role === 'admin' ? '/admin/login' : '/login');
  };

  const dismissCarebot = () => {
    setCarebotDismissed(true);
    localStorage.setItem('campuscare_carebot_dismissed', 'true');
  };

  return (
    <div className="min-h-screen bg-[var(--ink)] text-[var(--paper)] flex">
      {/* Desktop Sidebar */}
      <aside className={`hidden shrink-0 transition-all duration-200 lg:block ${collapsed ? 'w-[76px]' : 'w-64'}`}>
        <div className="sticky top-0 h-screen">
          <SidebarContent
            role={role}
            navLinks={navLinks}
            user={user}
            collapsed={collapsed}
            onToggleCollapse={() => setCollapsed((prev) => !prev)}
            onLinkClick={() => setMobileOpen(false)}
            onLogout={handleLogout}
            onOpenHelp={() => setHelpOpen(true)}
            onOpenSettings={() => setSettingsOpen(true)}
          />
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation Menu">
          <div className="fixed inset-0 bg-black/65" onClick={() => setMobileOpen(false)} />
          <div className="relative z-10 w-64 max-w-[82vw]">
            <SidebarContent
              role={role}
              navLinks={navLinks}
              user={user}
              collapsed={false}
              onLinkClick={() => setMobileOpen(false)}
              onLogout={handleLogout}
              onOpenHelp={() => {
                setMobileOpen(false);
                setHelpOpen(true);
              }}
              onOpenSettings={() => {
                setMobileOpen(false);
                setSettingsOpen(true);
              }}
            />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header
          className={`sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-[var(--line)] bg-[var(--ink)]/92 px-4 backdrop-blur-md transition-all duration-200 sm:px-8 ${
            condensed ? 'py-2.5' : 'min-h-[72px] py-3.5'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              aria-label="Open navigation menu"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--paper-dim)] hover:text-[var(--paper)] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <Logo
              variant="mark"
              size={36}
              to={role === 'admin' ? '/admin/dashboard' : '/student/dashboard'}
              className="lg:hidden"
            />
            <div className="min-w-0">
              {breadcrumb && (
                <p className="truncate font-mono-code text-[11px] text-[var(--muted)]">
                  {breadcrumb}
                </p>
              )}
              <h1
                className={`truncate font-display font-semibold tracking-tight text-[var(--paper)] transition-all ${
                  condensed ? 'text-lg' : 'text-xl sm:text-2xl'
                }`}
              >
                {title}
              </h1>
              {!condensed && subtitle && (
                <p className="truncate text-xs text-[var(--paper-dim)]">{subtitle}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Notifications */}
            <div className="relative">
              <button
                type="button"
                aria-label="Notifications"
                onClick={() => {
                  setNotifOpen((prev) => !prev);
                  setProfileOpen(false);
                }}
                className="relative inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--paper-dim)] hover:text-[var(--paper)]"
              >
                <Bell className="h-4 w-4" aria-hidden="true" />
                <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-[var(--ember)]" aria-hidden="true" />
              </button>

              {notifOpen && (
                <div className="cc-page-enter absolute right-0 mt-2 w-72 rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-3.5 shadow-[var(--shadow-3)]">
                  <div className="flex items-center justify-between border-b border-[var(--line)] pb-2">
                    <span className="text-xs font-semibold text-[var(--paper)]">Ledger Activity</span>
                    <button
                      type="button"
                      onClick={() => setNotifOpen(false)}
                      className="text-xs text-[var(--muted)] hover:text-[var(--paper)]"
                    >
                      Close
                    </button>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[var(--paper-dim)]">
                    Status updates from administrators appear directly inside your ticket timeline.
                  </p>
                </div>
              )}
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileOpen((prev) => !prev);
                  setNotifOpen(false);
                }}
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-3 text-xs font-medium text-[var(--paper)] hover:bg-[var(--surface-raised)]"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--ember)]/20 font-mono-code text-[11px] font-bold text-[var(--ember)]">
                  {(user?.name || (role === 'admin' ? 'AD' : 'ST')).slice(0, 2).toUpperCase()}
                </span>
                <span className="hidden sm:inline max-w-[120px] truncate">
                  {user?.name || (role === 'admin' ? 'Admin' : 'Student')}
                </span>
                <ChevronDown className="h-3.5 w-3.5 text-[var(--muted)]" aria-hidden="true" />
              </button>

              {profileOpen && (
                <div className="cc-page-enter absolute right-0 mt-2 w-56 rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-2 shadow-[var(--shadow-3)]">
                  <div className="border-b border-[var(--line)] px-3 py-2">
                    <p className="truncate text-xs font-semibold text-[var(--paper)]">{user?.name}</p>
                    <p className="truncate font-mono-code text-[11px] text-[var(--muted)]">
                      Role: {role}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      setSettingsOpen(true);
                    }}
                    className="mt-1 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs text-[var(--paper-dim)] hover:bg-[var(--surface-raised)] hover:text-[var(--paper)]"
                  >
                    <Settings className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Settings &amp; Theme</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="mt-0.5 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-[var(--rose)] hover:bg-[var(--rose)]/10"
                  >
                    <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="cc-page-enter flex-1 px-4 py-6 sm:px-8">{children}</main>
      </div>

      {/* Bottom-right dismissible CareBot helper */}
      {!carebotDismissed && (
        <div className="fixed bottom-4 right-4 z-40 hidden items-center gap-2.5 rounded-full border border-[var(--line)] bg-[var(--surface)] py-1.5 pl-2 pr-3 shadow-[var(--shadow-2)] md:flex">
          <button
            type="button"
            onClick={() => setHelpOpen(true)}
            className="flex items-center gap-2 text-left"
          >
            <CareBot size={32} mood="happy" trackCursor />
            <span className="text-xs font-medium text-[var(--paper)]">
              Hey! Need a hand?
            </span>
          </button>
          <button
            type="button"
            aria-label="Dismiss CareBot helper"
            onClick={dismissCarebot}
            className="rounded-full p-1 text-[var(--muted)] hover:text-[var(--paper)]"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      )}

      {/* Help Modal */}
      <Modal open={helpOpen} onClose={() => setHelpOpen(false)} title="Hey! Need a hand? I'm CareBot.">
        <div className="flex items-start gap-3">
          <CareBot size={52} mood="happy" trackCursor />
          <div className="space-y-2.5 text-sm text-[var(--paper-dim)]">
            <p>
              Every CampusCare complaint receives a unique ledger ticket ID and is routed to campus administration.
            </p>
            <p className="text-xs text-[var(--muted)]">
              Open any ticket to view its status stamp and full resolution timeline.
            </p>
          </div>
        </div>
      </Modal>

      {/* Settings Modal (Theme Switcher) */}
      <Modal open={settingsOpen} onClose={() => setSettingsOpen(false)} title="Appearance & Settings">
        <div className="flex items-center justify-between gap-4 rounded-[10px] border border-[var(--line)] bg-[var(--ink-2)] p-4">
          <div>
            <p className="text-sm font-semibold text-[var(--paper)]">Theme Mode</p>
            <p className="text-xs text-[var(--paper-dim)]">
              Switch between Ink Dark and Warm Paper Light.
            </p>
          </div>
          <button
            type="button"
            data-testid="theme-toggle"
            onClick={toggleTheme}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--paper)] hover:border-[var(--ember)]"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4 text-[var(--amber)]" aria-hidden="true" />
                <span>Paper Light</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-[var(--ember)]" aria-hidden="true" />
                <span>Ink Dark</span>
              </>
            )}
          </button>
        </div>
      </Modal>
    </div>
  );
}
