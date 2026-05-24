import { Moon, Calendar, ClipboardList } from 'lucide-react';
import LeadMagnetSection, { LeadMagnetSectionProps } from './LeadMagnetSection';

const sleepProps: LeadMagnetSectionProps = {
  leadSource: 'EKMD_sleep_reset_download',
  pageName: "EKMD — Physician's 14-Day Sleep Reset Download",
  eyebrow: 'Free 6-Page PDF',
  heroIcon: Moon,
  title: "The Physician's 14-Day Sleep Reset",
  description:
    'An evidence-based protocol from Dr. Erick Kaufman, MD — built on CBT-I, light hygiene, and the few supplements that actually have data behind them.',
  benefits: [
    { icon: Calendar, text: 'A 14-day, 3-phase protocol grounded in CBT-I and chronobiology' },
    { icon: ClipboardList, text: 'Daily checklist + a printable quick-reference card' },
    { icon: Moon, text: 'What to do at 3 a.m. when you wake up wired — without Ambien' },
  ],
  formHeading: 'Get the Sleep Reset',
  formSubtitle:
    "Enter your details and the PDF will download immediately — and we'll email you a copy too.",
  submitLabel: 'Download the Sleep Reset',
  successHeading: 'Your download is starting.',
  successSubtitle: "If it didn't begin automatically, click below.",
  downloadUrl: '/downloads/physicians-14-day-sleep-reset.pdf',
  downloadFilename: 'physicians-14-day-sleep-reset.pdf',
  fullSection: false,
};

const SleepResetLeadMagnet = () => <LeadMagnetSection {...sleepProps} />;

export default SleepResetLeadMagnet;
