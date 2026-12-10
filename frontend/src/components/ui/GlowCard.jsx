import { useRef } from 'react';

export function GlowCard({ children, className = '', ...props }) {
  const rafRef = useRef(null);

  const handlePointerMove = (e) => {
    if (e.pointerType === 'touch') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const card = e.currentTarget;
    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--glow-x', `${clientX - rect.left}px`);
      card.style.setProperty('--glow-y', `${clientY - rect.top}px`);
    });
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      className={`cc-glow-card rounded-[14px] border border-[var(--line)] bg-[var(--surface)] shadow-[var(--shadow-1)] transition-all duration-200 hover:border-[var(--ember)]/35 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
