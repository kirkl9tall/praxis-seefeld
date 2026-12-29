import Image from 'next/image';
import Link from 'next/link';
import ArrowRight from 'lucide-react/dist/esm/icons/arrow-right.mjs';
import { SITE } from '@/data/siteData';
import { getServices } from '@/data/services';
import { ICONS } from '@/components/serviceIcons';
import { PhoneIcon, CalendarIcon } from '@/components/Icons';

const QUICK = getServices(['akutsprechstunde', 'vorsorge-checkup', 'impfungen-reisemedizin', 'verkehrsmedizin']);

/* One wave period is 1200 wide and drawn twice, so moving it by half its width loops without a jump */
const wave = (y, h) =>
  `M0 ${y}q150 ${-h} 300 0t300 0 300 0 300 0 300 0 300 0 300 0 300 0V120H0Z`;

/* The lake in front of the practice gives the shapes: the photo has a shoreline, the section ends in water */
export default function HeroSection() {
  return (
    <section id="hero" className="hero">
      <svg className="heroShapes" width="0" height="0" aria-hidden="true" focusable="false">
        <clipPath id="shore" clipPathUnits="objectBoundingBox">
          <path d="M.2 0C.02 .2 .3 .4 .15 .64C.05 .8 .08 .92 .16 1H1V0Z" />
        </clipPath>
        <clipPath id="shore-phone" clipPathUnits="objectBoundingBox">
          <path d="M0 0H1V.86C.8 1.02 .66 .8 .46 .87C.28 .94 .14 1.02 0 .9Z" />
        </clipPath>
      </svg>

      <div className="heroPhoto">
        <div className="heroPhotoEdge" />
        <div className="heroPhotoCut">
          <Image src="/images/arzt-mit-stethoskop.webp" alt="Arzt im weissen Kittel mit Stethoskop in der Hand" fill priority fetchPriority="high" sizes="(max-width: 900px) 100vw, 56vw" />
        </div>
      </div>

      <div className="heroInner">
        <div className="heroContent">
          <h1 className="heroTitle">Ihre Hausarztpraxis in Zürich-Seefeld</h1>
          <p className="heroTitleAccent">Neue Patienten willkommen</p>
          <p className="heroDesc">Ihr persönlicher medizinischer Ansprechpartner im Herzen von Zürich-Seefeld an der Seefeldstrasse 187. Wir bieten Ihnen hausärztliche Grundversorgung, präventive Medizin und individuelle Beratung in vertrauensvoller Atmosphäre.</p>
          <div className="heroBtns">
            <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btnWhite btnLarge"><CalendarIcon /> Termin vereinbaren</a>
            <a href={`tel:${SITE.phoneTel}`} className="btn btnSecondary"><PhoneIcon /> {SITE.phone}</a>
          </div>
          <p className="heroNote">Schnelle Online- &amp; telefonische Terminvergabe. {SITE.hoursNote}.</p>
        </div>
      </div>

      <div className="heroWater" aria-hidden="true">
        <svg viewBox="0 0 2400 120" preserveAspectRatio="none"><path d={wave(48, 44)} /></svg>
        <svg viewBox="0 0 2400 120" preserveAspectRatio="none"><path d={wave(62, 36)} /></svg>
        <svg viewBox="0 0 2400 120" preserveAspectRatio="none"><path d={wave(80, 28)} /></svg>
      </div>

      <nav className="quick" aria-labelledby="quick-title">
        <h2 id="quick-title">Womit können wir Ihnen helfen?</h2>
        <ul role="list">
          {QUICK.map((s) => {
            const Icon = ICONS[s.icon];
            return (
              <li key={s.slug}>
                <Link href={s.href}>
                  <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                  <span>{s.title}</span>
                  <ArrowRight className="quickArrow" size={18} aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </section>
  );
}
