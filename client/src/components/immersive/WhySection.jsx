const ITEMS = [
  {
    n: '01',
    title: 'KNOW THE ROAD.',
    body: 'Live, locally-informed status on the passes and routes before you leave.',
  },
  {
    n: '02',
    title: 'FIND LOCAL PEOPLE.',
    body: 'Guides, agencies and providers who actually know these mountains.',
  },
  {
    n: '03',
    title: 'GO WITH CONFIDENCE.',
    body: 'Travel smarter, with fewer surprises and better decisions.',
  },
];

export default function WhySection() {
  return (
    <section className="bg-white py-28 sm:py-40">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-karakoram uppercase leading-[0.95]">
          Travel<br />without<br /><span className="text-mountain">guesswork.</span>
        </h2>

        <div className="mt-20 space-y-16">
          {ITEMS.map((it) => (
            <div key={it.n} className="grid sm:grid-cols-[80px_1fr] gap-4 sm:gap-10 items-baseline">
              <span className="text-golden-strong font-bold tracking-widest">{it.n}</span>
              <div>
                <h3 className="text-3xl sm:text-5xl font-bold text-karakoram tracking-tight">{it.title}</h3>
                <p className="mt-3 text-gray-500 max-w-xl">{it.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
