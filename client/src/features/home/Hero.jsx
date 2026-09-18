import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import Button from '../../components/ui/Button';
import { staggerContainer, fadeInUp } from '../../lib/motion';

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="relative">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80&auto=format&fit=crop"
          srcSet="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=480&q=70&auto=format&fit=crop 480w, https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=75&auto=format&fit=crop 800w, https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80&auto=format&fit=crop 1200w, https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&q=80&auto=format&fit=crop 1920w"
          sizes="100vw"
          alt=""
          className="w-full h-full object-cover"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-karakoram/80 via-karakoram/60 to-karakoram/40" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 sm:py-36 text-center">
        <motion.div variants={staggerContainer} initial="hidden" animate="visible">
          <motion.h1
            variants={fadeInUp}
            className="text-4xl sm:text-6xl font-bold text-white leading-tight mb-4"
          >
            {t('hero.headline')}
          </motion.h1>
          <motion.p
            variants={fadeInUp}
            className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-8"
          >
            {t('hero.subheading')}
          </motion.p>
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-5 justify-center">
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
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
