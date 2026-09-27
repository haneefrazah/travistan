import { useTranslation } from 'react-i18next';
import SEOHead from '../components/seo/SEOHead';
import Card from '../components/ui/Card';

const SCOPES = { privacy: 'privacy', terms: 'terms' };

export default function LegalPage({ kind }) {
  const { t } = useTranslation();
  const scope = SCOPES[kind] === 'privacy' ? 'privacy' : 'terms';
  const sections = t(`legal.${scope}.sections`, { returnObjects: true }) || {};

  return (
    <>
      <SEOHead
        title={t(`legal.${scope}.title`)}
        description={t(`legal.${scope}.description`)}
        path={kind === 'privacy' ? '/privacy' : '/terms'}
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl font-bold text-karakoram mb-3">{t(`legal.${scope}.title`)}</h1>
        <p className="text-gray-500 mb-8">{t(`legal.${scope}.description`)}</p>

        <div className="space-y-6">
          {Object.keys(sections).map((key) => (
            <Card key={key} className="p-6">
              <h2 className="text-lg font-bold text-karakoram mb-2">
                {t(`legal.${scope}.sections.${key}.title`)}
              </h2>
              <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                {t(`legal.${scope}.sections.${key}.body`)}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
