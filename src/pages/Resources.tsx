import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import DisclaimerBanner from '@/components/DisclaimerBanner';
import RecommendedPracticesSection from '@/components/RecommendedPracticesSection';
import SEOHead from '@/components/SEOHead';

const Resources = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead 
        title="Trusted Resources & Practices | Dr. Erick Kaufman, MD"
        description="Vetted independent integrative and functional medicine practices recommended by Dr. Erick Kaufman, MD — focused on root-cause wellness."
        canonical="https://drerickkaufman.com/resources"
      />
      <Navigation />
      <main className="pt-20">
        <RecommendedPracticesSection />
      </main>
      <DisclaimerBanner />
      <Footer />
    </div>
  );
};

export default Resources;