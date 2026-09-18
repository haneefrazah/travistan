import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { staggerContainer, fadeInUp } from '../../lib/motion';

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
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-karakoram">{t('howItWorks.title')}</h2>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid md:grid-cols-3 gap-8"
        >
          {steps.map((item) => (
            <motion.div key={item.key} variants={fadeInUp} className="text-center relative">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-white shadow-soft border border-gray-100 flex items-center justify-center text-2xl mb-4">
                {item.icon}
              </div>
              <h3 className="font-bold text-karakoram mb-2">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-golden text-white text-xs font-bold mr-2 align-[-1px]">
                  {item.step}
                </span>
                {t(`howItWorks.${item.key}`)}
              </h3>
              <p className="text-sm text-gray-500 max-w-xs mx-auto">{t(`howItWorks.${item.key}Desc`)}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
