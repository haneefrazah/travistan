import { useEffect, useRef } from 'react';

/**
 * Layered 2.5D landscape built from the real hero photo + stylized SVG
 * ridgelines/haze. Pointer parallax on fine-pointer devices; all motion
 * disabled under prefers-reduced-motion.
 */
export default function HeroScene() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (reduce || !fine) return;

    let raf = 0;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--px', x.toFixed(3));
        el.style.setProperty('--py', y.toFixed(3));
      });
    };
    el.addEventListener('pointermove', onMove);
    return () => {
      el.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="hero-scene absolute inset-0 overflow-hidden" aria-hidden="true">
      <picture className="absolute inset-0 hero-layer" style={{ '--depth': 0.35 }}>
        <source
          type="image/avif"
          srcSet="/img/hero-640.avif 640w, /img/hero-960.avif 960w, /img/hero-1280.avif 1280w, /img/hero-1600.avif 1600w"
          sizes="100vw"
        />
        <img
          src="/img/hero-1600.webp"
          srcSet="/img/hero-640.webp 640w, /img/hero-960.webp 960w, /img/hero-1280.webp 1280w, /img/hero-1600.webp 1600w"
          sizes="100vw"
          alt=""
          width={1600}
          height={900}
          fetchPriority="high"
          className="w-full h-full object-cover scale-105"
        />
      </picture>

      <svg
        className="hero-layer absolute inset-x-0 bottom-0 w-full hero-ridge-far text-[#16265c]"
        style={{ '--depth': 0.7 }}
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          fillOpacity="0.28"
          d="M0 220 L120 150 L260 210 L420 110 L560 190 L720 90 L880 180 L1040 120 L1200 200 L1330 140 L1440 190 V320 H0 Z"
        />
      </svg>

      <svg
        className="hero-layer absolute inset-x-0 bottom-0 w-full hero-ridge-near text-[#0F2D5E]"
        style={{ '--depth': 1.15 }}
        viewBox="0 0 1440 260"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          fillOpacity="0.55"
          d="M0 190 L160 120 L320 185 L520 95 L700 175 L900 80 L1100 170 L1280 115 L1440 165 V260 H0 Z"
        />
      </svg>

      <div className="hero-cloud hero-cloud-a" />
      <div className="hero-cloud hero-cloud-b" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F2D5E]/80 via-[#0F2D5E]/35 to-[#0F2D5E]/70" />
    </div>
  );
}
