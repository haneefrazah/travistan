import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const STOPS = ['Islamabad', 'Chilas', 'Gilgit', 'Hunza'];

export default function NotStraightLine() {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      el.querySelectorAll('.route-path').forEach((p) => {
        p.style.strokeDashoffset = '0';
      });
      return undefined;
    }

    const ctx = gsap.context(() => {
      el.querySelectorAll('.ns-line').forEach((line, i) => {
        gsap.fromTo(
          line,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: line, start: 'top 85%', once: true },
            delay: i * 0.08,
          }
        );
      });

      const path = el.querySelector('.route-path');
      if (path) {
        const len = path.getTotalLength();
        path.style.strokeDasharray = String(len);
        gsap.fromTo(
          path,
          { strokeDashoffset: len },
          {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top 70%', end: 'bottom 60%', scrub: true },
          }
        );
      }

      gsap.to('.contour-field', {
        backgroundPosition: '60px 40px',
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative py-32 sm:py-44 bg-[#F7F5F2] overflow-hidden">
      <svg className="absolute inset-0 h-full w-full text-karakoram/10" aria-hidden="true">
        <defs>
          <pattern id="contours" width="120" height="80" patternUnits="userSpaceOnUse">
            <path d="M0 60 C 30 40, 60 80, 120 55" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <path d="M0 30 C 30 10, 70 50, 120 25" fill="none" stroke="currentColor" strokeWidth="1.2" />
          </pattern>
        </defs>
        <rect className="contour-field" width="100%" height="100%" fill="url(#contours)" />
      </svg>

      <div className="relative max-w-5xl mx-auto px-4">
        <h2 className="uppercase font-bold tracking-tight text-karakoram leading-[0.95] text-5xl sm:text-7xl lg:text-8xl">
          {['THE NORTH', 'IS NOT A', 'STRAIGHT LINE.'].map((line) => (
            <span key={line} className="block overflow-hidden pb-2">
              <span className="ns-line block">{line}</span>
            </span>
          ))}
        </h2>

        <div className="mt-16 relative">
          <svg viewBox="0 0 1000 220" className="w-full" aria-hidden="true">
            <path
              className="route-path"
              d="M40 180 C 180 60, 300 190, 460 110 S 720 40, 960 90"
              fill="none"
              stroke="#E8A020"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            {[
              [40, 180],
              [320, 141],
              [640, 95],
              [960, 90],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="6" fill="#0F2D5E" />
            ))}
          </svg>
          <div className="flex justify-between text-[11px] sm:text-xs font-semibold tracking-widest text-karakoram/70 uppercase -mt-1">
            {STOPS.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
