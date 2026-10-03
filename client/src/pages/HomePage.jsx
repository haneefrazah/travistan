import SEOHead from '../components/seo/SEOHead';
import JsonLd from '../components/seo/JsonLd';
import Hero from '../features/home/Hero';
import WhyTravistan from '../features/home/WhyTravistan';
import HowItWorks from '../features/home/HowItWorks';
import LandscapeToRoute from '../features/home/LandscapeToRoute';
import JourneyCTA from '../features/home/JourneyCTA';
import RoadStatusPreview from '../features/road-status/RoadStatusPreview';
import FeaturedGuides from '../features/home/FeaturedGuides';
import Testimonials from '../features/home/Testimonials';
import FAQ from '../features/home/FAQ';
import { useRoads } from '../hooks/useRoads';
import { useGuides } from '../hooks/useGuides';

export default function HomePage() {
  const { roads, loading: roadsLoading } = useRoads();
  const { guides, loading: guidesLoading } = useGuides();

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Is Travistan a booking platform?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'No. Travistan is a travel intelligence platform. We provide real-time road status and connect you with verified local guides and agencies. You book directly with them via WhatsApp or phone.',
        },
      },
      {
        '@type': 'Question',
        name: 'How often is road status updated?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Road statuses are updated by our admin team and local contacts multiple times daily, especially during weather events and seasonal closures.',
        },
      },
      {
        '@type': 'Question',
        name: 'Are guides and agencies verified?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. Every listing on Travistan goes through identity verification, experience checks, and community review before being published.',
        },
      },
      {
        '@type': 'Question',
        name: 'Do I need to create an account?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'No account needed for browsing road status or guide profiles. Only administrators need to log in.',
        },
      },
      {
        '@type': 'Question',
        name: 'Which areas does Travistan cover?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'We currently cover Northern Pakistan including Gilgit-Baltistan, Hunza, Skardu, Chitral, Naran-Kaghan, and surrounding regions.',
        },
      },
    ],
  };

  return (
    <>
      <SEOHead />
      <JsonLd data={faqJsonLd} />
      <Hero />
      <WhyTravistan />
      <HowItWorks />
      <LandscapeToRoute />
      <RoadStatusPreview roads={roads} loading={roadsLoading} />
      <FeaturedGuides guides={guides} loading={guidesLoading} />
      <Testimonials />
      <FAQ />
      <JourneyCTA />
    </>
  );
}
