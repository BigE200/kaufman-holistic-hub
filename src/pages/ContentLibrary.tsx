import { useState } from 'react';
import { BookOpen, Mail, CheckCircle, Loader2 } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import DisclaimerBanner from '@/components/DisclaimerBanner';
import AIChat from '@/components/AIChat';
import SEOHead from '@/components/SEOHead';

const HUBSPOT_PORTAL_ID = '5490681';
const HUBSPOT_FORM_ID = '3cf0ed42-181a-45f1-a080-7d66eea66b42';

const ContentLibrary = () => {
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
              { objectTypeId: '0-1', name: 'email', value: email.trim() },
              { objectTypeId: '0-1', name: 'ekmd_lead_source', value: 'EKMD_library_waitlist' },
            ],
            context: {
              pageUri: window.location.href,
              pageName: 'EKMD — Library Waitlist',
            },
          }),
        }
      );
      if (response.ok) {
        setStatus('success');
        setEmail('');
      } else {
        const data = await response.json().catch(() => ({}));
        setErrorMessage(data?.errors?.[0]?.message || `Submission failed (${response.status})`);
        setStatus('error');
      }
    } catch {
      setErrorMessage('Network error — please try again.');
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEOHead
        title="Content Library — Coming Soon"
        description="The EKMD Content Library is in development. Join the waitlist to be notified when evidence-based articles from Dr. Erick Kaufman, MD launch."
        canonical="https://drerickkaufman.com/content-library"
        noIndex
      />
      <Navigation />

      <main className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="max-w-xl w-full text-center">
          <div className="w-16 h-16 mx-auto mb-6 bg-medical-primary/10 rounded-2xl flex items-center justify-center">
            <BookOpen className="h-8 w-8 text-medical-primary" />
          </div>
          <p className="text-sm font-semibold text-medical-primary uppercase tracking-widest mb-3">
            Coming Soon
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-professional-navy mb-4">
            The EKMD Content Library
          </h1>
          <p className="text-lg text-medical-gray-600 mb-8 leading-relaxed">
            We're building a library of evidence-based articles on functional medicine,
            integrative care, and medical cannabis — written by Dr. Kaufman and the HRx
            provider network. Join the waitlist to be notified at launch.
          </p>

          {status === 'success' ? (
            <div className="bg-medical-primary/5 border border-medical-primary/20 rounded-2xl p-8">
              <CheckCircle className="h-10 w-10 text-medical-primary mx-auto mb-3" />
              <p className="text-lg font-semibold text-professional-navy">
                You're on the list.
              </p>
              <p className="text-sm text-medical-gray-600 mt-1">
                We'll email you when the library launches.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3 max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-medical-gray-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-medical-gray-200 focus:outline-none focus:ring-2 focus:ring-medical-primary/40 focus:border-medical-primary text-professional-navy placeholder-medical-gray-400 transition"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="bg-medical-primary hover:bg-medical-primary/90 disabled:opacity-60 text-white font-semibold px-6 py-3 rounded-xl transition flex items-center justify-center gap-2"
                >
                  {status === 'submitting' ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Notify Me'}
                </button>
              </div>
              {status === 'error' && (
                <p className="text-sm text-red-600">{errorMessage}</p>
              )}
              <p className="text-xs text-medical-gray-400">
                No spam. Unsubscribe anytime.
              </p>
            </form>
          )}

          <div className="mt-12 pt-8 border-t border-medical-gray-200">
            <p className="text-sm text-medical-gray-500 mb-3">
              In the meantime, explore:
            </p>
            <div className="flex flex-wrap justify-center gap-3 text-sm">
              <a href="/services" className="text-medical-primary hover:text-medical-accent font-medium">
                How to Find a Functional Medicine Doctor
              </a>
              <span className="text-medical-gray-300">·</span>
              <a href="/holistically-rx" className="text-medical-primary hover:text-medical-accent font-medium">
                Holistically Rx
              </a>
              <span className="text-medical-gray-300">·</span>
              <a href="/docs-of-cannabis" className="text-medical-primary hover:text-medical-accent font-medium">
                Doctors of Cannabis
              </a>
            </div>
          </div>
        </div>
      </main>

      <DisclaimerBanner />
      <Footer />
      <AIChat />
    </div>
  );
};

export default ContentLibrary;
