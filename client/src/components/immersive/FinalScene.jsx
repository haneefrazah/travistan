import { Link } from 'react-router-dom';

export default function FinalScene() {
  return (
    <section className="relative bg-[#12151E] text-white py-32 sm:py-44 overflow-hidden">
      <svg className="absolute inset-x-0 top-0 w-full text-white/10" viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true">
        <path fill="none" stroke="currentColor" strokeWidth="1.5" d="M0 140 L160 70 L330 130 L520 40 L700 115 L890 30 L1080 105 L1260 60 L1440 120" />
      </svg>
      <svg className="absolute inset-x-0 bottom-0 w-full text-[#0F2D5E]" viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true">
        <path fill="currentColor" fillOpacity="0.7" d="M0 160 L180 90 L360 150 L560 70 L740 145 L940 60 L1140 140 L1300 95 L1440 135 V220 H0 Z" />
      </svg>

      <div className="relative max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-4xl sm:text-6xl font-bold uppercase tracking-tight leading-[1.02]">
          Your journey north<br />starts with knowing<br />the way.
        </h2>
        <Link
          to="/guides"
          className="mt-12 inline-flex items-center gap-3 rounded-full bg-golden px-10 py-5 text-sm font-bold tracking-widest text-[#12151E] transition-transform hover:scale-[1.03]"
        >
          EXPLORE TRAVISTAN →
        </Link>
      </div>
    </section>
  );
}
