import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Logo } from '../brand/Logo';

const NAV_LINKS = [
  { id: 'story', label: 'How It Works', href: '#story', isRoute: false },
  { id: 'categories', label: 'Categories', href: '#categories', isRoute: false },
  { id: 'accountability', label: 'Accountability', href: '#accountability', isRoute: false },
  { id: 'admin', label: 'Admin Portal', href: '/admin/login', isRoute: true, testId: 'nav-admin-portal' },
];

export function Navbar() {
  const location = useLocation();
  const shellRef = useRef(null);
  const navContainerRef = useRef(null);
  const linkRefs = useRef({});
  const menuBtnRef = useRef(null);
  const sheetRef = useRef(null);

  const [activeId, setActiveId] = useState('story');
  const [indicator, setIndicator] = useState({ left: 0, width: 16, visible: false });
  const [menuOpen, setMenuOpen] = useState(false);

  // Sync active indicator with route / hash / popstate
  useEffect(() => {
    const syncFromLocation = () => {
      if (location.pathname === '/admin/login') {
        setActiveId('admin');
      } else if (location.hash === '#categories') {
        setActiveId('categories');
      } else if (location.hash === '#accountability') {
        setActiveId('accountability');
      } else {
        setActiveId('story');
      }
    };
    syncFromLocation();
    window.addEventListener('popstate', syncFromLocation);
    return () => window.removeEventListener('popstate', syncFromLocation);
  }, [location]);

  // Compute sliding indicator position from active link bounding box
  useLayoutEffect(() => {
    const activeEl = linkRefs.current[activeId];
    const parentEl = navContainerRef.current;
    if (!activeEl || !parentEl) return;
    const parentRect = parentEl.getBoundingClientRect();
    const linkRect = activeEl.getBoundingClientRect();
    const center = linkRect.left - parentRect.left + linkRect.width / 2;
    setIndicator({ left: center - 8, width: 16, visible: true });
  }, [activeId]);

  // Passive rAF-throttled scroll listener toggling .is-condensed after 80px
  useEffect(() => {
    let rafId = null;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        if (!shellRef.current) return;
        shellRef.current.classList.toggle('is-condensed', window.scrollY > 80);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // Mobile sheet Escape & focus management
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    sheetRef.current?.focus();
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleMagneticMove = (e) => {
    if (e.pointerType === 'touch') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(-4, Math.min(4, (e.clientX - rect.left - rect.width / 2) * 0.15));
    const y = Math.max(-4, Math.min(4, (e.clientY - rect.top - rect.height / 2) * 0.15));
    e.currentTarget.style.transform = `translate(${x}px, ${y}px)`;
  };

  const resetMagnetic = (e) => {
    e.currentTarget.style.transform = 'translate(0px, 0px)';
  };

  return (
    <>
      <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 lg:pt-4">
        <div
          ref={shellRef}
          className="cc-navbar-shell mx-auto flex max-w-[1200px] items-center justify-between gap-4 rounded-full px-4 sm:px-6"
        >
          {/* Left: Brand Logo + Perforated Divider */}
          <div className="flex items-center gap-4 min-w-0">
            <Logo variant="full" size={44} to="/" />
            <span className="cc-nav-perforation hidden lg:inline-block" aria-hidden="true" />
          </div>

          {/* Center: Desktop Navigation Links */}
          <nav
            ref={navContainerRef}
            aria-label="Main"
            className="relative hidden items-center gap-7 lg:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              const sharedClass = `cc-nav-link inline-flex min-h-[40px] items-center gap-2 transition-colors ${
                isActive ? 'text-[var(--paper)]' : 'text-[var(--paper-dim)] hover:text-[var(--paper)]'
              }`;

              if (item.isRoute) {
                return (
                  <Link
                    key={item.id}
                    ref={(el) => { linkRefs.current[item.id] = el; }}
                    to={item.href}
                    data-testid={item.testId}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setActiveId(item.id)}
                    className={sharedClass}
                  >
                    <span>{item.label}</span>
                    <span className="inline-block -rotate-3 rounded-[4px] border border-[var(--ember)] px-1.5 py-0.5 font-mono-code text-[10px] font-semibold uppercase tracking-wider text-[var(--ember)]">
                      ADMIN
                    </span>
                  </Link>
                );
              }

              return (
                <a
                  key={item.id}
                  ref={(el) => { linkRefs.current[item.id] = el; }}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setActiveId(item.id)}
                  className={sharedClass}
                >
                  {item.label}
                </a>
              );
            })}

            {/* Sliding 16px Ember Indicator */}
            {indicator.visible && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 h-[2px] rounded-full bg-[var(--ember)] transition-all duration-300 ease-[var(--ease-out)]"
                style={{ left: `${indicator.left}px`, width: `${indicator.width}px` }}
              />
            )}
          </nav>

          {/* Right: Login / Register + Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5">
            <Link
              to="/login"
              data-testid="nav-login"
              className="hidden lg:inline-flex h-10 items-center justify-center rounded-full border border-[var(--line)] bg-transparent px-4 text-[15px] font-semibold text-[var(--paper)] transition-colors hover:border-[var(--paper)]/40 hover:bg-[var(--surface-raised)]"
            >
              Login
            </Link>

            <Link
              to="/register"
              data-testid="nav-register"
              onPointerMove={handleMagneticMove}
              onPointerLeave={resetMagnetic}
              className="cc-nav-register hidden md:inline-flex h-10 items-center justify-center rounded-full bg-[var(--ember)] px-5 text-[15px] font-semibold text-[#0E1210] transition-all duration-150 hover:bg-[var(--ember-hover)] hover:-translate-y-px hover:shadow-[0_6px_18px_rgba(255,122,61,0.28)] active:scale-[0.97]"
            >
              Register
            </Link>

            {/* Mobile/Tablet Two-Line Morph Menu Button */}
            <button
              ref={menuBtnRef}
              type="button"
              data-testid="nav-menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-sheet"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--ink-2)] text-[var(--paper)] lg:hidden"
            >
              <span
                className={`block h-[2px] w-5 bg-current transition-transform duration-250 ${
                  menuOpen ? 'translate-y-[4px] rotate-45' : ''
                }`}
              />
              <span
                className={`block h-[2px] w-5 bg-current transition-transform duration-250 ${
                  menuOpen ? '-translate-y-[4px] -rotate-45' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Full-Height Clip-Path Sheet */}
      {menuOpen && (
        <div
          id="mobile-nav-sheet"
          ref={sheetRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="cc-nav-sheet is-open fixed inset-0 z-50 flex flex-col justify-between bg-[var(--ink)] p-6 lg:hidden focus:outline-none"
        >
          <div className="flex items-center justify-between">
            <Logo variant="mark" size={36} to="/" />
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => {
                setMenuOpen(false);
                menuBtnRef.current?.focus();
              }}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--paper)]"
            >
              ✕
            </button>
          </div>

          <nav aria-label="Mobile Main" className="flex flex-col gap-5">
            {NAV_LINKS.map((item) =>
              item.isRoute ? (
                <Link
                  key={item.id}
                  to={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 font-display text-2xl font-semibold text-[var(--paper)]"
                >
                  <span>{item.label}</span>
                  <span className="rounded-[4px] border border-[var(--ember)] px-1.5 py-0.5 font-mono-code text-xs text-[var(--ember)]">
                    ADMIN
                  </span>
                </Link>
              ) : (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-display text-2xl font-semibold text-[var(--paper)]"
                >
                  {item.label}
                </a>
              )
            )}
          </nav>

          <div className="flex flex-col gap-3">
            <Link
              to="/register"
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[var(--ember)] text-base font-semibold text-[#0E1210]"
            >
              Register
            </Link>
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-[var(--line)] text-base font-semibold text-[var(--paper)]"
            >
              Login
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
