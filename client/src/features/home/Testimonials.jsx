import { useTranslation } from 'react-i18next';
import Card from '../../components/ui/Card';
import { revealStyle } from '../../lib/motion';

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
        <div className="text-center mb-12" data-reveal>
          <h2 className="text-2xl sm:text-3xl font-bold text-karakoram">{t('testimonials.title')}</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((item, i) => (
            <div key={item.name} data-reveal style={revealStyle(i, 100)} className="h-full">
              <Card hover className="p-6 h-full flex flex-col">
                <div className="text-golden-strong text-lg mb-3" aria-label="Rated 5 out of 5">
                  ★★★★★
                </div>
                <p className="text-gray-600 flex-1 mb-4">“{item.text}”</p>
                <div>
                  <p className="font-semibold text-karakoram">{item.name}</p>
                  <p className="text-xs text-gray-500">{item.role}</p>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
