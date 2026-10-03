import { useState } from 'react';

const PLACES = [
  { name: 'Gilgit', x: 52, y: 44 },
  { name: 'Hunza', x: 38, y: 24 },
  { name: 'Skardu', x: 74, y: 52 },
  { name: 'Nagar', x: 33, y: 30 },
  { name: 'Ghizer', x: 47, y: 16 },
  { name: 'Astore', x: 63, y: 38 },
  { name: 'Chitral', x: 18, y: 20 },
];

export default function JourneyMap() {
  const [active, setActive] = useState(PLACES[0].name);

  return (
    <section className="bg-[#12151E] text-white py-28 sm:py-36 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        <p className="text-golden tracking-[0.4em] text-[11px] font-semibold uppercase mb-5">The Journey</p>
        <h2 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.02] max-w-2xl">
          A country of valleys, seen from above.
        </h2>

        <div className="mt-14 relative rounded-3xl border border-white/10 bg-[#0d1020] p-4 sm:p-10">
          <svg viewBox="0 0 100 70" className="w-full" role="img" aria-label="Stylized map of Northern Pakistan">
            <defs>
              <pattern id="mapcontours" width="8" height="5" patternUnits="userSpaceOnUse">
                <path d="M0 4 C 2 2, 5 5, 8 3" fill="none" stroke="#F7F5F2" strokeOpacity="0.07" strokeWidth="0.25" />
              </pattern>
            </defs>
            <rect width="100" height="70" fill="url(#mapcontours)" />
            <path d="M10 55 C 25 40, 45 48, 60 40 S 85 30, 95 38" fill="none" stroke="#E8A020" strokeOpacity="0.5" strokeWidth="0.5" strokeDasharray="1.5 1.5" />
            {PLACES.map((p) => {
              const isActive = active === p.name;
              return (
                <g
                  key={p.name}
                  onMouseEnter={() => setActive(p.name)}
                  onFocus={() => setActive(p.name)}
                  tabIndex={0}
                  role="button"
                  aria-label={p.name}
                  className="cursor-pointer outline-none"
                >
                  <circle cx={p.x} cy={p.y} r={isActive ? 2.4 : 1.4} fill={isActive ? '#E8A020' : '#F7F5F2'} className="transition-all duration-300" />
                  {isActive && <circle cx={p.x} cy={p.y} r="4.5" fill="none" stroke="#E8A020" strokeOpacity="0.5" />}
                  <text
                    x={p.x}
                    y={p.y - 4}
                    textAnchor="middle"
                    className={`fill-current text-[3px] font-semibold uppercase tracking-wider transition-opacity ${isActive ? 'text-golden' : 'text-white/50'}`}
                  >
                    {p.name}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="mt-6 flex items-center justify-between text-sm text-white/60">
            <p>
              Viewing: <span className="text-golden font-semibold">{active}</span>
            </p>
            <p className="hidden sm:block">Hover or tap a location</p>
          </div>
        </div>
      </div>
    </section>
  );
}
