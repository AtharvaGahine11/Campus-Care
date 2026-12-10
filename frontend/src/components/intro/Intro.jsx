import gsap from 'gsap';
import { useCallback, useEffect, useRef } from 'react';

const INTRO_TICKETS = [
  { id: 'CC-0001', text: 'Block B Wi-Fi Router', rot: -6, x: '-22vw', y: '-12vh' },
  { id: 'CC-0002', text: 'Library Water Cooler', rot: 4, x: '24vw', y: '-10vh' },
  { id: 'CC-0003', text: 'Seminar Hall Projector', rot: -2, x: '-16vw', y: '18vh' },
];

const WORDMARK_LETTERS = 'CampusCare'.split('');

export function Intro({ onComplete }) {
  const overlayRef = useRef(null);
  const skipBtnRef = useRef(null);
  const tlRef = useRef(null);
  const finishedRef = useRef(false);

  const finishIntro = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    sessionStorage.setItem('campuscare_intro_seen', '1');
    onComplete?.();
  }, [onComplete]);

  const handleSkip = useCallback(() => {
    if (finishedRef.current) return;
    tlRef.current?.kill();
    if (overlayRef.current) {
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.3,
        ease: 'power2.out',
        onComplete: finishIntro,
      });
    } else {
      finishIntro();
    }
  }, [finishIntro]);

  useEffect(() => {
    skipBtnRef.current?.focus();

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      const timer = setTimeout(() => {
        finishIntro();
      }, 420);
      return () => clearTimeout(timer);
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: finishIntro,
      });
      tlRef.current = tl;

      // 0.0s - 0.4s: Faint dotted notice board grid fades in
      tl.fromTo('.intro-grid', { opacity: 0 }, { opacity: 1, duration: 0.4, ease: 'power2.out' }, 0);

      // 0.4s - 1.4s: Three perforated tickets fly in and pin onto the board
      tl.fromTo(
        '.intro-ticket',
        {
          opacity: 0,
          scale: 1.15,
          y: 60,
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.2,
          ease: 'power3.out',
        },
        0.4
      );

      // 1.4s - 2.2s: Wordmark "CampusCare" letters mask up from below + ember dot drops in
      tl.fromTo(
        '.intro-letter',
        { y: '110%', opacity: 0 },
        { y: '0%', opacity: 1, duration: 0.45, stagger: 0.045, ease: 'power3.out' },
        1.4
      );
      tl.fromTo(
        '.intro-dot',
        { y: -24, opacity: 0, scale: 0.6 },
        { y: 0, opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(2)' },
        1.95
      );

      // 2.2s - 2.8s: "HEARD" stamp presses onto the wordmark; tickets fade out
      tl.to('.intro-ticket', { opacity: 0, duration: 0.4, ease: 'power2.in' }, 2.2);
      tl.fromTo(
        '.intro-stamp',
        { opacity: 0, scale: 1.35, rotate: -4 },
        { opacity: 1, scale: 1, rotate: -4, duration: 0.38, ease: 'back.out(1.7)' },
        2.25
      );

      // 2.8s - 3.2s: Intro panel slides up to reveal the page beneath
      tl.to(
        overlayRef.current,
        {
          yPercent: -100,
          duration: 0.4,
          ease: 'power3.inOut',
        },
        2.8
      );
    }, overlayRef);

    return () => ctx.revert();
  }, [finishIntro]);

  useEffect(() => {
    const onKeyDown = () => handleSkip();
    window.addEventListener('keydown', onKeyDown, { once: true });
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleSkip]);

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to CampusCare"
      onClick={handleSkip}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[var(--ink)] text-[var(--paper)] select-none"
    >
      <span className="sr-only">Welcome to CampusCare. Your campus. Your voice.</span>

      {/* Faint radial vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(255,122,61,0.06) 0%, transparent 65%)',
        }}
      />

      {/* Notice-board dotted grid */}
      <div
        aria-hidden="true"
        className="intro-grid pointer-events-none absolute inset-0 opacity-0"
        style={{
          backgroundImage: 'radial-gradient(rgba(244,239,228,0.12) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      />

      {/* Decorative floating paper tickets */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
        {INTRO_TICKETS.map((t) => (
          <div
            key={t.id}
            className="intro-ticket absolute w-48 sm:w-56 rounded-[8px] border border-[#0E1210]/15 bg-[#F4EFE4] px-3.5 py-2.5 text-[#0E1210] shadow-md opacity-0"
            style={{
              transform: `translate(${t.x}, ${t.y}) rotate(${t.rot}deg)`,
            }}
          >
            <div className="flex items-center justify-between border-b border-dashed border-[#0E1210]/20 pb-1.5">
              <span className="font-mono-code text-[10px] font-semibold text-[#65716B]">{t.id}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF7A3D]" />
            </div>
            <p className="mt-1.5 font-display text-xs font-semibold">{t.text}</p>
          </div>
        ))}
      </div>

      {/* Center Wordmark + HEARD Stamp */}
      <div className="relative z-10 flex flex-col items-center px-4 text-center">
        <div className="relative inline-flex items-baseline">
          <div className="flex overflow-hidden font-display text-4xl font-semibold tracking-tight text-[var(--paper)] sm:text-6xl">
            {WORDMARK_LETTERS.map((char, idx) => (
              <span key={idx} className="intro-letter inline-block">
                {char}
              </span>
            ))}
          </div>
          <span
            aria-hidden="true"
            className="intro-dot ml-1 inline-block h-3 w-3 rounded-full bg-[var(--ember)]"
          />

          <span
            aria-hidden="true"
            className="intro-stamp absolute -right-4 -top-5 rounded-[6px] border-2 border-[var(--ember)] px-2.5 py-0.5 font-display text-xs font-bold uppercase tracking-widest text-[var(--ember)] opacity-0 sm:-right-8 sm:-top-6 sm:text-sm"
          >
            HEARD
          </span>
        </div>
      </div>

      {/* Accessible Skip Button */}
      <button
        ref={skipBtnRef}
        type="button"
        data-testid="intro-skip"
        onClick={(e) => {
          e.stopPropagation();
          handleSkip();
        }}
        className="absolute right-5 bottom-5 z-20 inline-flex min-h-[44px] min-w-[76px] items-center justify-center rounded-[8px] border border-[var(--line)] bg-[var(--surface)] px-4 py-2 font-mono-code text-xs font-medium text-[var(--paper)] transition-colors hover:border-[var(--ember)] focus:outline-none"
      >
        Skip →
      </button>
    </div>
  );
}
