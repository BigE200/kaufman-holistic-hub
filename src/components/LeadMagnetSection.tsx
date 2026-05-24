import { useState, ComponentType } from 'react';
import { Download, BookOpen, Microscope, Users, CheckCircle, Loader2 } from 'lucide-react';

const HUBSPOT_PORTAL_ID = '5490681';
const HUBSPOT_FORM_ID = '3cf0ed42-181a-45f1-a080-7d66eea66b42';

export interface LeadMagnetBenefit {
  icon: ComponentType<{ className?: string }>;
  text: string;
}

export interface LeadMagnetSectionProps {
  /** Lead source written to HubSpot's `ekmd_lead_source` field. */
  leadSource?: string;
  /** Page name reported to HubSpot. */
  pageName?: string;
  /** Eyebrow text above the title. */
  eyebrow?: string;
  /** Hero icon (left panel). */
  heroIcon?: ComponentType<{ className?: string }>;
  /** Main title (left panel). */
  title?: string;
  /** Description below the title. */
  description?: string;
  /** Bullet points with icons. */
  benefits?: LeadMagnetBenefit[];
  /** Form heading (right panel). */
  formHeading?: string;
  /** Subtitle under the form heading. */
  formSubtitle?: string;
  /** Submit button label. */
  submitLabel?: string;
  /** Success heading. */
  successHeading?: string;
  /** Success subtitle. */
  successSubtitle?: string;
  /** If set, auto-downloads this file URL on success and shows a download fallback link. */
  downloadUrl?: string;
  /** Suggested filename for the download. */
  downloadFilename?: string;
  /** Wrap as a full <section> with page bg (true, default) or as an in-content block (false). */
  fullSection?: boolean;
}

const DEFAULT_BENEFITS: LeadMagnetBenefit[] = [
  { icon: BookOpen, text: 'The 7 questions to ask any functional medicine doctor before booking' },
  { icon: Microscope, text: 'Red flags that signal marketing-driven (not evidence-driven) practices' },
  { icon: Users, text: 'How to verify credentials, insurance coverage, and transparent pricing' },
];

const LeadMagnetSection = ({
  leadSource = 'EKMD_guide_download',
  pageName = 'EKMD — Integrative Health Guide Download',
  eyebrow = 'Free Checklist',
  heroIcon: HeroIcon = Download,
  title = 'The 7-Question Checklist for Choosing a Functional Medicine Doctor',
  description = 'What every patient should ask before their first appointment — written by Dr. Erick Kaufman, MD, a medical scientist with 30+ years of clinical experience and 232 peer-reviewed citations.',
  benefits = DEFAULT_BENEFITS,
  formHeading = 'Get Your Free Copy',
  formSubtitle = 'Join thousands of patients and providers who are rethinking what healthcare can be.',
  submitLabel = 'Send Me the Checklist',
  successHeading = 'Thank you! Your free guide is on its way.',
  successSubtitle = 'Check your inbox — it should arrive within a few minutes.',
  downloadUrl,
  downloadFilename,
  fullSection = true,
}: LeadMagnetSectionProps) => {
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch(
        `https://api.hsforms.com/submissions/v3/integration/submit/${HUBSPOT_PORTAL_ID}/${HUBSPOT_FORM_ID}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fields: [
              { objectTypeId: '0-1', name: 'firstname', value: firstName.trim() },
              { objectTypeId: '0-1', name: 'email', value: email.trim() },
              { objectTypeId: '0-1', name: 'ekmd_lead_source', value: leadSource },
            ],
            context: { pageUri: window.location.href, pageName },
          }),
        }
      );

      if (response.ok) {
        setStatus('success');
        setFirstName('');
        setEmail('');
        if (downloadUrl) {
          const link = document.createElement('a');
          link.href = downloadUrl;
          if (downloadFilename) link.download = downloadFilename;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }
      } else {
        const errorData = await response.json().catch(() => ({}));
        const msg = errorData?.errors?.[0]?.message || `Submission failed (${response.status})`;
        setErrorMessage(msg);
        setStatus('error');
      }
    } catch {
      setErrorMessage('Network error — please check your connection and try again.');
      setStatus('error');
    }
  };

  const idPrefix = leadSource.replace(/[^a-z0-9]/gi, '-').toLowerCase();

  const card = (
    <div className="bg-white rounded-3xl shadow-2xl border border-medical-gray-100 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left: Offer */}
        <div className="p-8 sm:p-12 bg-gradient-to-br from-professional-navy to-trust-blue text-white flex flex-col justify-center">
          <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
            <HeroIcon className="h-7 w-7 text-white" />
          </div>

          <p className="text-sm font-semibold text-white/60 uppercase tracking-widest mb-3">
            {eyebrow}
          </p>

          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 leading-tight">
            {title}
          </h2>

          <p className="text-white/75 mb-8 leading-relaxed">{description}</p>

          <div className="space-y-4">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <benefit.icon className="h-4 w-4 text-white/80" />
                </div>
                <p className="text-sm text-white/80 leading-relaxed">{benefit.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Form */}
        <div className="p-8 sm:p-12 flex flex-col justify-center">
          <h3 className="text-2xl font-bold text-professional-navy mb-2">{formHeading}</h3>
          <p className="text-medical-gray-600 mb-6">{formSubtitle}</p>

          {status === 'success' ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <CheckCircle className="h-12 w-12 text-medical-primary mb-4" />
              <p className="text-lg font-semibold text-professional-navy mb-2">{successHeading}</p>
              <p className="text-sm text-medical-gray-600 mb-4">{successSubtitle}</p>
              {downloadUrl && (
                <a
                  href={downloadUrl}
                  download={downloadFilename}
                  className="inline-flex items-center gap-2 text-medical-primary font-semibold hover:underline"
                >
                  <Download className="h-4 w-4" />
                  Download the PDF
                </a>
              )}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor={`${idPrefix}-firstname`}
                  className="block text-sm font-medium text-professional-navy mb-1"
                >
                  First Name <span className="text-red-500">*</span>
                </label>
                <input
                  id={`${idPrefix}-firstname`}
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Your first name"
                  className="w-full px-4 py-3 rounded-xl border border-medical-gray-200 focus:outline-none focus:ring-2 focus:ring-medical-primary/40 focus:border-medical-primary text-professional-navy placeholder-medical-gray-400 transition"
                />
              </div>

              <div>
                <label
                  htmlFor={`${idPrefix}-email`}
                  className="block text-sm font-medium text-professional-navy mb-1"
                >
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  id={`${idPrefix}-email`}
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 rounded-xl border border-medical-gray-200 focus:outline-none focus:ring-2 focus:ring-medical-primary/40 focus:border-medical-primary text-professional-navy placeholder-medical-gray-400 transition"
                />
              </div>

              {status === 'error' && (
                <p className="text-sm text-red-600 bg-red-50 px-4 py-3 rounded-lg">
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full bg-medical-primary hover:bg-medical-primary/90 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending…
                  </>
                ) : (
                  submitLabel
                )}
              </button>
            </form>
          )}

          <p className="text-xs text-medical-gray-400 text-center mt-4">
            No spam, ever. Unsubscribe at any time. Your privacy is our priority.
          </p>
        </div>
      </div>
    </div>
  );

  if (!fullSection) {
    return <section className="my-16 sm:my-20">{card}</section>;
  }

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-br from-medical-primary/5 via-white to-trust-blue/5">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">{card}</div>
    </section>
  );
};

export default LeadMagnetSection;
