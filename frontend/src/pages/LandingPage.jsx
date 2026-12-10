import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CreditCard,
  GraduationCap,
  HelpCircle,
  Truck,
  Wrench,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CelebrationOverlay } from '../components/landing/CelebrationOverlay';
import { CelebrationTrigger } from '../components/landing/CelebrationTrigger';
import { Navbar } from '../components/layout/Navbar';
import { CareBot } from '../components/ui/CareBot';
import { StatusStamp } from '../components/ui/StatusStamp';
import { useLenis } from '../hooks/useLenis';
import { triggerCelebration } from '../lib/confetti3d';

gsap.registerPlugin(ScrollTrigger);

const CURRENT_YEAR = new Date().getFullYear();

const HERO_WORDS = ['A', 'better', 'campus', 'starts', 'with', 'being', 'heard.'];
const CLOSING_WORDS = ['Something', 'needs', 'fixing?', "We're", 'listening.'];
const FOOTER_LETTERS = 'CampusCare'.split('');

const MARQUEE_ITEMS = [
  'Hostel',
  'Academics',
  'Facilities',
  'Transport',
  'Finance',
  'Mess',
  'Library',
  'Safety',
  'Other',
];

const STORY_STAGES = [
  {
    num: '01',
    title: 'Speak',
    desc: 'Describe the issue, pick a department, and submit in under a minute.',
  },
  {
    num: '02',
    title: 'Track',
    desc: 'Follow your perforated ticket as it moves through review and resolution.',
  },
  {
    num: '03',
    title: 'Resolve',
    desc: 'Receive an official RESOLVED stamp and transparent admin remarks.',
  },
];

const GALLERY_CATEGORIES = [
  { code: 'CAT-HOS', icon: Building2, title: 'Hostel', desc: 'Rooms, plumbing, electrical, and residence halls.' },
  { code: 'CAT-ACA', icon: GraduationCap, title: 'Academics', desc: 'Schedules, lab equipment, and course resources.' },
  { code: 'CAT-FAC', icon: Wrench, title: 'Facilities', desc: 'Classrooms, projectors, Wi-Fi, and campus spaces.' },
  { code: 'CAT-TRN', icon: Truck, title: 'Transport', desc: 'Campus shuttles, parking, and route timings.' },
  { code: 'CAT-FIN', icon: CreditCard, title: 'Finance', desc: 'Fee receipts, scholarships, and office clearances.' },
  { code: 'CAT-OTH', icon: HelpCircle, title: 'Other', desc: 'General campus feedback and special requests.' },
];

const ACCOUNTABILITY_NODES = [
  { status: 'Submitted', color: 'var(--sky)', desc: 'Logged into the ledger immediately with a unique reference ID.' },
  { status: 'Under Review', color: 'var(--amber)', desc: 'An administrator verifies details and assigns priority.' },
  { status: 'In Progress', color: 'var(--ember)', desc: 'Campus staff actively resolve the reported issue.' },
  { status: 'Resolved', color: 'var(--sage)', desc: 'Closure confirmed with official remarks visible to you.' },
];

const TYPED_DEMO_TEXT = 'Wi-Fi router offline on Block B 3rd Floor since 8 AM.';

