import HeroCarousel from '../components/home/HeroCarousel';
import ServicesGrid from '../components/services/ServicesGrid';
import FeaturesSection from '../components/features/FeaturesSection';
import LoansSection from '../components/loans/LoansSection';
import StatsSection from '../components/home/StatsSection';
import Testimonials from '../components/home/Testimonials';
import PartnersSection from '../components/home/PartnersSection';
import CTASection from '../components/common/CTASection';

const Home = () => {
  return (
    <div>
      <HeroCarousel />
      <ServicesGrid />
      <StatsSection />
      <FeaturesSection />
      <LoansSection />
      <Testimonials />
      <PartnersSection />
      <CTASection />
    </div>
  );
};

export default Home;
