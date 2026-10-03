export default function PageHero({ eyebrow, title, subtitle }) {
  return (
    <section className="relative bg-[#12151E] text-white pt-32 pb-16 overflow-hidden">
      <svg className="absolute inset-x-0 bottom-0 w-full text-white/10" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true">
        <path fill="none" stroke="currentColor" strokeWidth="1.5" d="M0 120 L160 55 L320 105 L520 30 L700 95 L880 25 L1080 85 L1260 45 L1440 95" />
      </svg>
      <div className="relative max-w-6xl mx-auto px-4">
        <p className="text-golden tracking-[0.4em] text-[11px] font-semibold uppercase mb-4">{eyebrow}</p>
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight uppercase leading-[1.02] max-w-3xl">{title}</h1>
        {subtitle && <p className="mt-4 text-white/70 max-w-xl">{subtitle}</p>}
      </div>
    </section>
  );
}
