import { useTranslation } from 'react-i18next';
import { revealStyle } from '../../lib/motion';

const steps = [
  { step: '1', key: 'step1', icon: '🛣️' },
  { step: '2', key: 'step2', icon: '🧭' },
  { step: '3', key: 'step3', icon: '⛰️' },
];

export default function HowItWorks() {
  const { t } = useTranslation();

  return (
    <section className="py-16 bg-gray-50/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12" data-reveal>
          <h2 className="text-2xl sm:text-3xl font-bold text-karakoram">{t('howItWorks.title')}</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((item, i) => (
            <div
              key={item.key}
              data-reveal
              style={revealStyle(i)}
              className="text-center relative"
            >
              <div className="w-16 h-16 mx-auto rounded-2xl bg-white shadow-soft border border-gray-100 flex items-center justify-center text-2xl mb-3">
                {item.icon}
              </div>
              <div className="mx-auto mb-2 w-8 h-8 rounded-full bg-golden-strong text-white flex items-center justify-center text-sm font-bold">
                {item.step}
              </div>
              <h3 className="font-bold text-karakoram mb-2">{t(`howItWorks.${item.key}`)}</h3>
              <p className="text-sm text-gray-500 max-w-xs mx-auto">
                {t(`howItWorks.${item.key}Desc`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
