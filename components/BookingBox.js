import { SITE } from '@/data/siteData';
import { CalendarIcon, ClockIcon, MapPinIcon, PhoneIcon } from '@/components/Icons';

export default function BookingBox({ title = 'Termin buchen' }) {
  return (
    <section className="bookingBox">
      <h2>{title}</h2>
      <ul className="bookingFacts" role="list">
        <li><MapPinIcon size={20} /><span><strong>{SITE.name}</strong>{SITE.address}</span></li>
        <li><PhoneIcon size={20} /><span><strong>Telefon</strong><a href={`tel:${SITE.phoneTel}`}>{SITE.phone}</a></span></li>
        <li><ClockIcon size={20} /><span><strong>{SITE.hoursNote}</strong>{SITE.hours}<br />{SITE.closed}</span></li>
      </ul>
      <div className="bookingBtns">
        <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btnPrimary"><CalendarIcon /> Online Termin buchen</a>
        <a href={`tel:${SITE.phoneTel}`} className="btn btnOutline"><PhoneIcon /> {SITE.phone}</a>
      </div>
    </section>
  );
}
