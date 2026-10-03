import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { resolveRoadStatus } from '../../lib/constants';
import { useRoads } from '../../hooks/useRoads';

const STATUS_STYLE = {
  open: { dot: '#2A8F5D', label: 'OPEN' },
  caution: { dot: '#E8A020', label: 'RISKY' },
  closed: { dot: '#DC2626', label: 'CLOSED' },
};

export default function RoadSignature() {
  const { roads, loading } = useRoads();

  const items = useMemo(() => (roads || []).slice(0, 6), [roads]);

  return (
    <section className="bg-[#0d2748] text-white py-28 sm:py-36 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        <p className="text-golden tracking-[0.4em] text-[11px] font-semibold uppercase mb-5">Road Intelligence</p>
        <h2 className="text-4xl sm:text-6xl font-bold tracking-tight uppercase leading-[1.02]">
          Know the road<br />before you take it.
        </h2>

        <div className="mt-16 grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <svg viewBox="0 0 500 460" className="w-full max-w-md mx-auto" aria-hidden="true">
              <path d="M60 420 C 140 340, 80 260, 160 190 S 300 120, 260 60 S 380 30, 440 50" fill="none" stroke="#F7F5F2" strokeOpacity="0.15" strokeWidth="10" strokeLinecap="round" />
              <path d="M60 420 C 140 340, 80 260, 160 190 S 300 120, 260 60 S 380 30, 440 50" fill="none" stroke="#E8A020" strokeOpacity="0.8" strokeWidth="2" strokeDasharray="8 10" />
              {[
                [60, 420],
                [160, 190],
                [260, 60],
                [440, 50],
              ].map(([cx, cy], i) => (
                <circle key={i} cx={cx} cy={cy} r="5" fill="#E8A020" />
              ))}
            </svg>
          </div>

          <ul className="divide-y divide-white/10">
            {loading && <li className="py-5 text-white/50">Loading road status…</li>}
            {!loading && items.length === 0 && <li className="py-5 text-white/50">Road information is unavailable right now.</li>}
            {items.map((road) => {
              const s = STATUS_STYLE[resolveRoadStatus(road)] || STATUS_STYLE.caution;
              return (
                <li key={road.id || road.slug} className="py-5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ background: s.dot }} />
                    <div className="min-w-0">
                      <p className="font-semibold truncate">{road.name}</p>
                      <p className="text-xs text-white/50 uppercase tracking-widest">{road.region}</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold tracking-[0.25em]" style={{ color: s.dot }}>
                    {s.label}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-12">
          <Link to="/road-status" className="inline-flex items-center gap-3 rounded-full bg-golden px-8 py-4 text-xs font-bold tracking-widest text-[#12151E]">
            EXPLORE ROAD STATUS →
          </Link>
        </div>
      </div>
    </section>
  );
}
