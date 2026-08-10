import SEOHead from '../components/seo/SEOHead';
import JsonLd from '../components/seo/JsonLd';
import Hero from '../features/home/Hero';
import WhyTravistan from '../features/home/WhyTravistan';
import HowItWorks from '../features/home/HowItWorks';
import RoadStatusPreview from '../features/road-status/RoadStatusPreview';
import FeaturedGuides from '../features/home/FeaturedGuides';
import Testimonials from '../features/home/Testimonials';
import FAQ from '../features/home/FAQ';
import { useRoads } from '../hooks/useRoads';
import { useGuides } from '../hooks/useGuides';
import { BRAND } from '../lib/constants';

export default function HomePage() {
  const { roads, loading: roadsLoading } = useRoads();
  const { guides, loading: guidesLoading } = useGuides();

  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: BRAND.name,
    alternateName: 'Travistan PK',
    description: BRAND.description,
    url: BRAND.url,
    logo: {
      '@type': 'ImageObject',
      url: `${BRAND.url}/favicon-96x96.png`,
    },
  };

  return (
    <>
      <SEOHead />
      <JsonLd data={orgJsonLd} />
      <Hero />
      <WhyTravistan />
      <HowItWorks />
      <RoadStatusPreview roads={roads} loading={roadsLoading} />
      <FeaturedGuides guides={guides} loading={guidesLoading} />
      <Testimonials />
      <FAQ />
    </>
  );
}
