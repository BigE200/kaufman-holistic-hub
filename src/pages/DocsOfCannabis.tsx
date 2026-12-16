import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import DisclaimerBanner from '@/components/DisclaimerBanner';
import AIChat from '@/components/AIChat';
import SEOHead from '@/components/SEOHead';
import { Helmet } from 'react-helmet-async';
import { Button } from '@/components/ui/button';
import { ExternalLink, Leaf, Shield, Users, Star, CheckCircle } from 'lucide-react';

const docSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://docsofcannabis.com/#organization',
  name: 'Doctors of Cannabis',
  alternateName: 'DOC',
  foundingDate: '2018',
  url: 'https://docsofcannabis.com',
  description: 'Nationwide network of state-licensed physicians providing compliant medical cannabis evaluations.',
  founder: [{ '@id': 'https://drerickkaufman.com/#person' }, { '@type': 'Person', name: 'Mary Pearson', jobTitle: 'Co-Founder' }],
  address: {
    '@type': 'PostalAddress',
    streetAddress: '5929 N May Ave',
    addressLocality: 'Oklahoma City',
    addressRegion: 'OK',
    postalCode: '73112',
    addressCountry: 'US',
  },
  parentOrganization: { '@id': 'https://drerickkaufman.com/#organization' },
  areaServed: 'United States',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.6',
    bestRating: '5',
    ratingCount: '45000',
  },
};

