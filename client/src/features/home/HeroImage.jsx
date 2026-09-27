const WIDTHS = [640, 960, 1280, 1600];

const srcSet = (format) =>
  WIDTHS.map((w) => `/img/hero-${w}.${format} ${w}w`).join(', ');

export default function Hero() {
  return (
    <picture>
      <source type="image/avif" srcSet={srcSet('avif')} sizes="100vw" />
      <source type="image/webp" srcSet={srcSet('webp')} sizes="100vw" />
      <img
        src="/img/hero-1280.webp"
        srcSet={srcSet('webp')}
        sizes="100vw"
        alt=""
        width={1600}
        height={1067}
        className="w-full h-full object-cover"
        loading="eager"
        fetchPriority="high"
        decoding="async"
      />
    </picture>
  );
}
