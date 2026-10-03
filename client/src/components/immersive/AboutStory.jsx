import { Link } from 'react-router-dom';

export default function AboutStory() {
  return (
    <section className="relative bg-[#F7F5F2] py-28 sm:py-36 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <p className="text-mountain tracking-[0.4em] text-[11px] font-semibold uppercase mb-6">Why Travistan</p>
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-karakoram tracking-tight leading-[1.08]">
          The North is beautiful.
          <br />
          <span className="text-gray-400">But beauty doesn't tell you whether the road is open.</span>
        </h2>
        <p className="mt-8 text-lg text-gray-600 max-w-2xl mx-auto">
          That is the problem Travistan exists to solve — honest road information, real local providers, and one
          calm place to plan.
        </p>
        <Link to="/about" className="mt-10 inline-flex items-center gap-2 text-sm font-bold tracking-widest text-karakoram border-b-2 border-golden pb-1">
          READ OUR STORY →
        </Link>
      </div>
    </section>
  );
}
