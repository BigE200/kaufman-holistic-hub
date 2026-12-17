import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import DisclaimerBanner from '@/components/DisclaimerBanner';
import SEOHead from '@/components/SEOHead';
import { Link } from 'react-router-dom';
import { AlertTriangle, ShieldCheck, BookOpen, Phone, Scale, Leaf } from 'lucide-react';

const Section = ({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof AlertTriangle;
  title: string;
  children: React.ReactNode;
}) => (
  <section className="border-l-2 border-medical-primary/30 pl-6 py-4">
    <div className="flex items-center gap-3 mb-3">
      <Icon className="h-5 w-5 text-medical-primary" aria-hidden="true" />
      <h2 className="text-xl font-semibold text-professional-navy">{title}</h2>
    </div>
    <div className="text-medical-gray-700 leading-relaxed space-y-3 text-base">{children}</div>
  </section>
);

const MedicalDisclaimer = () => {
  const lastUpdated = 'May 23, 2026';

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        canonical="https://drerickkaufman.com/medical-disclaimer"
        title="Medical Disclaimer | Dr. Erick Kaufman, MD"
        description="Full medical disclaimer for the Dr. Erick Kaufman, MD authority hub. Educational content only. Care delivered by independent licensed providers via Holistically Rx and Doctors of Cannabis."
        keywords="medical disclaimer, educational content, not medical advice, independent providers, Dr Erick Kaufman MD"
      />

      <Navigation />

      <main role="main" id="main-content">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Header */}
          <header className="mb-10 pb-8 border-b border-medical-gray-200">
            <p className="text-sm uppercase tracking-widest text-medical-primary font-semibold mb-3">
              Compliance & Transparency
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold text-professional-navy mb-4 leading-tight">
              Medical Disclaimer
            </h1>
            <p className="text-medical-gray-700 text-lg">
              Last updated: {lastUpdated}
            </p>
          </header>

          {/* Lead */}
          <div className="bg-medical-primary/5 border border-medical-primary/20 rounded-lg p-6 mb-10">
            <p className="text-professional-navy font-medium leading-relaxed">
              Dr. Erick Kaufman, MD (“EKMD”) holds an active Oklahoma medical license, is a registered physician with
              the Oklahoma Medical Marijuana Authority (OMMA), and serves
              as a physician advisor, educator, author, and founder. <strong>He is not
              currently in direct clinical practice</strong>, does not see patients, and does not provide medical
              diagnosis, treatment, prescriptions, or doctor-patient care through this
              website. All clinical services referenced on this site are delivered by
              <strong> independent, state-licensed providers</strong> operating within their
              own practices via Holistically Rx and Doctors of Cannabis.
            </p>
          </div>

          <div className="space-y-10">
            <Section icon={BookOpen} title="Educational Purpose Only">
              <p>
                All content on drerickkaufman.com — including articles, videos, AI chat
                responses, downloadable guides, and social posts — is published for{' '}
                <strong>general educational and informational purposes only</strong>. It
                is not a substitute for professional medical advice, diagnosis, or
                treatment from a qualified healthcare provider who knows your individual
                history.
              </p>
              <p>
                Always seek the advice of your physician or another qualified health
                provider with any questions you may have regarding a medical condition,
                medication, supplement, or treatment decision.
              </p>
            </Section>

            <Section icon={ShieldCheck} title="No Doctor-Patient Relationship">
              <p>
                Reading this website, subscribing to communications, downloading
                resources, interacting with the AI chat assistant, or contacting EKMD
                does <strong>not</strong> create a doctor-patient, therapist-client, or
                any other professional relationship with Dr. Kaufman or EKMD LLC.
              </p>
              <p>
                A clinical relationship is established only when you complete intake and
                are accepted as a patient by an independent licensed provider within the{' '}
                Holistically Rx or Doctors of Cannabis networks, subject to the laws of
                your state.
              </p>
            </Section>

            <Section icon={Scale} title="No Outcome Promises or Guarantees">
              <p>
                Medicine is individual. Statements about benefits of functional medicine,
                integrative care, cannabinoid therapies, supplements, or any other
                modality describe what may be possible — not what is guaranteed.
                Individual results vary, and no content here should be interpreted as a
                promise of cure, improvement, or specific clinical outcome.
              </p>
              <p>
                Patient testimonials reflect personal experiences and are not
                representative of all patient outcomes.
              </p>
            </Section>

            <Section icon={Leaf} title="Medical Cannabis: Federal & State Law">
              <p>
                Cannabis remains a controlled substance under U.S. federal law. Recent
                federal policy changes have shifted enforcement and rescheduling
                discussions, but as of the date above, cannabis has{' '}
                <strong>not been federally legalized</strong> for general medical or
                recreational use. Legal medical cannabis access is governed at the{' '}
                <strong>state level</strong> and requires evaluation, certification, and
                registration under the specific program of the patient's state of
                residence.
              </p>
              <p>
                Doctors of Cannabis (docsofcannabis.com) connects patients with licensed
                physicians authorized to evaluate eligibility under their own state's
                medical cannabis program. Nothing on this website constitutes a
                prescription, recommendation, or certification for cannabis use — that
                determination is made exclusively by the evaluating licensed physician
                in compliance with state law.
              </p>
              <p>
                Patients are responsible for understanding and complying with the laws
                of their state. Cannabis use may carry employment, legal, and federal
                consequences (including for those in safety-sensitive professions,
                firearm ownership, federal employment, and immigration status).
              </p>
            </Section>

            <Section icon={ShieldCheck} title="Independent Providers & Networks">
              <p>
                Holistically Rx and Doctors of Cannabis are independent platforms co-founded
                by Dr. Kaufman and Mary Pearson that connect patients with separately licensed,
                independent healthcare providers. These providers exercise their own
                clinical judgment, are responsible for their own care decisions, and
                carry their own malpractice coverage. EKMD LLC does not practice
                medicine, employ providers as clinicians of EKMD, or direct individual
                clinical decisions.
              </p>
            </Section>

            <Section icon={AlertTriangle} title="Supplements & Third-Party Products">
              <p>
                Statements about supplements, lab tests, or third-party products on this
                site have <strong>not been evaluated by the FDA</strong> and are not
                intended to diagnose, treat, cure, or prevent any disease. The HRx
                Supplement Dispensary is operated through Fullscript; product selection,
                pricing, and fulfillment are governed by Fullscript's terms.
              </p>
              <p>
                Some links on this site are affiliate links. EKMD may receive a referral
                fee at no additional cost to you. Affiliate relationships never
                influence clinical content or provider vetting.
              </p>
            </Section>

            <Section icon={Phone} title="Medical Emergencies — Call 911">
              <p className="font-medium text-professional-navy">
                If you are experiencing a medical or psychiatric emergency,{' '}
                <strong>call 911 or go to your nearest emergency department immediately.</strong>{' '}
                Do not rely on this website, the AI chat assistant, or any contact form
                for urgent care. For mental health crises in the U.S., dial or text{' '}
                <strong>988</strong> (Suicide & Crisis Lifeline).
              </p>
            </Section>

            <Section icon={Scale} title="Limitation of Liability">
              <p>
                To the fullest extent permitted by law, EKMD LLC, Dr. Erick Kaufman, and
                their affiliates, officers, employees, and contractors disclaim all
                liability for any direct, indirect, incidental, consequential, or
                punitive damages arising from use of, or reliance on, content provided
                on this website. Use of this site is at your own risk.
              </p>
            </Section>

            <Section icon={BookOpen} title="Changes to This Disclaimer">
              <p>
                This disclaimer may be updated to reflect changes in law, scope of
                services, or business structure. Material changes will update the “Last
                updated” date above. Continued use of the site following changes
                constitutes acceptance of the revised disclaimer.
              </p>
              <p>
                Questions? Use the{' '}
                <Link to="/contact" className="text-medical-primary underline">
                  Contact page
                </Link>
                .
              </p>
            </Section>
          </div>
        </article>
      </main>

      <DisclaimerBanner />
      <Footer />
    </div>
  );
};

export default MedicalDisclaimer;
