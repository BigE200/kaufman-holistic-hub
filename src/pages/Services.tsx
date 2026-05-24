import { CheckCircle, Search, ClipboardCheck, MessageCircle, Award, Heart, Leaf, Stethoscope } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import DisclaimerBanner from '@/components/DisclaimerBanner';
import AIChat from '@/components/AIChat';
import SEOHead from '@/components/SEOHead';
import { FAQSchema } from '@/components/StructuredData';
import ErrorBoundary from '@/components/ErrorBoundary';
import { Button } from '@/components/ui/button';
import SleepResetLeadMagnet from '@/components/SleepResetLeadMagnet';

const Services = () => {
  const checklist = [
    {
      icon: Award,
      title: 'Are they actually licensed — and as an MD, DO, or NP?',
      description:
        'Functional medicine is a practice style, not a license. Verify the practitioner holds an active medical license and can prescribe, order labs, and coordinate with your other doctors.',
    },
    {
      icon: ClipboardCheck,
      title: 'Do they take a real history — or sell you a package?',
      description:
        'A good functional medicine doctor spends 60–90 minutes on your first visit reviewing labs, lifestyle, environment, and history. Beware anyone leading with a "protocol" before they\'ve heard your story.',
    },
    {
      icon: Search,
      title: 'Are their recommendations evidence-based?',
      description:
        'Ask which guidelines or peer-reviewed studies inform their approach to your condition. "Personalized medicine" should still be grounded in published science.',
    },
    {
      icon: Stethoscope,
      title: 'Will they work with your primary care doctor?',
      description:
        'The best integrative providers complement conventional care, not replace it. Look for someone willing to coordinate with your PCP and specialists.',
    },
    {
      icon: Heart,
      title: 'Are supplements optional — or the whole business model?',
      description:
        'Professional-grade supplements (via vetted dispensaries like Fullscript) can be appropriate. A practice that recommends a $400 monthly supplement stack to every patient is a red flag.',
    },
    {
      icon: MessageCircle,
      title: 'Is the price — and what\'s included — transparent up front?',
      description:
        'Insurance coverage for functional medicine is limited. Reputable practices publish their fees, package contents, and what labs cost before you book.',
    },
    {
      icon: Leaf,
      title: 'Do they offer secure telehealth?',
      description:
        'For most non-acute concerns, telehealth gives you access to a wider pool of vetted providers and removes geographic constraints — without sacrificing quality.',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Find a Functional Medicine Doctor — 7-Question Guide"
        description="A medical scientist's 7-question checklist for choosing a functional or integrative medicine doctor. Evidence-based and transparent."
        keywords="how to find a functional medicine doctor, functional medicine doctor checklist, integrative medicine doctor, functional medicine provider"
        canonical="https://drerickkaufman.com/services"
      />
      <FAQSchema
        questions={[
          { question: 'What is a functional medicine doctor?', answer: 'A licensed physician (MD, DO, or NP) who diagnoses and treats by investigating root causes — diet, environment, genetics, lifestyle — rather than only matching symptoms to prescriptions.' },
          { question: 'Are functional medicine doctors legitimate?', answer: 'When they hold an active medical license and practice within the evidence, yes. Vet credentials the same way you would any specialist — license, training, references, transparency.' },
          { question: 'Are functional medicine doctors covered by insurance?', answer: 'Coverage is inconsistent. Many practices operate out-of-network, but core services (labs, prescriptions, conventional visits performed by the same MD) are often reimbursable. Always confirm fees and coverage before booking.' },
          { question: 'Can functional medicine doctors prescribe medication?', answer: 'If they hold a medical license (MD/DO) or are an authorized NP, yes — with the same prescribing authority as any other physician in their state.' },
        ]}
      />

      <Navigation />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24">
        <ErrorBoundary>
          {/* Hero */}
          <div className="text-center mb-16">
            <div className="inline-block bg-medical-primary/10 text-medical-primary text-sm font-semibold px-4 py-1 rounded-full mb-4 uppercase tracking-wide">
              A Patient's Guide
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-professional-navy mb-6">
              How to Find a Functional Medicine Doctor You Can Trust
            </h1>
            <p className="text-xl text-medical-gray-600 max-w-3xl mx-auto">
              Seven questions every patient should ask before booking. Written by Dr. Erick Kaufman, MD — a medical scientist with 30+ years of clinical experience and 232 peer-reviewed citations.
            </p>
          </div>

          {/* Why this matters */}
          <div className="bg-medical-gray-50 rounded-2xl p-8 mb-12">
            <h2 className="text-2xl font-bold text-professional-navy mb-4">
              Why this guide exists
            </h2>
            <p className="text-medical-gray-700 leading-relaxed mb-4">
              "Functional medicine" and "integrative medicine" are growing categories — and growing categories attract uneven quality. Some practitioners are world-class. Others are credentialed primarily by their own marketing.
            </p>
            <p className="text-medical-gray-700 leading-relaxed">
              These seven questions are the same ones I use when vetting providers for the <strong>Holistically Rx</strong> network. Use them on any practice you're considering — including ours.
            </p>
          </div>

          {/* Checklist */}
          <div className="space-y-6 mb-16">
            {checklist.map((item, idx) => (
              <div
                key={idx}
                className="bg-background border border-medical-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-5">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-medical-primary rounded-lg flex items-center justify-center">
                      <item.icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-baseline gap-3 mb-2">
                      <span className="text-sm font-bold text-medical-primary">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h3 className="text-xl font-semibold text-professional-navy">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-medical-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Quick FAQ — captures more long-tail */}
          <div className="bg-medical-gray-50 rounded-2xl p-8 mb-16">
            <h2 className="text-2xl font-bold text-professional-navy mb-6">
              Quick answers
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-professional-navy mb-1">
                  What is a functional medicine doctor?
                </h3>
                <p className="text-medical-gray-600">
                  A licensed physician (MD, DO, or NP) who diagnoses and treats by investigating root causes — diet, environment, genetics, lifestyle — rather than only matching symptoms to prescriptions.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-professional-navy mb-1">
                  Are functional medicine doctors legitimate?
                </h3>
                <p className="text-medical-gray-600">
                  When they hold an active medical license and practice within the evidence, yes. Vet credentials the same way you would any specialist — license, training, references, transparency.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-professional-navy mb-1">
                  Are functional medicine doctors covered by insurance?
                </h3>
                <p className="text-medical-gray-600">
                  Coverage is inconsistent. Many practices operate out-of-network, but core services (labs, prescriptions, conventional visits performed by the same MD) are often reimbursable. Always confirm fees and coverage before booking.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-professional-navy mb-1">
                  Can functional medicine doctors prescribe medication?
                </h3>
                <p className="text-medical-gray-600">
                  If they hold a medical license (MD/DO) or are an authorized NP, yes — with the same prescribing authority as any other physician in their state.
                </p>
              </div>
            </div>
          </div>

          <SleepResetLeadMagnet />

          {/* CTA */}
          <div className="text-center bg-gradient-to-br from-medical-primary/5 to-trust-blue/5 rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-professional-navy mb-4">
              Skip the vetting — use our network
            </h2>
            <p className="text-xl text-medical-gray-600 mb-6 max-w-2xl mx-auto">
              Every provider in the Holistically Rx network is already evaluated against these seven questions. Connect with a vetted, independent functional medicine provider in minutes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                className="bg-medical-primary hover:bg-medical-accent text-primary-foreground"
              >
                <a
                  href="https://holisticallyrx.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Find a Vetted Provider
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-medical-primary text-medical-primary hover:bg-medical-primary hover:text-primary-foreground"
              >
                <a href="/docs-of-cannabis">
                  Looking for medical cannabis?
                </a>
              </Button>
            </div>
            <div className="mt-6 flex items-center justify-center gap-2 text-sm text-medical-gray-500">
              <CheckCircle className="h-4 w-4 text-wellness-green" />
              Independent, licensed providers — vetted by an MD
            </div>
          </div>
        </ErrorBoundary>
      </main>

      <DisclaimerBanner />
      <Footer />
      <AIChat />
    </div>
  );
};

export default Services;
