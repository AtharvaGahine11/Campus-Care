import { Outlet, useLocation } from 'react-router-dom';
import { Logo } from '../brand/Logo';

export function AuthLayout() {
  const location = useLocation();

  if (location.pathname === '/login') {
    return <Outlet />;
  }

  return (
    <div className="min-h-screen bg-[var(--ink)] text-[var(--paper)] flex flex-col lg:flex-row overflow-x-hidden">
      {/* Left Panel: Editorial Split (solid --ink-2, framed illustration on desktop, 180px header band on mobile) */}
      <aside className="cc-auth-panel-enter shrink-0 border-b border-[var(--line)] bg-[var(--ink-2)] px-5 py-6 min-h-[180px] flex flex-col justify-between lg:sticky lg:top-0 lg:h-screen lg:w-[48%] lg:border-b-0 lg:border-r lg:p-12">
        <div>
          <Logo variant="full" size={36} to="/" />
        </div>

        <div className="hidden lg:block my-auto py-8">
          <div className="mx-auto max-w-[360px] rounded-[16px] border border-[var(--line)] overflow-hidden bg-[var(--surface)]">
            <picture>
              <source srcSet="/images/students-hero.webp" type="image/webp" />
              <img
                src="/images/students-hero.png"
                alt="CampusCare students walking across campus"
                width={1024}
                height={1024}
                className="block w-full h-auto aspect-square object-cover"
              />
            </picture>
          </div>
        </div>

        <div className="mt-6 lg:mt-0">
          <p className="font-display text-2xl sm:text-3xl lg:text-4xl leading-[1.12] tracking-[-0.02em] text-[var(--paper)]">
            Every campus issue, <em className="italic text-[var(--ember)]">heard</em> and resolved.
          </p>
          <p className="mt-2 hidden lg:block text-sm text-[var(--paper-dim)] max-w-md leading-relaxed">
            The open campus ledger for transparent grievance tracking from submission to closure.
          </p>
        </div>
      </aside>

      {/* Right Panel: Form on --ink, vertically centered, max-w 420px */}
      <main className="flex flex-1 flex-col justify-center bg-[var(--ink)] px-[20px] py-10 sm:px-8 lg:w-[52%] lg:px-14">
        <div key={location.pathname} className="cc-auth-form-enter mx-auto w-full max-w-[420px]">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
