import Hero from '../components/home/Hero';
import InstitutionalOverview from '../components/home/InstitutionalOverview';
import ImpactDashboard from '../components/home/ImpactDashboard';
import MapSection from '../components/home/MapSection';
import FeaturedProjects from '../components/home/FeaturedProjects';
import StrategicPrioritiesPreview from '../components/home/StrategicPrioritiesPreview';
import PartnersStrip from '../components/home/PartnersStrip';
import NewsPreview from '../components/home/NewsPreview';
import NewsletterBanner from '../components/home/NewsletterBanner';

export default function Home() {
  return (
    <>
      <Hero />
      <InstitutionalOverview />
      <ImpactDashboard />
      <MapSection />
      <FeaturedProjects />
      <StrategicPrioritiesPreview />
      <PartnersStrip />
      <NewsPreview />
      <NewsletterBanner />
    </>
  );
}
