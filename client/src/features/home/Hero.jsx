import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Button from '../../components/ui/Button';

const HERO_SRC = 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=72';
const HERO_WIDTHS = [640, 960, 1280, 1920];

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="relative isolate">
      <div className="absolute inset-0 -z-10">
        <img
          src={`${HERO_SRC}&w=1280`}
          srcSet={HERO_WIDTHS.map((w) => `${HERO_SRC}&w=${w} ${w}w`).join(', ')}
          sizes="100vw"
          alt=""
          width={1920}
          height={1280}
          className="w-full h-full object-cover"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-karakoram/85 via-karakoram/70 to-karakoram/55" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 sm:py-36 text-center">
        <h1 className="text-4xl sm:text-6xl font-bold text-white leading-tight mb-4 drop-shadow-sm">
          {t('hero.headline')}
        </h1>
        <p className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto mb-8">
          {t('hero.subheading')}
        </p>
        <div className="flex flex-col sm:flex-row gap-5 justify-center">
          <Button as={Link} to="/road-status" variant="accent" size="lg">
            {t('hero.ctaRoad')}
          </Button>
          <Button
            as={Link}
            to="/guides"
            variant="primary"
            size="lg"
            className="bg-white/30 backdrop-blur-md hover:bg-white/45 border-2 border-white/70 hover:border-white/90 shadow-xl"
          >
            {t('hero.ctaGuide')}
          </Button>
        </div>
      </div>
    </section>
  );
}
