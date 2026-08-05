import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import Card from '../../components/ui/Card';
import { fadeInUp } from '../../lib/motion';

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Solo Traveler, UK',
    text: 'Travistan saved my trip. Babusar was closed but I found an alternative route thanks to real-time updates.',
  },
  {
    name: 'Ahmed Rashid',
    role: 'Family Traveler, Lahore',
    text: 'Found an amazing guide for our Hunza trip. The verification badge gave us confidence to book.',
  },
  {
    name: 'Elena Petrova',
    role: 'Backpacker, Russia',
    text: 'As a foreigner, having verified guides who speak English was essential. Travistan made it easy.',
  },
];

export default function Testimonials() {
  const { t } = useTranslation();

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-karakoram">{t('testimonials.title')}</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((item, i) => (
            <motion.div key={item.name} variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <Card hover className="p-6 h-full flex flex-col">
                <div className="text-golden text-lg mb-3">★★★★★</div>
                <p className="text-gray-600 flex-1 mb-4">“{item.text}”</p>
                <div>
                  <p className="font-semibold text-karakoram">{item.name}</p>
                  <p className="text-xs text-gray-400">{item.role}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
