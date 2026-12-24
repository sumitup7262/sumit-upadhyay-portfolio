import {useEffect, useRef, useState} from 'react';
import {ArrowUpRight, Menu, Play, X} from 'lucide-react';
import {CORE_WORDMARKS, HERO_MEDIA, NAV_LINKS, STUDENT_PROFILE} from '../data/portfolioData';
import {PetalCanvas} from './PetalCanvas';

interface HeroSectionProps {
  onOpenIntro: () => void;
}

export function HeroSection({onOpenIntro}: HeroSectionProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const parallaxRef = useRef<HTMLDivElement | null>(null);
  const targetOffset = useRef({x: 0, y: 0});
  const currentOffset = useRef({x: 0, y: 0});

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      return;
    }

    let rafId = 0;

    const handlePointerMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      targetOffset.current = {
        x: Math.max(-8, Math.min(8, -nx * 8)),
        y: Math.max(-8, Math.min(8, -ny * 8)),
      };
    };

    const animateParallax = () => {
      currentOffset.current.x += (targetOffset.current.x - currentOffset.current.x) * 0.06;
      currentOffset.current.y += (targetOffset.current.y - currentOffset.current.y) * 0.06;
      if (parallaxRef.current) {
        parallaxRef.current.style.transform = `translate3d(${currentOffset.current.x.toFixed(2)}px, ${currentOffset.current.y.toFixed(2)}px, 0)`;
      }
      rafId = window.requestAnimationFrame(animateParallax);
    };

    window.addEventListener('mousemove', handlePointerMove, {passive: true});
    rafId = window.requestAnimationFrame(animateParallax);

    return () => {
      window.removeEventListener('mousemove', handlePointerMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#6da6d4] text-white"
    >
      {/* Full-bleed painterly backdrop with parallax + slow Ken Burns zoom */}
      <div
        ref={parallaxRef}
        className="pointer-events-none absolute -inset-4 z-0"
        aria-hidden="true"
      >
        <img
          src={HERO_MEDIA.background}
          alt="Sunlit cosmos flower meadow, rolling green hills, reflective lake, cumulus clouds, and cherry blossom branches"
          referrerPolicy="no-referrer"
          className="hero-ken-burns h-full w-full object-cover object-center"
        />
      </div>

      {/* Measured contrast scrim so crisp white typography remains legible over clouds */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            'radial-gradient(ellipse 68% 48% at 50% 45%, rgba(16, 40, 62, 0.34) 0%, rgba(16, 40, 62, 0.14) 55%, rgba(16, 40, 62, 0.0) 100%), linear-gradient(180deg, rgba(16, 36, 56, 0.24) 0%, rgba(16, 36, 56, 0.14) 38%, rgba(16, 36, 56, 0.22) 72%, rgba(16, 36, 56, 0.56) 100%)',
        }}
      />

      {/* Low-density falling cherry-blossom petals */}
      <PetalCanvas />

      {/* Top Navigation Bar */}
      <header
        className={`enter-stagger fixed top-0 right-0 left-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'bg-[#102030]/45 backdrop-blur-md [-webkit-backdrop-filter:blur(12px)] border-b border-white/15 py-3'
            : 'py-5'
        }`}
        style={{animationDelay: '0ms'}}
      >
        <div
          className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4"
          style={{paddingInline: 'clamp(20px, 5vw, 64px)'}}
        >
          {/* Left: circular white logo badge with abstract black slash/leaf SVG mark */}
          <a
            href="#home"
            aria-label="Sumit Upadhyay — Home"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#111111] shadow-[0_6px_20px_rgba(0,0,0,0.16)] transition-transform duration-200 hover:-translate-y-0.5"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M17.5 4.5C12.2 5.2 7.4 9.1 6.2 14.8C5.9 16.4 6.1 17.9 6.6 19.3C8.5 18.8 10.6 17.6 12.1 15.8C13.7 13.9 14.8 11.4 17.5 4.5Z"
                fill="#111111"
              />
              <path
                d="M5.5 19.5C8.8 15.4 12.2 12.2 16.6 9.2"
                stroke="#ffffff"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </a>

          {/* Right cluster: glass nav pill + attached white CTA pill (desktop >900px) */}
          <div className="hidden items-center gap-2.5 min-[901px]:flex">
            <nav
              aria-label="Primary navigation"
              className="glass-dark flex items-center gap-0.5 rounded-full px-1.5 py-1.5 lg:gap-1 lg:px-2"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="whitespace-nowrap shrink-0 rounded-full px-2.5 py-2 text-[13.5px] font-medium text-white/95 transition-colors duration-200 hover:bg-white/15 hover:text-white lg:px-3.5 lg:text-[14px]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <a
              href="#contact"
              className="whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 rounded-full bg-white px-[22px] py-3 text-[14px] font-semibold text-[#111111] shadow-[0_6px_22px_rgba(0,0,0,0.16)] transition-all duration-200 hover:-translate-y-0.5 hover:opacity-95"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </a>
          </div>

          {/* Mobile ≤900px controls: CTA + Hamburger toggle */}
          <div className="flex items-center gap-2 min-[901px]:hidden">
            <a
              href="#contact"
              className="whitespace-nowrap shrink-0 inline-flex items-center gap-1 rounded-full bg-white px-4 py-2.5 text-[13px] font-semibold text-[#111111] shadow-sm transition-transform duration-200 active:scale-[0.98]"
            >
              <span>Contact</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="glass-dark flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white transition-colors duration-200 hover:bg-black/45"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile slide-down glass menu panel */}
        {menuOpen && (
          <div
            className="mx-auto mt-3 max-w-[1440px] min-[901px]:hidden"
            style={{paddingInline: 'clamp(20px, 5vw, 64px)'}}
          >
            <nav
              aria-label="Mobile navigation"
              className="glass-dark modal-panel-in flex flex-col gap-1 rounded-3xl p-3"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="rounded-2xl px-4 py-3 text-[15px] font-medium text-white transition-colors duration-150 hover:bg-white/15"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={handleNavClick}
                className="mt-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-white px-5 py-3 text-[14px] font-semibold text-[#111111]"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* Spacer for fixed top bar so hero stays optically centered */}
      <div className="h-20 shrink-0" aria-hidden="true" />

      {/* Centered Hero Core Content */}
      <div
        className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center justify-center text-center"
        style={{paddingInline: 'clamp(20px, 5vw, 64px)'}}
      >
        {/* Announcement Badge Pill */}
        <div
          className="enter-stagger glass-dark-subtle mb-7 inline-flex max-w-full flex-wrap items-center justify-center gap-2.5 rounded-full py-[5px] pr-3.5 pl-[5px]"
          style={{animationDelay: '120ms'}}
        >
          <span className="shrink-0 rounded-full bg-white px-3 py-1 text-[12px] font-semibold leading-none text-[#111111]">
            Final Year
          </span>
          <span className="text-[13px] font-medium tracking-[0.01em] text-white/95 sm:text-[14px]">
            {STUDENT_PROFILE.program} · {STUDENT_PROFILE.semester} · {STUDENT_PROFILE.college}
          </span>
        </div>

        {/* Two-line monumental italic serif display headline */}
        <h1
          className="hero-headline-shadow text-balance font-serif italic font-medium tracking-[-0.015em] text-white"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.55rem, 7vw, 6rem)',
            lineHeight: 1.02,
          }}
        >
          <span className="enter-stagger block" style={{animationDelay: '240ms'}}>
            {STUDENT_PROFILE.name}
          </span>
          <span
            className="enter-stagger mt-1 block sm:mt-0"
            style={{animationDelay: '340ms'}}
          >
            Code &amp; Craft
          </span>
        </h1>

        {/* Concise sub-copy */}
        <p
          className="enter-stagger hero-copy-shadow mt-6 max-w-[640px] text-[15.5px] leading-[1.6] text-white/95 sm:text-[18px]"
          style={{animationDelay: '460ms'}}
        >
          Final-year Diploma in Computer Science &amp; Engineering student at{' '}
          {STUDENT_PROFILE.college}, building clean web applications, practical
          software tools, and thoughtful digital experiences.
        </p>

        {/* CTA Row */}
        <div
          className="enter-stagger mt-7 flex flex-col items-center justify-center gap-4 sm:flex-row"
          style={{animationDelay: '580ms'}}
        >
          <a
            href="#projects"
            className="glass-light whitespace-nowrap inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-[26px] py-3.5 text-[15px] font-medium text-white shadow-[0_8px_28px_rgba(0,0,0,0.14)] transition-all duration-200 hover:-translate-y-0.5"
          >
            <span>Explore Projects</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onOpenIntro}
            className="hero-copy-shadow whitespace-nowrap inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-2.5 text-[15px] font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:opacity-85"
          >
            <Play className="h-3.5 w-3.5 fill-white" aria-hidden="true" />
            <span>Quick Intro</span>
          </button>
        </div>
      </div>

      {/* Bottom Partner / Core Stack Strip */}
      <div
        className="enter-stagger relative z-20 mx-auto flex w-full max-w-[1440px] flex-col items-center gap-5 pb-10 pt-8 sm:pb-12"
        style={{
          paddingInline: 'clamp(20px, 5vw, 64px)',
          animationDelay: '720ms',
        }}
      >
        <div className="glass-dark-subtle rounded-full px-4 py-1.5 text-center text-[11.5px] font-medium tracking-[0.01em] text-white/95 sm:text-[12px]">
          Core technologies &amp; languages I build with
        </div>

        <ul
          aria-label="Core technologies"
          className="flex flex-wrap items-center justify-center gap-x-[clamp(24px,6vw,72px)] gap-y-3"
        >
          {CORE_WORDMARKS.map((name) => (
            <li
              key={name}
              className="hero-copy-shadow select-none italic text-white/90 transition-opacity duration-200 hover:opacity-100"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(20px, 2.4vw, 30px)',
                letterSpacing: '0.01em',
              }}
            >
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
