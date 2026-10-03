import { Link } from 'react-router-dom';
import { titleCase } from '../../lib/format';

export default function PeopleSection({ guides }) {
  const items = (guides || []).slice(0, 4);

  return (
    <section className="bg-[#F7F5F2] py-28 sm:py-36 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        <p className="text-mountain tracking-[0.4em] text-[11px] font-semibold uppercase mb-5">The People</p>
        <h2 className="text-4xl sm:text-6xl font-bold text-karakoram tracking-tight uppercase leading-[1.02]">
          The North<br />has people<br />who know it.
        </h2>

        <div className="mt-14 grid sm:grid-cols-2 gap-6 sm:gap-10">
          {items.map((g, i) => (
            <Link
              key={g.id || g.slug}
              to={`/guides/${g.slug}`}
              className={`group block ${i % 2 === 1 ? 'sm:mt-16' : ''}`}
            >
              <div className="overflow-hidden rounded-2xl bg-karakoram/5">
                {g.photoUrl ? (
                  <img
                    src={g.photoUrl}
                    srcSet={g.photoSrcSet || undefined}
                    sizes="(min-width: 640px) 45vw, 90vw"
                    alt={g.name}
                    loading="lazy"
                    className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                  />
                ) : (
                  <div className="w-full aspect-[4/3] grid place-items-center text-5xl bg-karakoram/5">🧭</div>
                )}
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <h3 className="text-xl font-bold text-karakoram group-hover:text-mountain transition-colors">{g.name}</h3>
                <span className="text-[11px] font-bold tracking-[0.25em] text-golden-strong uppercase">
                  {g.type === 'agency' ? 'Agency' : g.type === 'rental' ? 'Rental' : 'Guide'}
                </span>
              </div>
              <p className="text-sm text-gray-500 mt-1">{titleCase(g.location)} · View profile →</p>
            </Link>
          ))}
          {items.length === 0 && (
            <p className="text-gray-500">Provider listings are unavailable right now.</p>
          )}
        </div>

        <div className="mt-14">
          <Link to="/guides" className="inline-flex items-center gap-3 rounded-full border-2 border-karakoram px-8 py-4 text-xs font-bold tracking-widest text-karakoram hover:bg-karakoram hover:text-white transition-colors">
            EXPLORE GUIDES & AGENCIES →
          </Link>
        </div>
      </div>
    </section>
  );
}
