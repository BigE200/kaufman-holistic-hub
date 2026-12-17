import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import HeroSection from '@/components/HeroSection';
import { lazy, Suspense, useEffect, useState } from 'react';
const AIChat = lazy(() => import('@/components/AIChat'));
const HomepageSections = lazy(() => import('@/components/HomepageSections'));
import ErrorBoundary from '@/components/ErrorBoundary';
import SEOHead from '@/components/SEOHead';
import DisclaimerBanner from '@/components/DisclaimerBanner';
import { PersonSchema, WebSiteSchema, FAQSchema } from '@/components/StructuredData';

const Index = () => {
  const [shouldLoadChat, setShouldLoadChat] = useState(false);
  useEffect(() => {
    const triggerLoad = () => setShouldLoadChat(true);
    // Load on first user interaction, when chat is requested, or after 4s idle
    const openHandler = () => setShouldLoadChat(true);
    window.addEventListener('openAIChat', openHandler);
    const events = ['scroll', 'pointerdown', 'keydown', 'touchstart'] as const;
    events.forEach((e) => window.addEventListener(e, triggerLoad, { once: true, passive: true }));
    const idleId = window.setTimeout(triggerLoad, 4000);
    return () => {
      window.removeEventListener('openAIChat', openHandler);
      events.forEach((e) => window.removeEventListener(e, triggerLoad));
      window.clearTimeout(idleId);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        canonical="https://drerickkaufman.com/"
        title="Dr. Erick Kaufman, MD | Functional Medicine Hub"
        description="Find a vetted functional medicine doctor through Dr. Kaufman's provider network. Whole-person, evidence-based care — telehealth-ready."
        keywords="functional medicine doctor, functional medicine near me, integrative medicine near me, holistic medicine doctor, Dr Erick Kaufman MD"
      />

      {/* Structured Data for SEO */}
      <PersonSchema
        name="Dr. Erick Kaufman, MD"
        jobTitle="Founder & Physician Advisor"
        description="Physician, medical scientist, and educator with 232 peer-reviewed citations. Founder of Doctors of Cannabis and co-founder of Holistically Rx. Does not see, diagnose or treat patients — connects patients with vetted, independent licensed providers."
        url="https://drerickkaufman.com"
        image="https://drerickkaufman.com/__l5e/assets-v1/94fd28b4-b32f-409d-90f1-b41c7eb68caf/dr-erick-kaufman-share.jpg"
      />
      <WebSiteSchema />
      <FAQSchema
        questions={[
          {
            question: "What is integrative medicine?",
            answer: "Integrative medicine is an evidence-based approach that treats the whole person — body, mind, and lifestyle — rather than just managing individual symptoms. It combines the best of conventional medicine with proven complementary therapies.",
          },
          {
            question: "Is Dr. Kaufman currently seeing patients?",
            answer: "No. Dr. Kaufman holds an active Oklahoma medical license but does not see, diagnose or treat patients. He serves as a medical scientist, educator, and systems builder — connecting patients with vetted, independent licensed providers through Holistically Rx and Doctors of Cannabis.",
          },
          {
            question: "What is Holistically Rx (HRx)?",
            answer: "Holistically Rx is a platform co-founded by Dr. Kaufman and Mary Pearson that connects patients with independent providers who practice evidence-based integrative medicine. It is designed to make whole-person care accessible, affordable, and authoritative.",
          },
          {
            question: "What is Doctors of Cannabis (DOC)?",
            answer: "Doctors of Cannabis is a platform co-founded in 2018 by Dr. Kaufman and Mary Pearson that connects patients with licensed physicians for safe, state-law-compliant medical cannabis consultations. It has served over 45,000 patients with a 4.6/5 Trustpilot rating.",
          },
          {
            question: "How do I access professional-grade supplements?",
            answer: "Through the HRx Supplement Dispensary on Fullscript, patients can access the same professional-grade supplements and lab tests that Dr. Kaufman's vetted providers trust — curated by clinical expertise and shipped directly to your door.",
          },
        ]}
      />

      <Navigation />

      <ErrorBoundary>
        <main role="main" id="main-content">

          {/* 1. Hero — the concept and the guide */}
          <HeroSection />

          {/* Non-critical sections load independently of the opening content. */}
          <Suspense fallback={null}>
            <HomepageSections />
          </Suspense>

        </main>
      </ErrorBoundary>

      <DisclaimerBanner />
      <Footer />

      {shouldLoadChat && (
        <ErrorBoundary fallback={null}>
          <Suspense fallback={null}>
            <AIChat />
          </Suspense>
        </ErrorBoundary>
      )}
    </div>
  );
};

export default Index;