const DocsOfCannabis = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Doctors of Cannabis — Medical Marijuana Doctor Online"
        description="Connect with a licensed medical marijuana doctor through Doctors of Cannabis. 45,000+ patients, 4.6★ rating, 1,200+ vetted physicians."
        keywords="medical marijuana doctor, marijuana doctor near me, medical cannabis doctor, medical marijuana card online, Doctors of Cannabis"
        canonical="https://drerickkaufman.com/docs-of-cannabis"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(docSchema)}</script>
      </Helmet>
      <Navigation />

      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-medical-primary-light to-medical-accent-light py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="inline-block bg-medical-primary/10 text-medical-primary text-sm font-semibold px-4 py-1 rounded-full mb-4 uppercase tracking-wide">
                Co-founded by Dr. Erick Kaufman, MD
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-professional-navy mb-6">
                Medical Marijuana Doctors, Online
              </h1>
              <p className="text-xl md:text-2xl text-medical-gray-600 mb-6 max-w-3xl mx-auto">
                Doctors of Cannabis connects patients with licensed physicians for safe, state-law-compliant medical cannabis evaluations.
              </p>

              {/* Social proof row */}
              <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-10 mb-8 text-professional-navy">
                <div className="text-center">
                  <div className="text-3xl font-bold">45,000+</div>
                  <div className="text-xs uppercase tracking-wide text-medical-gray-500">Patients Served</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold flex items-center justify-center gap-1">
                    4.6 <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  </div>
                  <div className="text-xs uppercase tracking-wide text-medical-gray-500">Trustpilot Rating</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold">1,200+</div>
                  <div className="text-xs uppercase tracking-wide text-medical-gray-500">Licensed Physicians</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button
                  size="lg"
                  className="bg-medical-primary text-white hover:bg-medical-accent"
                  asChild
                >
                  <a
                    href="https://docsofcannabis.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center"
                  >
                    Find a Cannabis Doctor
                    <ExternalLink className="ml-2 h-5 w-5" />
                  </a>
                </Button>
              </div>
              <p className="text-xs text-medical-gray-400 mt-4">
                EKMD connects patients with independent licensed physicians and does not provide direct medical care.
              </p>
            </div>
          </div>
        </section>

        {/* What it does Section */}
        <section className="py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-professional-navy mb-6">
                  An Online Medical Cannabis Card, Done Right
                </h2>
                <p className="text-lg text-medical-gray-600 mb-6">
                  Doctors of Cannabis (DOC) was co-founded in 2018 by Dr. Erick Kaufman and Mary Pearson to give patients a safe, compliant path to medical cannabis — guided by physicians who actually know the science, not a forms factory.
                </p>
                <p className="text-lg text-medical-gray-600 mb-8">
                  Every consultation runs through a licensed physician in your state. Every recommendation is grounded in current evidence on dosing, drug interactions, and condition-specific protocols.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-medical-primary mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-medical-gray-700">Licensed physicians in your state — fully compliant evaluations</span>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-medical-primary mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-medical-gray-700">Secure telehealth — no clinic visit required in most states</span>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-medical-primary mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-medical-gray-700">Evidence-based dosing and strain guidance for your condition</span>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-medical-primary mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-medical-gray-700">Founder-led: built by an MD with 232 peer-reviewed citations</span>
                  </div>
                </div>
              </div>
              <div className="bg-medical-gray-50 rounded-2xl p-8">
                <h3 className="text-2xl font-semibold text-professional-navy mb-6">
                  Common Qualifying Conditions
                </h3>
                <ul className="space-y-3 text-medical-gray-600">
                  {[
                    'Chronic pain',
                    'PTSD and anxiety',
                    'Cancer and chemotherapy side effects',
                    'Epilepsy and seizure disorders',
                    'Multiple sclerosis',
                    'Glaucoma',
                    'Severe nausea',
                    'Inflammatory conditions',
                  ].map((c) => (
                    <li key={c} className="flex items-start">
                      <span className="w-2 h-2 bg-medical-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {c}
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-medical-gray-500 mt-6">
                  Qualifying conditions vary by state. Your DOC physician will confirm eligibility during your consultation.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why DOC Section */}
        <section className="py-16 lg:py-20 bg-medical-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-professional-navy mb-6">
                Why 45,000+ Patients Chose DOC
              </h2>
              <p className="text-xl text-medical-gray-600 max-w-3xl mx-auto">
                Most online cannabis-card services are forms-only. DOC is physician-led, evidence-based, and built by an MD who has spent his career fighting for safer, more transparent healthcare.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-xl p-8 shadow-sm">
                <div className="w-12 h-12 bg-medical-primary-light rounded-lg flex items-center justify-center mb-6">
                  <Shield className="h-6 w-6 text-medical-primary" />
                </div>
                <h3 className="text-xl font-semibold text-professional-navy mb-4">
                  State-Law Compliant
                </h3>
                <p className="text-medical-gray-600">
                  Every evaluation follows the specific medical-cannabis statutes of your state — no gray-area workarounds, no compliance surprises.
                </p>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-sm">
                <div className="w-12 h-12 bg-medical-primary-light rounded-lg flex items-center justify-center mb-6">
                  <Users className="h-6 w-6 text-medical-primary" />
                </div>
                <h3 className="text-xl font-semibold text-professional-navy mb-4">
                  Real Physicians, Not Forms
                </h3>
                <p className="text-medical-gray-600">
                  1,200+ licensed physicians who actually examine your case and tailor recommendations to your condition, medications, and goals.
                </p>
              </div>

              <div className="bg-white rounded-xl p-8 shadow-sm">
                <div className="w-12 h-12 bg-medical-primary-light rounded-lg flex items-center justify-center mb-6">
                  <Leaf className="h-6 w-6 text-medical-primary" />
                </div>
                <h3 className="text-xl font-semibold text-professional-navy mb-4">
                  Evidence-Based Dosing
                </h3>
                <p className="text-medical-gray-600">
                  Start-low, go-slow protocols grounded in current cannabis research — including drug-interaction screening and follow-up support.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-professional-navy py-16 lg:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Get a Medical Marijuana Card from a Real Doctor
            </h2>
            <p className="text-xl text-medical-gray-300 mb-8">
              Book an online evaluation with a state-licensed physician through Doctors of Cannabis. Safe, compliant, evidence-based.
            </p>
            <Button
              size="lg"
              className="bg-medical-primary text-white hover:bg-medical-accent"
              asChild
            >
              <a
                href="https://docsofcannabis.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center"
              >
                Start Your Evaluation
                <ExternalLink className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <p className="text-xs text-medical-gray-400 mt-6">
              EKMD refers patients to independent licensed physicians. It does not provide direct medical care, diagnosis, or treatment.
            </p>
          </div>
        </section>
      </main>

      <DisclaimerBanner />
      <Footer />
      <AIChat />
    </div>
  );
};

export default DocsOfCannabis;
