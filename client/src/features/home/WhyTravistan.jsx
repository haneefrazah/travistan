import { useTranslation } from 'react-i18next';
import Card from '../../components/ui/Card';
import { revealStyle } from '../../lib/motion';

const features = [
  { key: 'realtime', icon: '⚡', color: 'bg-golden-strong/10 text-golden-strong' },
  { key: 'verified', icon: '✓', color: 'bg-mountain/10 text-mountain' },
  { key: 'local', icon: '🏔️', color: 'bg-karakoram/10 text-karakoram' },
  { key: 'trust', icon: '🤝', color: 'bg-red-50 text-red-500' },
];

export default function WhyTravistan() {
  const { t } = useTranslation();

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12" data-reveal>
          <h2 className="text-2xl sm:text-3xl font-bold text-karakoram mb-2">{t('why.title')}</h2>
          <p className="text-gray-500">{t('why.subtitle')}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <div key={feature.key} data-reveal style={revealStyle(i)} className="h-full">
              <Card hover className="p-6 h-full text-center">
                <div
                  className={`w-12 h-12 mx-auto rounded-2xl flex items-center justify-center text-xl mb-4 ${feature.color}`}
                >
                  {feature.icon}
                </div>
                <h3 className="font-bold text-karakoram mb-2">{t(`why.${feature.key}`)}</h3>
                <p className="text-sm text-gray-500">{t(`why.${feature.key}Desc`)}</p>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
