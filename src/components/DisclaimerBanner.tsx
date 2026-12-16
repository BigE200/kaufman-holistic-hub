import { Link } from 'react-router-dom';
import { Info } from 'lucide-react';

/**
 * Site-wide compliance banner rendered above the Footer on every page.
 * Mirrors the DOC disclaimer pattern: clearly states Dr. Kaufman is not in
 * clinical practice and that care is delivered by independent providers.
 */
const DisclaimerBanner = () => {
  return (
    <aside
      role="note"
      aria-label="Educational and compliance notice"
      className="bg-professional-navy/95 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-start gap-3 text-white/80 text-xs sm:text-sm leading-relaxed">
          <Info className="h-4 w-4 mt-0.5 flex-shrink-0 text-white/60" aria-hidden="true" />
          <p>
            <span className="font-semibold text-white">Educational content only.</span>{' '}
            Dr. Erick Kaufman, MD is not currently in clinical practice and does not
            provide diagnosis, treatment, or prescriptions through this website. Care
            is delivered by independent, state-licensed providers via{' '}
            <Link to="/holistically-rx" className="underline hover:text-white">Holistically Rx</Link>{' '}
            and{' '}
            <Link to="/docs-of-cannabis" className="underline hover:text-white">Doctors of Cannabis</Link>.{' '}
            <Link to="/medical-disclaimer" className="underline hover:text-white font-medium">
              Read the full medical disclaimer →
            </Link>
          </p>
        </div>
      </div>
    </aside>
  );
};

export default DisclaimerBanner;
