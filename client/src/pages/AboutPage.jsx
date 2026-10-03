import { useTranslation } from 'react-i18next';
import SEOHead from '../components/seo/SEOHead';
import Card from '../components/ui/Card';
import PageHero from '../components/immersive/PageHero';

export default function AboutPage() {
  const { t } = useTranslation();

  return (
    <>
      <SEOHead title={t('about.title')} path="/about" />
      <PageHero eyebrow="Our Story" title="Travel intelligence for the Karakoram." subtitle="Why Travistan exists." />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-bold text-karakoram mb-2">{t('about.title')}</h2>
        <p className="text-gray-500 mb-8">Travistan</p>

        <Card className="p-6 mb-6">
          <h2 className="text-lg font-bold text-karakoram mb-2">{t('about.mission')}</h2>
          <p className="text-gray-600 leading-relaxed">{t('about.missionText')}</p>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-bold text-karakoram mb-3">What we cover</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            We focus on the regions travelers care about most in Northern Pakistan:
          </p>
          <ul className="grid sm:grid-cols-2 gap-2">
            {['Gilgit-Baltistan', 'Hunza Valley', 'Skardu', 'Chitral', 'Naran-Kaghan', 'Karokoram Highway'].map((region) => (
              <li key={region} className="flex items-center gap-2 text-sm text-gray-600">
                <span className="text-mountain">✓</span> {region}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
