import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import Card from '../../components/ui/Card';
import { fadeInUp } from '../../lib/motion';

const faqs = [
  {
    question: 'Is Travistan a booking platform?',
    answer:
      'No. Travistan is a travel intelligence platform. We provide real-time road status and connect you with verified local guides and agencies. You book directly with them via WhatsApp or phone.',
  },
  {
    question: 'How often is road status updated?',
    answer:
      'Road statuses are updated by our admin team and local contacts multiple times daily, especially during weather events and seasonal closures.',
  },
  {
    question: 'Are guides and agencies verified?',
    answer:
      'Yes. Every listing on Travistan goes through identity verification, experience checks, and community review before being published.',
  },
  {
    question: 'Do I need to create an account?',
    answer: 'No account needed for browsing road status or guide profiles. Only administrators need to log in.',
  },
  {
    question: 'Which areas does Travistan cover?',
    answer:
      'We currently cover Northern Pakistan including Gilgit-Baltistan, Hunza, Skardu, Chitral, Naran-Kaghan, and surrounding regions.',
  },
];

function FaqItem({ question, answer }) {
  const [open, setOpen] = useState(false);
  const id = `faq-${question.replace(/\W+/g, '-').toLowerCase()}`;

  return (
    <div className="border border-gray-100 rounded-xl overflow-hidden">
      <button
        className="w-full flex items-center justify-between px-5 py-4 text-left font-medium text-karakoram hover:bg-gray-50"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={id}
      >
        {question}
        <span
          className={`text-2xl font-bold text-karakoram transition-transform duration-200 ${open ? 'rotate-45' : ''}`}
        >
          +
        </span>
      </button>
      {open && (
        <div id={id} className="px-5 pb-4 text-sm text-gray-600">
          {answer}
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  const { t } = useTranslation();

  return (
    <section className="py-16 bg-gray-50/60">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-karakoram">{t('faq.title')}</h2>
        </div>

        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-3"
        >
          {faqs.map((faq) => (
            <Card key={faq.question} className="p-0">
              <FaqItem {...faq} />
            </Card>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
