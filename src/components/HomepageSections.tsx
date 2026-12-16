import TrustSection from '@/components/TrustSection';
import EcosystemSection from '@/components/EcosystemSection';
import AskAISection from '@/components/AskAISection';
import CredentialsSection from '@/components/CredentialsSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import LeadMagnetSection from '@/components/LeadMagnetSection';

// This chunk is requested immediately, but cannot hold up the homepage portrait.
const HomepageSections = () => (
  <>
    <TrustSection />
    <EcosystemSection />
    <AskAISection />
    <CredentialsSection />
    <div id="testimonials">
      <TestimonialsSection />
    </div>
    <LeadMagnetSection />
  </>
);

export default HomepageSections;