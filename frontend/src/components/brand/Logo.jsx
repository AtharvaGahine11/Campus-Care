import { useId } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';

/**
 * Reusable CampusCare brand logo rendered inline for crisp scaling and theme support.
 * Automatically switches to the mark-only variant in light theme to preserve contrast.
 */
export function Logo({
  variant = 'full',
  size,
  className = '',
  title = 'CampusCare',
  to,
}) {
  const { theme } = useTheme();
  const maskId = useId();

  const effectiveVariant = theme === 'light' && variant === 'full' ? 'mark' : variant;
  const defaultSize = effectiveVariant === 'mark' ? 40 : 76;
  const safeHeight = Math.max(28, size ?? defaultSize);

  const svgElement =
    effectiveVariant === 'mark' ? (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        style={{ height: `${safeHeight}px`, width: 'auto' }}
        role="img"
        aria-label={title}
        data-testid={to ? undefined : 'brand-logo'}
        className="block shrink-0"
      >
        <title>{title}</title>
        <defs>
          <mask id={maskId}>
            <rect width="64" height="64" fill="#fff" />
            <circle cx="12" cy="32" r="4" fill="#000" />
            <circle cx="52" cy="32" r="4" fill="#000" />
          </mask>
        </defs>
        <rect width="64" height="64" rx="16" fill="#0E1210" />
        <rect x="12" y="18" width="40" height="28" rx="4" fill="#F4EFE4" mask={`url(#${maskId})`} />
        <line x1="38" y1="22" x2="38" y2="42" stroke="#0E1210" strokeWidth="2" strokeDasharray="3 3" />
        <circle cx="25" cy="32" r="5" fill="#FF7A3D" />
        <rect x="43" y="27" width="5" height="2.5" rx="1.25" fill="#0E1210" opacity="0.35" />
        <rect x="43" y="33" width="5" height="2.5" rx="1.25" fill="#0E1210" opacity="0.35" />
      </svg>
    ) : (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 480 120"
        style={{ height: `${safeHeight}px`, width: 'auto' }}
        role="img"
        aria-label={title}
        data-testid={to ? undefined : 'brand-logo'}
        className="block shrink-0"
      >
        <title>{title}</title>
        <defs>
          <mask id={maskId}>
            <rect width="64" height="64" fill="#fff" />
            <circle cx="12" cy="32" r="4" fill="#000" />
            <circle cx="52" cy="32" r="4" fill="#000" />
          </mask>
        </defs>
        <g transform="translate(8,18) scale(1.25)">
          <rect width="64" height="64" rx="16" fill="#0E1210" />
          <rect x="12" y="18" width="40" height="28" rx="4" fill="#F4EFE4" mask={`url(#${maskId})`} />
          <line x1="38" y1="22" x2="38" y2="42" stroke="#0E1210" strokeWidth="2" strokeDasharray="3 3" />
          <circle cx="25" cy="32" r="5" fill="#FF7A3D" />
          <rect x="43" y="27" width="5" height="2.5" rx="1.25" fill="#0E1210" opacity="0.35" />
          <rect x="43" y="33" width="5" height="2.5" rx="1.25" fill="#0E1210" opacity="0.35" />
        </g>
        <text x="120" y="62" fontFamily="Fraunces, Georgia, serif" fontSize="46" fill="var(--paper)">
          Campus
          <tspan fontStyle="italic" fill="#FF7A3D">
            Care
          </tspan>
        </text>
        <text
          x="122"
          y="86"
          fontFamily="JetBrains Mono, Menlo, monospace"
          fontSize="10"
          letterSpacing="2"
          fill="#7C8A83"
        >
          YOUR CAMPUS. YOUR VOICE. OUR RESPONSIBILITY.
        </text>
      </svg>
    );

  if (to) {
    return (
      <Link
        to={to}
        aria-label="CampusCare home"
        data-testid="brand-logo"
        className={`inline-flex items-center p-1 transition-opacity duration-150 hover:opacity-85 ${className}`}
      >
        {svgElement}
      </Link>
    );
  }

  return <span className={`inline-flex items-center p-1 ${className}`}>{svgElement}</span>;
}
