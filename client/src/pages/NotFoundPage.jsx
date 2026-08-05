import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SEOHead from '../components/seo/SEOHead';
import Button from '../components/ui/Button';

export default function NotFoundPage() {
  const { t } = useTranslation();

  return (
    <>
      <SEOHead title={t('notFound.title')} path="/404" />
      <div className="min-h-[60vh] flex items-center justify-center px-4 py-16 text-center">
        <div>
          <p className="text-7xl font-bold text-karakoram/20 mb-4">404</p>
          <h1 className="text-2xl font-bold text-karakoram mb-2">{t('notFound.title')}</h1>
          <p className="text-gray-500 mb-6">{t('notFound.message')}</p>
          <Button as={Link} to="/">
            {t('notFound.backHome')}
          </Button>
        </div>
      </div>
    </>
  );
}