export function LandingPage() {
  useLenis(true);

  const rootRef = useRef(null);
  const heroSectionRef = useRef(null);
  const heroHeadlineRef = useRef(null);
  const heroFigureWrapRef = useRef(null);
  const heroFigureParallaxRef = useRef(null);
  const heroFigureTiltRef = useRef(null);
  const storySectionRef = useRef(null);
  const storyLineRef = useRef(null);
  const gallerySectionRef = useRef(null);
  const galleryTrackRef = useRef(null);
  const galleryScrollRef = useRef(null);
  const timelineLineRef = useRef(null);
  const spotlightRafRef = useRef(null);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeStage, setActiveStage] = useState(0);
  const [typedCount, setTypedCount] = useState(TYPED_DEMO_TEXT.length);
  const [galleryProgress, setGalleryProgress] = useState(0);
  const [heroInView, setHeroInView] = useState(true);

  // Set landing page document title
  useEffect(() => {
    document.title = 'CampusCare: Your Campus. Your Voice. Our Responsibility.';
  }, []);

  // Global 2px scroll progress bar
  useEffect(() => {
    const onScroll = () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docH > 0 ? Math.min(100, (window.scrollY / docH) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Pause Ken Burns drift when hero figure is out of view
  useEffect(() => {
    const el = heroFigureWrapRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => setHeroInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Lightweight rAF-throttled scroll parallax for hero figure (max 40px, desktop only)
  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = null;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        const fig = heroFigureParallaxRef.current;
        const hero = heroSectionRef.current;
        if (!fig || !hero) return;
        if (window.innerWidth < 768) {
          fig.style.transform = 'translateY(0px)';
          return;
        }
        const heroHeight = hero.offsetHeight || 600;
        const ratio = Math.min(1, Math.max(0, window.scrollY / heroHeight));
        const offset = Math.round(ratio * -40);
        fig.style.transform = `translateY(${offset}px)`;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // Typing effect when Stage 0 ("Speak") activates
  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced || activeStage !== 0) {
      setTypedCount(TYPED_DEMO_TEXT.length);
      return;
    }
    setTypedCount(0);
    const id = setInterval(() => {
      setTypedCount((c) => {
        if (c >= TYPED_DEMO_TEXT.length) {
          clearInterval(id);
          return c;
        }
        return c + 1;
      });
    }, 28);
    return () => clearInterval(id);
  }, [activeStage]);

  // GSAP ScrollTrigger Choreography
  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      // 8.2 Hero Kinetic Word Reveal
      gsap.from('.hero-word', {
        y: '110%',
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
      });
      gsap.from('.hero-sub', {
        y: 16,
        opacity: 0,
        duration: 0.55,
        delay: 0.55,
        ease: 'power3.out',
      });

      // Hero Headline Scroll Parallax (0.4x & fade over 60% height)
      if (heroHeadlineRef.current && heroSectionRef.current) {
        gsap.to(heroHeadlineRef.current, {
          y: -70,
          opacity: 0.15,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSectionRef.current,
            start: 'top top',
            end: '60% top',
            scrub: true,
          },
        });
      }

      // 8.1 Dashed perforation section dividers draw left-to-right
      gsap.utils.toArray('.cc-divider-draw').forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: 'left center',
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          }
        );
      });

      // Desktop-only pinned sections (>= 768px)
      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        // 8.4 "Speak, Track, Resolve" 300vh Pinned Story
        if (storySectionRef.current && storyLineRef.current) {
          gsap.fromTo(
            storyLineRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              transformOrigin: 'top center',
              ease: 'none',
              scrollTrigger: {
                trigger: storySectionRef.current,
                start: 'top top',
                end: '+=2000',
                pin: true,
                scrub: true,
                onUpdate: (self) => {
                  const p = self.progress;
                  setActiveStage(p < 0.34 ? 0 : p < 0.68 ? 1 : 2);
                },
              },
            }
          );
        }

        // 8.5 Category Gallery Horizontal Pin
        if (gallerySectionRef.current && galleryTrackRef.current) {
          const track = galleryTrackRef.current;
          const scrollAmount = Math.max(0, track.scrollWidth - window.innerWidth + 140);
          if (scrollAmount > 0) {
            gsap.to(track, {
              x: -scrollAmount,
              ease: 'none',
              scrollTrigger: {
                trigger: gallerySectionRef.current,
                start: 'top top',
                end: `+=${scrollAmount}`,
                pin: true,
                scrub: true,
                onUpdate: (self) => setGalleryProgress(Math.round(self.progress * 100)),
              },
            });
          }
        }
      });

      // 8.7 Accountability Vertical Timeline Fill
      if (timelineLineRef.current) {
        gsap.fromTo(
          timelineLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            transformOrigin: 'top center',
            ease: 'none',
            scrollTrigger: {
              trigger: timelineLineRef.current,
              start: 'top 80%',
              end: 'bottom 55%',
              scrub: true,
            },
          }
        );
      }

      // 8.8 Closing CTA word-by-word scroll opacity reveal
      gsap.fromTo(
        '.closing-word',
        { opacity: 0.2 },
        {
          opacity: 1,
          stagger: 0.15,
          ease: 'none',
          scrollTrigger: {
            trigger: '.closing-cta-section',
            start: 'top 80%',
            end: 'top 35%',
            scrub: true,
          },
        }
      );

      // 8.9 Footer Giant Wordmark Letter Reveal
      gsap.from('.footer-letter', {
        y: '100%',
        opacity: 0,
        duration: 0.6,
        stagger: 0.04,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.footer-wordmark',
          start: 'top 92%',
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  // Spotlight handler for Hero & Story
  const handleSpotlightMove = (e) => {
    if (e.pointerType === 'touch') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const target = e.currentTarget;
    const x = e.clientX;
    const y = e.clientY;
    if (spotlightRafRef.current) cancelAnimationFrame(spotlightRafRef.current);
    spotlightRafRef.current = requestAnimationFrame(() => {
      const rect = target.getBoundingClientRect();
      target.style.setProperty('--spot-x', `${x - rect.left}px`);
      target.style.setProperty('--spot-y', `${y - rect.top}px`);
    });
  };

  // 3D Tilt handler (up to 8deg)
  const handleTicketTilt = (e, baseRotate = 0) => {
    if (e.pointerType === 'touch') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    e.currentTarget.style.transform = `perspective(900px) rotate(${baseRotate}deg) rotateY(${nx * 14}deg) rotateX(${-ny * 14}deg)`;
  };

  const resetTicketTilt = (e, baseRotate = 0) => {
    e.currentTarget.style.transform = `perspective(900px) rotate(${baseRotate}deg) rotateY(0deg) rotateX(0deg)`;
  };

  // Hero figure pointer tilt (desktop fine pointer only, up to 4deg)
  const handleHeroFigureTilt = (e) => {
    if (window.innerWidth < 768) return;
    if (!window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const el = heroFigureTiltRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transition = 'transform 120ms ease-out';
    el.style.transform = `rotateY(${(nx * 8).toFixed(2)}deg) rotateX(${(-ny * 8).toFixed(2)}deg)`;
  };

  const resetHeroFigureTilt = () => {
    const el = heroFigureTiltRef.current;
    if (!el) return;
    el.style.transition = 'transform 400ms var(--ease-out)';
    el.style.transform = 'rotateY(0deg) rotateX(0deg)';
  };

  const handleHeroPointerEnter = (e) => {
    if (e.pointerType === 'touch') return;
    triggerCelebration(heroFigureTiltRef.current).catch(console.error);
  };

  const handleHeroTap = () => {
    if (window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) return;
    triggerCelebration(heroFigureTiltRef.current).catch(console.error);
  };

  // Magnetic button hover (up to 8px)
  const handleMagneticMove = (e) => {
    if (e.pointerType === 'touch') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(-8, Math.min(8, (e.clientX - rect.left - rect.width / 2) * 0.2));
    const y = Math.max(-8, Math.min(8, (e.clientY - rect.top - rect.height / 2) * 0.2));
    e.currentTarget.style.transform = `translate(${x}px, ${y}px)`;
  };

  const resetMagnetic = (e) => {
    e.currentTarget.style.transform = 'translate(0px, 0px)';
  };

  const scrollGalleryBy = (delta) => {
    galleryScrollRef.current?.scrollBy({ left: delta, behavior: 'smooth' });
  };

  return (
    <div ref={rootRef} className="relative min-h-screen bg-[var(--ink)] text-[var(--paper)] flex flex-col overflow-x-hidden">
      <CelebrationOverlay />
      <CelebrationTrigger particleType="hearts" target="footer-wordmark" />
      {/* 8.1 Global 2px Ember Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 z-50 h-[2px] bg-[var(--ember)]"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* 8.1 Static 4% SVG Grain Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[5] opacity-[0.04]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Top Navigation */}
      <Navbar />

      <main className="relative z-10 flex-1">
        {/* 8.2 Hero (Kinetic Typography + 3D Tilting Ticket + Cursor Spotlight) */}
        <section
          ref={heroSectionRef}
          onPointerMove={handleSpotlightMove}
          className="relative py-20 sm:py-28"
          style={{
            backgroundImage:
              'radial-gradient(320px circle at var(--spot-x, 50%) var(--spot-y, 35%), rgba(255,122,61,0.11), transparent 75%)',
          }}
        >
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div ref={heroHeadlineRef} className="lg:col-span-6">
              <p className="hero-sub font-mono-code text-xs uppercase tracking-widest text-[var(--ember)]">
                The Open Ledger · Student Helpdesk
              </p>

              <h1 className="mt-4 font-display font-semibold tracking-tight text-[var(--paper)] text-[clamp(2.5rem,5.4vw,4.75rem)] leading-[1.04]">
                {HERO_WORDS.map((word, idx) => {
                  const isHeard = word.startsWith('heard');
                  return (
                    <span key={idx} className="inline-block overflow-hidden mr-[0.26em] align-bottom">
                      <span
                        className={`hero-word inline-block ${
                          isHeard ? 'italic text-[var(--ember)]' : ''
                        }`}
                      >
                        {word}
                      </span>
                    </span>
                  );
                })}
              </h1>

              <p className="hero-sub mt-6 max-w-xl text-base leading-relaxed text-[var(--paper-dim)]">
                Report campus facility, IT, hostel, or academic concerns and follow every status stamp from submission to resolution.
              </p>

              <div className="hero-sub mt-9 flex flex-wrap items-center gap-4">
                <Link
                  to="/register"
                  data-testid="landing-cta"
                  onPointerMove={handleMagneticMove}
                  onPointerLeave={resetMagnetic}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-[8px] bg-[var(--ember)] px-6 py-3 text-sm font-semibold text-[#0E1210] shadow-[var(--shadow-2)] transition-transform duration-150 hover:bg-[var(--ember-hover)]"
                >
                  <span>Submit a complaint</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/login"
                  data-testid="hero-student-login-btn"
                  className="inline-flex min-h-[48px] items-center rounded-[8px] border border-[var(--paper)]/25 px-6 py-3 text-sm font-medium text-[var(--paper)] hover:bg-[var(--surface)]"
                >
                  Track a ticket
                </Link>
              </div>

              <div className="hero-sub mt-10 flex items-center gap-2.5 font-mono-code text-xs text-[var(--muted)]">
                <span className="cc-scroll-dot inline-block h-2 w-2 rounded-full bg-[var(--ember)]" aria-hidden="true" />
                <span>Scroll to see how it works</span>
              </div>
            </div>

            {/* Animated Students Illustration */}
            <div ref={heroFigureWrapRef} className="relative lg:col-span-6 lg:-mr-6" style={{ perspective: '1200px' }}>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-full bg-[var(--ember)]/10 blur-3xl"
              />
              <div ref={heroFigureParallaxRef} className="cc-hero-figure-reveal relative">
                <figure
                  ref={heroFigureTiltRef}
                  data-testid="hero-illustration"
                  onPointerEnter={handleHeroPointerEnter}
                  onClick={handleHeroTap}
                  onPointerMove={handleHeroFigureTilt}
                  onPointerLeave={resetHeroFigureTilt}
                  className="relative overflow-hidden rounded-[16px]"
                >
                  <picture className="block cc-hero-img-blend">
                    <source srcSet="/images/students-hero.webp" type="image/webp" />
                    <img
                      src="/images/students-hero.png"
                      width={1024}
                      height={1024}
                      loading="eager"
                      fetchPriority="high"
                      alt="Three college students laughing on a campus lawn, one holding a clipboard, one waving, one with a backpack"
                      className={`cc-hero-img cc-hero-kenburns block w-full max-h-[520px] object-cover object-center ${
                        heroInView ? '' : 'is-paused'
                      }`}
                    />
                  </picture>

                  <span
                    aria-hidden="true"
                    className="cc-ember-pulse absolute bottom-3.5 left-3.5 h-2.5 w-2.5 rounded-full bg-[var(--ember)]"
                  />
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* 8.3 Live Ticker (Marquee) */}
        <section
          aria-label="Supported Campus Categories Ticker"
          className="cc-marquee border-y border-[var(--line)] bg-[var(--surface)] py-3.5 overflow-hidden"
        >
          <div className="cc-marquee-track items-center gap-6 px-4">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-6 font-mono-code text-xs uppercase tracking-widest text-[var(--paper-dim)]"
              >
                <span>{item}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--ember)]" aria-hidden="true" />
              </span>
            ))}
          </div>
        </section>

        {/* 8.4 "Speak, Track, Resolve" Pinned Story */}
        <section
          id="story"
          ref={storySectionRef}
          onPointerMove={handleSpotlightMove}
          className="border-b border-[var(--line)] bg-[var(--ink-2)] py-20 sm:py-24"
          style={{
            backgroundImage:
              'radial-gradient(320px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(255,122,61,0.08), transparent 75%)',
          }}
        >
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 md:grid-cols-12 lg:px-8">
            {/* Left Stage Labels + Ember Line */}
            <div className="relative pl-6 md:col-span-5">
              <div className="absolute left-0 top-1 bottom-1 w-[2px] bg-[var(--line)]">
                <div ref={storyLineRef} className="h-full w-full bg-[var(--ember)]" />
              </div>

              <div className="space-y-8">
                {STORY_STAGES.map((st, idx) => {
                  const isActive = activeStage === idx;
                  return (
                    <button
                      key={st.num}
                      type="button"
                      onClick={() => setActiveStage(idx)}
                      className="block w-full text-left transition-colors"
                    >
                      <span
                        className={`font-mono-code text-xs uppercase tracking-widest ${
                          isActive ? 'text-[var(--ember)]' : 'text-[var(--muted)]'
                        }`}
                      >
                        {st.num} {st.title}
                      </span>
                      <p
                        className={`mt-1.5 font-display text-2xl font-semibold transition-colors ${
                          isActive ? 'text-[var(--paper)]' : 'text-[var(--muted)]'
                        }`}
                      >
                        {st.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Interactive CSS/HTML UI Illustration */}
            <div className="md:col-span-7">
              <div className="rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-6 shadow-[var(--shadow-2)]">
                {activeStage === 0 && (
                  <div className="cc-page-enter space-y-4">
                    <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
                      <span className="font-mono-code text-xs text-[var(--ember)]">01 · SPEAK</span>
                      <span className="font-mono-code text-xs text-[var(--muted)]">Draft Ticket</span>
                    </div>
                    <div className="rounded-[8px] border border-[var(--line)] bg-[var(--ink)] p-4">
                      <p className="text-xs text-[var(--muted)]">Complaint Description</p>
                      <p className="mt-2 font-mono-code text-sm text-[var(--paper)] min-h-[2.5rem]">
                        {TYPED_DEMO_TEXT.slice(0, typedCount)}
                        <span className="inline-block w-1.5 h-4 ml-0.5 bg-[var(--ember)] align-middle" />
                      </p>
                    </div>
                  </div>
                )}

                {activeStage === 1 && (
                  <div className="cc-page-enter space-y-5">
                    <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
                      <span className="font-mono-code text-xs text-[var(--ember)]">02 · TRACK</span>
                      <span className="font-mono-code text-xs text-[var(--paper)]">CC-2026-1001</span>
                    </div>
                    <div className="flex items-center justify-between gap-2 py-4">
                      {['Submitted', 'Under Review', 'In Progress', 'Resolved'].map((dot, i) => (
                        <div key={dot} className="flex flex-1 flex-col items-center gap-2">
                          <span
                            className={`h-3.5 w-3.5 rounded-full ${
                              i <= 2 ? 'bg-[var(--ember)]' : 'bg-[var(--line)]'
                            }`}
                          />
                          <span className="font-mono-code text-[10px] text-[var(--paper-dim)]">{dot}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeStage === 2 && (
                  <div className="cc-page-enter space-y-4">
                    <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
                      <span className="font-mono-code text-xs text-[var(--sage)]">03 · RESOLVE</span>
                      <StatusStamp status="Resolved" />
                    </div>
                    <p className="text-sm text-[var(--paper-dim)]">
                      &ldquo;Replaced the 3rd-floor access point and verified campus Wi-Fi stability.&rdquo;
                    </p>
                    <p className="font-mono-code text-xs text-[var(--muted)]">— Campus IT Operations</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Dashed Drawing Divider */}
        <div className="cc-divider-draw h-[1px] w-full border-t border-dashed border-[var(--ember)]/35" />

        {/* 8.5 Category Gallery (Horizontal Scroll + Arrow Controls) */}
        <section id="categories" ref={gallerySectionRef} className="border-b border-[var(--line)] py-20 sm:py-24 overflow-hidden">
          <div className="mx-auto flex max-w-7xl items-end justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <div>
              <p className="font-mono-code text-xs uppercase tracking-widest text-[var(--ember)]">
                Department Routing
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[var(--paper)] sm:text-4xl">
                Every campus issue has a <em className="italic">home</em>.
              </h2>
            </div>

            <div className="hidden items-center gap-2 md:flex">
              <button
                type="button"
                aria-label="Scroll categories left"
                onClick={() => scrollGalleryBy(-320)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-[var(--line)] bg-[var(--surface)] text-[var(--paper)] hover:border-[var(--ember)]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Scroll categories right"
                onClick={() => scrollGalleryBy(320)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-[var(--line)] bg-[var(--surface)] text-[var(--paper)] hover:border-[var(--ember)]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={galleryScrollRef}
            tabIndex={0}
            aria-label="Complaint Categories Gallery"
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') scrollGalleryBy(300);
              if (e.key === 'ArrowLeft') scrollGalleryBy(-300);
            }}
            className="mt-10 overflow-x-auto snap-x snap-mandatory md:overflow-visible px-4 sm:px-6 lg:px-8 focus:outline-none"
          >
            <div ref={galleryTrackRef} className="flex gap-4 w-max">
              {GALLERY_CATEGORIES.map(({ code, icon: Icon, title, desc }) => (
                <div
                  key={code}
                  onPointerMove={(e) => handleTicketTilt(e, 0)}
                  onPointerLeave={(e) => resetTicketTilt(e, 0)}
                  className="cc-ticket snap-start w-72 sm:w-80 shrink-0 p-5 transition-transform duration-200 will-change-transform"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-code text-xs text-[var(--muted)]">{code}</span>
                    <Icon className="h-5 w-5 text-[var(--ember)]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-[var(--paper)]">{title}</h3>
                  <p className="mt-2 text-sm text-[var(--paper-dim)]">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="h-[2px] w-full bg-[var(--line)]">
              <div
                className="h-full bg-[var(--ember)] transition-all duration-100"
                style={{ width: `${Math.max(12, galleryProgress)}%` }}
              />
            </div>
          </div>
        </section>

        {/* 8.6 Qualitative Accountability Statements */}
        <section className="border-b border-[var(--line)] bg-[var(--ink-2)] py-20">
          <div className="mx-auto max-w-5xl space-y-6 px-4 sm:px-6 lg:px-8">
            {[
              { num: '01', line: 'Every complaint gets a ticket number.' },
              { num: '02', line: 'Every status change is recorded.' },
              { num: '03', line: 'A real person owns every case.' },
            ].map((item) => (
              <div key={item.num} className="flex items-baseline gap-5 border-b border-[var(--line)] pb-5">
                <span className="font-mono-code text-sm font-semibold text-[var(--ember)]">
                  {item.num}
                </span>
                <p className="font-display text-2xl font-semibold text-[var(--paper)] sm:text-4xl">
                  {item.line}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 8.7 "How Accountability Works" Timeline Fill */}
        <section id="accountability" className="border-b border-[var(--line)] py-20 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-semibold text-[var(--paper)] sm:text-4xl">
              How accountability works
            </h2>
            <div className="relative mt-10 pl-8">
              <div className="absolute left-2 top-0 bottom-0 w-[2px] bg-[var(--line)]">
                <div ref={timelineLineRef} className="h-full w-full bg-[var(--ember)]" />
              </div>

              <ol className="space-y-7">
                {ACCOUNTABILITY_NODES.map((node) => (
                  <li
                    key={node.status}
                    className="relative rounded-[14px] border border-[var(--line)] bg-[var(--surface)] p-5"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[30px] top-6 h-3 w-3 rounded-full border-2 bg-[var(--ink)]"
                      style={{ borderColor: node.color }}
                    />
                    <StatusStamp status={node.status} />
                    <p className="mt-3 text-sm text-[var(--paper-dim)]">{node.desc}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 8.8 Closing Call to Action */}
        <section className="closing-cta-section py-24 text-center">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <h2 className="font-display text-4xl font-semibold text-[var(--paper)] sm:text-5xl">
              {CLOSING_WORDS.map((word, idx) => (
                <span key={idx} className="closing-word inline-block mr-[0.26em]">
                  {word}
                </span>
              ))}
            </h2>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
              <Link
                to="/register"
                onPointerMove={handleMagneticMove}
                onPointerLeave={resetMagnetic}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-[8px] bg-[var(--ember)] px-7 py-3.5 text-sm font-semibold text-[#0E1210] shadow-[var(--shadow-2)] transition-transform duration-150 hover:bg-[var(--ember-hover)]"
              >
                <span>Submit a complaint</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <CareBot size={52} mood="happy" trackCursor />
            </div>
          </div>
        </section>
      </main>

      {/* 8.9 Editorial Footer */}
      <footer className="border-t border-[var(--line)] bg-[var(--ink-2)] pt-14 pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div data-testid="footer-wordmark" className="footer-wordmark overflow-hidden border-b border-[var(--line)] pb-6">
            <p className="font-display text-[clamp(3rem,12vw,9rem)] font-semibold leading-none tracking-tight text-[var(--paper)]">
              {FOOTER_LETTERS.map((char, idx) => (
                <span key={idx} className="footer-letter inline-block">
                  {char}
                </span>
              ))}
            </p>
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-4 text-xs text-[var(--muted)] sm:flex-row">
            <p>© {CURRENT_YEAR} CampusCare — Your Campus. Your Voice. Our Responsibility.</p>
            <div className="flex items-center gap-6">
              <Link to="/login" className="hover:text-[var(--paper)]">
                Login
              </Link>
              <Link to="/register" className="hover:text-[var(--paper)]">
                Register
              </Link>
              <Link to="/student/dashboard" className="hover:text-[var(--paper)]">
                Help &amp; Support
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
