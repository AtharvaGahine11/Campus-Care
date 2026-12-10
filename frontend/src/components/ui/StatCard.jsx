import { useEffect, useState } from 'react';
import { GlowCard } from './GlowCard';

export function StatCard({ title, value, icon: Icon, accent = 'ember', subtitle, testId }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const target = Number(value) || 0;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced || target === 0) {
      setDisplayValue(target);
      return;
    }

    let frameId;
    const duration = 500;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [value]);

  const accentMap = {
    ember: 'text-[var(--ember)] bg-[var(--ember)]/12 border-[var(--ember)]/25',
    amber: 'text-[var(--amber)] bg-[var(--amber)]/12 border-[var(--amber)]/25',
    sage: 'text-[var(--sage)] bg-[var(--sage)]/12 border-[var(--sage)]/25',
    rose: 'text-[var(--rose)] bg-[var(--rose)]/12 border-[var(--rose)]/25',
    sky: 'text-[var(--sky)] bg-[var(--sky)]/12 border-[var(--sky)]/25',
  };

  return (
    <GlowCard
      data-testid={testId}
      className="p-5 hover:-translate-y-1 transition-transform duration-200"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-[var(--muted)]">
            {title}
          </p>
          <p className="mt-2 font-display text-3xl font-semibold tracking-tight text-[var(--paper)]">
            {displayValue}
          </p>
          {subtitle && <p className="mt-1 text-xs text-[var(--paper-dim)]">{subtitle}</p>}
        </div>
        {Icon && (
          <div className={`rounded-[10px] border p-2.5 ${accentMap[accent] || accentMap.ember}`}>
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
        )}
      </div>
    </GlowCard>
  );
}
