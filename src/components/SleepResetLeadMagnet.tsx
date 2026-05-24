import { useState } from 'react';
import { Download, Moon, Calendar, ClipboardList, CheckCircle, Loader2 } from 'lucide-react';

const HUBSPOT_PORTAL_ID = '5490681';
const HUBSPOT_FORM_ID = '3cf0ed42-181a-45f1-a080-7d66eea66b42';
const PDF_URL = '/downloads/physicians-14-day-sleep-reset.pdf';

const SleepResetLeadMagnet = () => {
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
              {
                objectTypeId: '0-1',
                name: 'ekmd_lead_source',
                value: 'EKMD_sleep_reset_download',
              },
            ],
            context: {
              pageUri: window.location.href,
              pageName: "EKMD — Physician's 14-Day Sleep Reset Download",
            },
          }),
        }
      );

      if (response.ok) {
        setStatus('success');
        setFirstName('');
        setEmail('');
        // Trigger download
        const link = document.createElement('a');
        link.href = PDF_URL;
        link.download = 'physicians-14-day-sleep-reset.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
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

  const benefits = [
    { icon: Calendar, text: 'A 14-day, 3-phase protocol grounded in CBT-I and chronobiology' },
    { icon: ClipboardList, text: 'Daily checklist + a printable quick-reference card' },
    { icon: Moon, text: 'What to do at 3 a.m. when you wake up wired — without Ambien' },
  ];

  return (
    <section className="my-16 sm:my-20">
      <div className="bg-white rounded-3xl shadow-2xl border border-medical-gray-100 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="p-8 sm:p-10 bg-gradient-to-br from-professional-navy to-trust-blue text-white flex flex-col justify-center">
            <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
              <Moon className="h-7 w-7 text-white" />
            </div>
            <p className="text-sm font-semibold text-white/60 uppercase tracking-widest mb-3">
              Free 6-Page PDF
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 leading-tight">
              The Physician's 14-Day Sleep Reset
            </h2>
            <p className="text-white/75 mb-8 leading-relaxed">
              An evidence-based protocol from Dr. Erick Kaufman, MD — built on CBT-I, light
              hygiene, and the few supplements that actually have data behind them.
            </p>
            <div className="space-y-4">
              {benefits.map((b, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <b.icon className="h-4 w-4 text-white/80" />
                  </div>
                  <p className="text-sm text-white/80 leading-relaxed">{b.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-8 sm:p-10 flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-professional-navy mb-2">
              Get the Sleep Reset
            </h3>
            <p className="text-medical-gray-600 mb-6">
              Enter your details and the PDF will download immediately — and we'll email you
              a copy too.
            </p>

            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <CheckCircle className="h-12 w-12 text-medical-primary mb-4" />
                <p className="text-lg font-semibold text-professional-navy mb-2">
                  Your download is starting.
                </p>
                <p className="text-sm text-medical-gray-600 mb-4">
                  If it didn't begin automatically, click below.
                </p>
                <a
                  href={PDF_URL}
                  download
                  className="inline-flex items-center gap-2 text-medical-primary font-semibold hover:underline"
                >
                  <Download className="h-4 w-4" />
                  Download the PDF
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="sleep-firstname"
                    className="block text-sm font-medium text-professional-navy mb-1"
                  >
                    First Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="sleep-firstname"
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
                    htmlFor="sleep-email"
                    className="block text-sm font-medium text-professional-navy mb-1"
                  >
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="sleep-email"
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
                    <>
                      <Download className="h-4 w-4" />
                      Download the Sleep Reset
                    </>
                  )}
                </button>
              </form>
            )}
            <p className="text-xs text-medical-gray-400 text-center mt-4">
              No spam, ever. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SleepResetLeadMagnet;
