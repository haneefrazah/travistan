import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const { t } = useTranslation();
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo('.hero-atmo', { opacity: 0 }, { opacity: 1, duration: 1.2 })
        .fromTo('.hero-mountain', { opacity: 0, yPercent: 6, scale: 1.06 }, { opacity: 1, yPercent: 0, scale: 1, duration: 1.4, stagger: 0.18 }, 0.2)
        .fromTo('.hero-eyebrow', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6 }, 1.4)
        .fromTo('.hero-line', { opacity: 0, yPercent: 110, rotateX: 12 }, { opacity: 1, yPercent: 0, rotateX: 0, duration: 0.9, stagger: 0.14 }, 1.6)
        .fromTo('.hero-sub', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7 }, 2.3)
        .fromTo('.hero-cta', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.1 }, 2.6)
        .fromTo('.hero-scrollcue', { opacity: 0 }, { opacity: 1, duration: 0.8 }, 3.1);

      // Scroll transformation: landscape pulls back, typography rises, layers drift
      gsap.to('.hero-stack', {
        scale: 1.18,
        yPercent: 6,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('.hero-type', {
        yPercent: -40,
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: '70% top', scrub: true },
      });
      gsap.to('.hero-mountain-far', {
        yPercent: -4,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('.hero-mountain-near', {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative h-svh min-h-[640px] overflow-hidden bg-[#12151E]">
      <div className="hero-stack absolute inset-0">
        <div className="hero-atmo absolute inset-0 bg-gradient-to-b from-[#1b2f6e] via-[#0F2D5E] to-[#12151E]" />
        <picture className="hero-mountain hero-mountain-far absolute inset-0 block">
          <source
            type="image/avif"
            srcSet="/img/hero-640.avif 640w, /img/hero-960.avif 960w, /img/hero-1280.avif 1280w, /img/hero-1600.avif 1600w"
            sizes="100vw"
          />
          <img
            src="/img/hero-1600.webp"
            srcSet="/img/hero-640.webp 640w, /img/hero-960.webp 960w, /img/hero-1280.webp 1280w, /img/hero-1600.webp 1600w"
            sizes="100vw"
            alt="Karakoram peaks above a deep valley"
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
        </picture>

        <svg className="hero-mountain hero-mountain-near absolute inset-x-0 bottom-0 w-full text-[#16265c]" viewBox="0 0 1440 340" preserveAspectRatio="none" aria-hidden="true">
          <path fill="currentColor" fillOpacity="0.45" d="M0 230 L140 140 L300 215 L470 105 L640 195 L800 90 L980 185 L1150 130 L1300 200 L1440 145 V340 H0 Z" />
        </svg>
        <svg className="hero-mountain absolute inset-x-0 bottom-0 w-full text-[#0F2D5E]" viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden="true">
          <path fill="currentColor" fillOpacity="0.85" d="M0 200 L170 115 L340 190 L540 90 L720 178 L910 70 L1110 172 L1290 112 L1440 165 V260 H0 Z" />
        </svg>

        <div className="absolute inset-0 bg-gradient-to-b from-[#12151E]/60 via-transparent to-[#12151E]/85" />
      </div>

      <div className="hero-type relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        <p className="hero-eyebrow text-golden tracking-[0.45em] text-[11px] sm:text-xs font-semibold uppercase mb-6">
          {t('hero.eyebrow')}
        </p>
        <h1 className="text-white font-bold leading-[0.98] tracking-tight text-5xl sm:text-7xl lg:text-8xl uppercase">
          <span className="block overflow-hidden pb-1">
            <span className="hero-line block">THE NORTH</span>
          </span>
          <span className="block overflow-hidden pb-1">
            <span className="hero-line block">IS CALLING.</span>
          </span>
        </h1>
        <p className="hero-sub mt-6 text-white/85 text-base sm:text-xl max-w-xl">
          <span className="text-golden-light font-semibold">Know before you go.</span>{' '}
          Discover Northern Pakistan with local expertise, clearer road information, and trusted connections to the people who know these mountains best.
        </p>
        <div className="mt-9 flex flex-col sm:flex-row gap-4">
          <Link to="/guides" className="hero-cta group inline-flex items-center justify-center gap-3 rounded-full bg-golden px-8 py-4 text-sm font-bold tracking-widest text-[#12151E] transition-transform hover:scale-[1.03]">
            EXPLORE THE NORTH
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
          <Link to="/road-status" className="hero-cta inline-flex items-center justify-center rounded-full border border-white/50 px-8 py-4 text-sm font-bold tracking-widest text-white transition-colors hover:bg-white/10">
            CHECK ROAD STATUS
          </Link>
        </div>
      </div>

      <div className="hero-scrollcue absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/70">
        <span className="text-[10px] tracking-[0.4em] uppercase">Scroll to explore</span>
        <span className="block h-10 w-px bg-white/50 origin-top animate-pulse" />
      </div>
    </section>
  );
}
