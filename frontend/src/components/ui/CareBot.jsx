import { useEffect, useRef, useState } from 'react';

/**
 * CareBot — Warm paper-toned SVG companion with cursor-following eyes,
 * blink animation, and expressive moods ('happy' | 'success' | 'worried').
 */
export function CareBot({ size = 56, mood = 'happy', trackCursor = false, className = '' }) {
  const botRef = useRef(null);
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!trackCursor) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia?.('(pointer: coarse)').matches) return;

    let rafId = null;
    const handlePointerMove = (e) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (!botRef.current) return;
        const rect = botRef.current.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = Math.max(-2.2, Math.min(2.2, (e.clientX - cx) / 90));
        const dy = Math.max(-1.8, Math.min(1.8, (e.clientY - cy) / 90));
        setPupilOffset({ x: dx, y: dy });
      });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [trackCursor]);

  return (
    <div
      ref={botRef}
      className={`cc-float inline-flex items-center justify-center select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Antenna */}
        <path d="M32 7V14" stroke="var(--ember)" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="32" cy="6" r="3" fill="var(--ember)" />

        {/* Paper-toned rounded head */}
        <rect
          x="10"
          y="14"
          width="44"
          height="38"
          rx="14"
          fill="#F4EFE4"
          stroke="rgba(14,18,16,0.18)"
          strokeWidth="2"
        />

        {/* Visor */}
        <rect
          x="17"
          y="23"
          width="30"
          height="17"
          rx="7"
          fill="#151C18"
        />

        {/* Eyes */}
        <g className="cc-eye-blink">
          <circle
            cx={26 + pupilOffset.x}
            cy={31.5 + pupilOffset.y}
            r="2.7"
            fill={mood === 'worried' ? '#F5B841' : '#FF7A3D'}
          />
          <circle
            cx={38 + pupilOffset.x}
            cy={31.5 + pupilOffset.y}
            r="2.7"
            fill={mood === 'worried' ? '#F5B841' : '#FF7A3D'}
          />
        </g>

        {/* Mouth expression */}
        {mood === 'worried' ? (
          <path
            d="M28 38C29.5 36.2 34.5 36.2 36 38"
            stroke="#FF5C6C"
            strokeWidth="2"
            strokeLinecap="round"
          />
        ) : mood === 'success' ? (
          <path
            d="M27 36.2C28.8 38.4 35.2 38.4 37 36.2"
            stroke="#9CC9A4"
            strokeWidth="2"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M28 36.5C29.5 37.8 34.5 37.8 36 36.5"
            stroke="#F4EFE4"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        )}

        <ellipse cx="32" cy="57" rx="14" ry="2.2" fill="rgba(255, 122, 61, 0.16)" />
      </svg>
    </div>
  );
}
