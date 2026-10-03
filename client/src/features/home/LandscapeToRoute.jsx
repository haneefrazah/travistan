import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Button from '../../components/ui/Button';

/**
 * Cartographic transition: contour lines + a route path drawing on scroll-reveal.
 */
export default function LandscapeToRoute() {
  const { t } = useTranslation();

  return (
    <section className="relative py-24 sm:py-32 bg-[#F7F5F2] overflow-hidden">
      <svg
        className="absolute inset-0 w-full h-full opacity-60"
        viewBox="0 0 1440 600"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g fill="none" stroke="#0F2D5E" strokeOpacity="0.14" strokeWidth="1.5">
          <path d="M-40 520 C 200 460, 320 560, 560 500 S 1000 420, 1500 500" />
          <path d="M-40 450 C 180 390, 340 490, 580 430 S 1020 350, 1500 430" />
          <path d="M-40 380 C 160 320, 360 420, 600 360 S 1040 280, 1500 360" />
          <path d="M-40 310 C 140 250, 380 350, 620 290 S 1060 210, 1500 290" />
          <path d="M-40 240 C 120 180, 400 280, 640 220 S 1080 140, 1500 220" />
        </g>
        <path
          className="route-draw"
          d="M80 540 C 300 480, 480 420, 700 330 S 1120 200, 1360 120"
          fill="none"
          stroke="#E8A020"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="6 10"
        />
        <circle cx="1360" cy="120" r="7" fill="#1E6B45" />
        <circle cx="80" cy="540" r="7" fill="#0F2D5E" />
      </svg>

      <div className="relative max-w-3xl mx-auto px-4 text-center">
        <p data-reveal className="text-mountain tracking-[0.3em] text-xs font-semibold uppercase mb-5">
          {t('route.eyebrow')}
        </p>
        <h2 data-reveal className="text-3xl sm:text-5xl font-bold text-karakoram leading-tight mb-5">
          {t('route.title')}
        </h2>
        <p data-reveal className="text-gray-600 text-lg mb-8">
          {t('route.body')}
        </p>
        <Button as={Link} to="/road-status" variant="accent" size="lg">
          {t('route.cta')}
        </Button>
      </div>
    </section>
  );
}
