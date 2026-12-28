import { SITE } from '@/data/siteData';
import { CalendarIcon, PhoneIcon } from '@/components/Icons';

/* Phones only */
export default function StickyMobileCTA() {
  return (
    <nav className="stickyMobileCTA" aria-label="Termin und Telefon">
      <a href={`tel:${SITE.phoneTel}`} className="stickyCtaBtn stickyCtaCall"><PhoneIcon size={18} /> Anrufen</a>
      <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="stickyCtaBtn stickyCtaBook"><CalendarIcon size={18} /> Termin buchen</a>
    </nav>
  );
}
