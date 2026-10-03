import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Button from '../../components/ui/Button';
import HeroScene from './HeroScene';

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="relative isolate min-h-[92svh] flex items-center">
      <HeroScene />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 sm:py-36 w-full">
        <p data-reveal className="text-golden-light tracking-[0.35em] text-xs sm:text-sm font-semibold uppercase mb-6">
          {t('hero.eyebrow')}
        </p>
        <h1 data-reveal className="whitespace-pre-line text-4xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-6 max-w-3xl drop-shadow-sm">
          {t('hero.headline')}
        </h1>
        <p data-reveal className="text-lg sm:text-xl text-white/90 max-w-xl mb-10">
          {t('hero.subheading')}
        </p>
        <div data-reveal className="flex flex-col sm:flex-row gap-4">
          <Button as={Link} to="/guides" variant="accent" size="lg">
            {t('hero.ctaExplore')}
          </Button>
          <Button
            as={Link}
            to="/road-status"
            variant="primary"
            size="lg"
            className="bg-white/15 backdrop-blur-md hover:bg-white/30 border-2 border-white/60 text-white shadow-xl"
          >
            {t('hero.ctaRoad')}
          </Button>
        </div>
      </div>
    </section>
  );
}
