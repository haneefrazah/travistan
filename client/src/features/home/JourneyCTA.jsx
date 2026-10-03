import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Button from '../../components/ui/Button';

export default function JourneyCTA() {
  const { t } = useTranslation();

  return (
    <section className="relative py-24 sm:py-32 bg-karakoram text-white overflow-hidden">
      <svg
        className="absolute inset-x-0 top-0 w-full text-golden opacity-40"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          d="M0 80 L140 30 L300 70 L480 15 L640 60 L820 10 L1010 55 L1180 25 L1330 65 L1440 35"
        />
      </svg>

      <div className="relative max-w-4xl mx-auto px-4 text-center">
        <h2 data-reveal className="text-3xl sm:text-5xl font-bold leading-tight mb-10">
          {t('cta.title')}
        </h2>
        <div data-reveal className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button as={Link} to="/road-status" variant="accent" size="lg">
            {t('hero.ctaRoad')}
          </Button>
          <Button
            as={Link}
            to="/guides"
            variant="primary"
            size="lg"
            className="bg-white/10 border-2 border-white/40 hover:bg-white/20"
          >
            {t('cta.guides')}
          </Button>
          <Button
            as={Link}
            to="/contact"
            variant="primary"
            size="lg"
            className="bg-white/10 border-2 border-white/40 hover:bg-white/20"
          >
            {t('cta.contact')}
          </Button>
        </div>
      </div>
    </section>
  );
}
