'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect, useRef, useCallback } from 'react';
import { SITE, SERVICES, TEAM, NAV_LINKS, FEATURES, FOOTER_SERVICES, NATURMEDIZIN, FOOTER_PARTNERS } from '@/data/siteData';
import dynamic from 'next/dynamic';
import FadeIn from '@/components/FadeIn';
import PrpLongevitySection from '@/components/PrpLongevitySection';
import ServicesSection from '@/components/ServicesSection';
import MedicalHero from '@/components/MedicalHero';
import { User } from 'lucide-react';

const ServiceModal = dynamic(() => import('@/components/ServiceModal'), { ssr: false });
const AboutModal = dynamic(() => import('@/components/AboutModal'), { ssr: false });
const TeamModal = dynamic(() => import('@/components/TeamModal'), { ssr: false });
const NaturmedizinModal = dynamic(() => import('@/components/NaturmedizinModal'), { ssr: false });
import {
  PhoneIcon, MailIcon, MapPinIcon, ClockIcon, CalendarIcon,
  MenuIcon, CloseIcon, ArrowRightIcon,
  FacebookIcon, InstagramIcon, StarIcon, GoogleIcon, UserIcon,
} from '@/components/Icons';

/* ── Section Title ── */
function SectionTitle({ sub, title, light }) {
  return (
    <div className="sectionTitle">
      <p className={`sectionSub ${light ? 'sectionSubLight' : ''}`}>{sub}</p>
      <h2 className={`sectionH2 ${light ? 'sectionH2Light' : ''}`}>{title}</h2>
      <div className="sectionLine" />
    </div>
  );
}

const FAQS = [
  {
    q: "Nimmt die Hausarztpraxis am Seefeld neue Patientinnen und Patienten auf?",
    a: "Ja, wir nehmen jederzeit gerne neue Patientinnen und Patienten aller Altersgruppen aus Zürich Seefeld (Kreis 8), Riesbach sowie dem Grossraum Zürich auf. Sie können Ihren Termin jederzeit bequem online über unser Buchungsportal oder telefonisch unter 044 422 24 13 vereinbaren."
  },
  {
    q: "Bieten Sie zeitnahe Akuttermine bei plötzlichen Beschwerden an?",
    a: "Bei akuten gesundheitlichen Beschwerden bemühen wir uns stets um zeitnahe Konsultationen am selben Tag. Bitte nehmen Sie vorab kurz telefonisch unter 044 422 24 13 Kontakt mit uns auf oder nutzen Sie unsere Online-Terminbuchung für einen Akuttermin, damit wir Sie optimal einplanen können."
  },
  {
    q: "Welche diagnostischen Abklärungen (Labor, EKG, Lungenfunktion) stehen direkt vor Ort zur Verfügung?",
    a: "In unserer Praxis an der Seefeldstrasse 187 bieten wir moderne In-House-Diagnostik: Unser Praxislabor liefert wichtige Blut- und Entzündungswerte (wie CRP, Blutbild, Blutzucker) sowie Urinanalysen meist innerhalb von 10 bis 15 Minuten. Ergänzend führen wir Ruhe- und Langzeit-EKG sowie Spirometrie (Lungenfunktionstest) durch."
  },
  {
    q: "Wo befindet sich die Praxis in Zürich Seefeld und wie erreiche ich sie mit den öffentlichen Verkehrsmitteln?",
    a: "Die Hausarztpraxis liegt an der Seefeldstrasse 187, 8008 Zürich im Herzen von Kreis 8. Sie erreichen uns in wenigen Gehminuten mit den Tramlinien 2 und 4 (Haltestellen Höschgasse oder Fröhlichstrasse) sowie dem Bus 33. Auch von Stadelhofen, Bellevue und Tiefenbrunnen sind wir in wenigen Minuten erreichbar."
  }
];


/* ── Photo Slider ── */
function PhotoSlider({ photos }) {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef(null);
  const next = useCallback(() => setCurrent(c => (c + 1) % photos.length), [photos.length]);
  const prev = useCallback(() => setCurrent(c => (c - 1 + photos.length) % photos.length), [photos.length]);
  useEffect(() => {
    timerRef.current = setInterval(next, 4500);
    return () => clearInterval(timerRef.current);
  }, [next]);
  const goTo = (i) => { setCurrent(i); clearInterval(timerRef.current); timerRef.current = setInterval(next, 4500); };

  return (
    <div className="sliderWrap">
      <div className="sliderTrack" style={{ transform: `translateX(-${current * 100}%)` }}>
        {photos.map((p, i) => (
          <Image key={i} src={p.src} alt={p.alt} className="sliderImg" width={1200} height={800} style={{ objectFit: 'cover', width: '100%', height: '100%' }} sizes="(max-width: 768px) 100vw, 1200px" loading="lazy" />
        ))}
      </div>
      <div className="sliderOverlay">
        <p className="sliderAddress">{SITE.addressStreet}</p>
        <p className="sliderCity">{SITE.addressCity}</p>
      </div>
      <button className="sliderArrow sliderArrowL" onClick={prev} aria-label="Vorherige">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="15 18 9 12 15 6" /></svg>
      </button>
      <button className="sliderArrow sliderArrowR" onClick={next} aria-label="Nächste">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="9 6 15 12 9 18" /></svg>
      </button>
      <div className="sliderDots">
        {photos.map((_, i) => (
          <button key={i} className={`sliderDot ${i === current ? 'sliderDotActive' : ''}`} onClick={() => goTo(i)} aria-label={`Foto ${i + 1}`} />
        ))}
      </div>
    </div>
  );
}


/* ══════════ MAIN PAGE ══════════ */
export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [activeTeam, setActiveTeam] = useState(null);
  const [natMedOpen, setNatMedOpen] = useState(false);

  useEffect(() => {
    let scrolled50 = false;
    const h = () => {
      setScrolled(window.scrollY > 40);
      
      // GA4 Scroll Tracking (50%)
      if (!scrolled50) {
        const scrollPercent = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
        if (scrollPercent >= 50) {
          scrolled50 = true;
          if (window.gtag) window.gtag('event', 'scroll_depth_50');
        }
      }
    };
    h();
    window.addEventListener('scroll', h, { passive: true });
    
    // Global click listener for GA4 events
    const handleClick = (e) => {
      const target = e.target.closest('a');
      if (!target) return;
      
      if (target.href === SITE.bookingUrl || target.href.includes('booking')) {
        if (window.gtag) window.gtag('event', 'click_book_appointment');
      } else if (target.href.startsWith('tel:')) {
        if (window.gtag) window.gtag('event', 'click_phone_call');
      }
    };
    document.addEventListener('click', handleClick);
    
    return () => {
      window.removeEventListener('scroll', h);
      document.removeEventListener('click', handleClick);
    };
  }, []);

  const scrollTo = (id) => { setMenuOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); };

  const openFooterService = (serviceIndex) => {
    scrollTo('services');
  };

  return (
    <>
      {/* Modals */}
      {aboutOpen && <AboutModal onClose={() => setAboutOpen(false)} />}
      {activeTeam !== null && <TeamModal member={TEAM[activeTeam]} onClose={() => setActiveTeam(null)} />}
      {natMedOpen && <NaturmedizinModal onClose={() => setNatMedOpen(false)} />}

      {/* ══════════ SITE HEADER ══════════ */}
      <header className={`siteHeader ${scrolled ? 'headerScrolled' : ''}`}>
        {/* ══════════ TOP BAR ══════════ */}
        <div className={`topBar ${scrolled ? 'topBarHidden' : ''}`} role="banner">
          <div className="topBarInner">
            <div className="topBarLeft">
              <span className="topBarItem"><ClockIcon size={16} /> {SITE.hours}</span>
              <span className="topBarItem"><MapPinIcon size={16} /> {SITE.address}</span>
            </div>
            <div className="topBarSocial">
              <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FacebookIcon /></a>
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><InstagramIcon /></a>
              <a href={SITE.googleBusiness} target="_blank" rel="noopener noreferrer" aria-label="Google Business"><GoogleIcon /></a>
            </div>
          </div>
        </div>

        {/* ══════════ NAVBAR ══════════ */}
        <nav className={`navbar ${scrolled ? 'navbarScrolled' : ''}`} role="navigation" aria-label="Hauptnavigation">
          <div className="navInner">
            <div className="navLogo" onClick={() => scrollTo('hero')}>
              <Image src={SITE.logoUrl} alt="Hausarztpraxis am Seefeld" className="navLogoImg" width={250} height={70} style={{ objectFit: 'contain', width: 'auto', height: '100%' }} priority />
            </div>
            <div className="navLinks">
              {NAV_LINKS.map((l) => (
                <a key={l.id} href={`#${l.id}`} className="navLink" onClick={(e) => { e.preventDefault(); scrollTo(l.id); }} style={{ textDecoration: 'none' }}>{l.label}</a>
              ))}
              <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btnPrimary btnNav">Termin buchen</a>
            </div>
            <button className="mobileMenuBtn" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? 'Menü schliessen' : 'Menü öffnen'}>{menuOpen ? <CloseIcon /> : <MenuIcon />}</button>
          </div>
          {menuOpen && (
            <div className="mobileMenu">
              {NAV_LINKS.map((l) => <a key={l.id} href={`#${l.id}`} className="mobileMenuItem" onClick={(e) => { e.preventDefault(); scrollTo(l.id); }} style={{ textDecoration: 'none' }}>{l.label}</a>)}
              <div style={{ paddingTop: 16 }}><a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btnPrimary" style={{ width: '100%', justifyContent: 'center' }}>Termin buchen</a></div>
            </div>
          )}
        </nav>
      </header>

      <main role="main">
      {/* ══════════ HERO ══════════ */}
      <section id="hero" className="hero">
        <div className="heroOrb1" /><div className="heroOrb2" /><div className="heroDots" />
        <div className="heroInner">
          <div className="heroGrid">
            <div className="heroContent">
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '12px', marginBottom: '24px' }}>
                <div className="heroBadge" style={{ margin: 0 }}><span className="heroBadgeDot" style={{ backgroundColor: '#22c55e', boxShadow: '0 0 8px rgba(34, 197, 94, 0.6)' }} />IHRE GESUNDHEIT IM FOKUS</div>
                <div className="heroBadge" style={{ margin: 0 }}><span className="heroBadgeDot" style={{ backgroundColor: '#0284c7', boxShadow: '0 0 8px rgba(2, 132, 199, 0.6)' }} />SCHNELLE ONLINE- &amp; TELEFONISCHE TERMINVERGABE</div>
              </div>
              <h1 className="heroTitle">Ihr Hausarzt in Zürich-Seefeld<br /><span className="heroTitleAccent">Neue Patienten willkommen</span></h1>
              <p className="heroDesc">Ihr persönlicher medizinischer Ansprechpartner im Herzen von Zürich Seefeld an der Seefeldstrasse 187. Wir bieten Ihnen eine ganzheitliche hausärztliche Grundversorgung, präventive Medizin und individuelle Beratung in vertrauensvoller Atmosphäre.</p>
              <div className="heroBtns">
                <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btnPrimary" style={{ fontSize: 16, padding: '16px 36px' }}><CalendarIcon /> Termin vereinbaren</a>
                <a href={`tel:${SITE.phoneTel}`} className="btn btnSecondary"><PhoneIcon /> {SITE.phone}</a>
              </div>
            </div>
            <div className="heroVisual" style={{ flex: '1 1 48%' }}>
              <MedicalHero />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ FEATURES ══════════ */}
      <section className="features">
        <div className="featuresInner">
          <div className="featuresGrid">
            {FEATURES.map((f, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="featureCard">
                  <div className="featureEmoji">{f.emoji}</div>
                  <div className="featureLabel">{f.label}</div>
                  <div className="featureSub">{f.sub}</div>
                  {f.desc && <div className="featureDesc">{f.desc}</div>}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ ABOUT ══════════ */}
      <section id="about" className="about">
        <div className="aboutInner">
          <div className="aboutGrid">
            <FadeIn className="aboutVisual">
              <PhotoSlider photos={SITE.praxisPhotos} />
            </FadeIn>
            <FadeIn delay={0.2} className="aboutText">
              <p style={{ fontFamily: 'var(--f-head)', fontSize: 20, letterSpacing: 3, textTransform: 'uppercase', color: '#0e75a3', marginBottom: 12, fontWeight: 600 }}>Über unsere Praxis</p>
              <h2 style={{ fontFamily: 'var(--f-head)', fontSize: 'clamp(28px,3.5vw,40px)', fontWeight: 700, color: 'var(--navy)', lineHeight: 1.2, marginBottom: 24 }}>Moderne Diagnostik in Zürich-Seefeld: Internes Labor & EKG direkt in der Praxis</h2>
              <p>In unserer modernen Praxis bieten wir Ihnen eine umfassende, auf Ihre individuellen Bedürfnisse abgestimmte Erstversorgung. Unser erfahrenes Team legt grössten Wert auf persönliche Betreuung, Vertrauen und Prävention.</p>
              <p>Von hausärztlicher Betreuung mit Vorsorge, Diagnostik und Therapie über Akutbehandlungen nach Voranmeldung bis hin zu kleinchirurgischen Eingriffen decken wir ein umfangreiches medizinisches Spektrum ab.</p>
              <p style={{ marginBottom: 32 }}>Als allgemeinmedizinische Praxis arbeiten wir eng mit Fachärzten, Spitälern und Apotheken der Region Zürich zusammen, nach den Qualitätsstandards der FMH.</p>
              <button onClick={() => setAboutOpen(true)} className="btn btnOutline">Mehr erfahren</button>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ══════════ SERVICES (Uniform Moving Marquee & Direct SEO Links) ══════════ */}
      <ServicesSection />
      {/* ══════════ NATURMEDIZIN & LONGEVITY (PRP HIGHLIGHT) ══════════ */}
      <PrpLongevitySection onOpenModal={() => setNatMedOpen(true)} />
      {/* ══════════ MED-ESTHEC BANNER ══════════ */}
      <section className="medEsthec">
        <div className="medEsthecInner">
          <FadeIn className="medEsthecContent">
            <div className="medEsthecLogoWrap">
              <Image src="/images/medesthec-logo.jpg" alt="Med-Esthec" className="medEsthecLogo" width={400} height={200} style={{ objectFit: 'contain' }} />
            </div>
            <div className="medEsthecText">
              <p className="medEsthecSub">Auch in unserer Praxis</p>
              <h2 className="medEsthecTitle">Ästhetische Medizin</h2>
              <p className="medEsthecDesc">
                Hautverjüngung, Faltenbehandlung, PRP-Therapie und mehr — professionelle ästhetische Behandlungen direkt in unserer Praxis am Seefeld.
              </p>
              <a href="https://www.med-esthec.ch" target="_blank" rel="noopener noreferrer" className="btn btnMedEsthec">
                Mehr erfahren <ArrowRightIcon />
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
      {/* ══════════ PREVENTION ══════════ */}
      <section className="prevention">
        <div className="preventionDots" />
        <div className="preventionInner">
          <FadeIn>
            <SectionTitle sub="Prävention & Pflege" title="Reisemedizin, Impfungen & Verkehrsmedizin – Ihr Arzt für alle Lebenslagen in 8008 Zürich" light />
            <p>Wir beraten Sie zu Ernährung, Bewegung, Stressbewältigung und Krankheitsfrüherkennung. Durch gezielte Prävention helfen wir Ihnen, Risiken frühzeitig zu erkennen.</p>
            <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btnGreenDark" style={{ fontSize: 16, padding: '16px 36px' }}><CalendarIcon /> Jetzt Termin vereinbaren</a>
          </FadeIn>
        </div>
      </section>

      {/* ══════════ TEAM – with photos + clickable ══════════ */}
      <section id="team" className="team">
        <div className="teamInner">
          <SectionTitle sub="Unser Team" title="Wir sprechen Arabisch, Englisch & mehr – Ihre mehrsprachige Praxis in Kreis 8" />
          <FadeIn>
            <p className="teamDesc">Unser Ärzteteam besteht aus erfahrenen und engagierten Fachärzten, die sich mit Kompetenz und Menschlichkeit um Ihre Gesundheit kümmern.</p>
          </FadeIn>
          <div className="teamGrid">
            {TEAM.map((t, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <Link href={`/team/${t.slug}`} className="teamCard teamCardClickable" style={{ textDecoration: 'none', color: 'inherit' }}>
                  {t.photo ? (
                    <Image src={t.photo} alt={t.name} className="teamPhoto" width={400} height={400} style={{ objectFit: 'cover', objectPosition: 'top center', width: '100%', height: 'auto', aspectRatio: '1 / 1', borderRadius: '12px' }} sizes="(max-width: 600px) 80vw, 250px" loading="lazy" />
                  ) : (
                    <div className="teamAvatar" style={{ width: '100%', height: 'auto', aspectRatio: '1 / 1', borderRadius: '12px' }}>
                      <User size={140} strokeWidth={1.2} color="#0e75a3" />
                    </div>
                  )}
                  <h3>{t.name}</h3>
                  <p>{t.role}</p>
                  {t.roleDetail && <p>{t.roleDetail}</p>}
                  {t.languages && <p style={{ fontSize: 11, color: 'var(--text-light)', marginTop: 4 }}>🌐 {t.languages}</p>}
                  <span className="teamMore" style={{ opacity: 1, marginTop: 14, color: '#0e75a3', fontWeight: 600 }}>Arztprofil & Vita ansehen →</span>
                </Link>
              </FadeIn>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 36 }}>
            <Link href="/team" className="btn btnOutline" style={{ fontSize: 15, padding: '12px 28px' }}>
              Unser gesamtes Praxisteam kennenlernen →
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════ FAQ SECTION ══════════ */}
      <section id="faq" className="faqSection">
        <div className="faqInner">
          <SectionTitle sub="Häufige Fragen" title="Fragen & Antworten zu unserer Praxis in Zürich Seefeld" />
          <p className="faqSubtitle">
            Wissenswertes zu Terminbuchungen, zeitnahen Akutterminen, Diagnostik vor Ort
            und unserer Praxis an der Seefeldstrasse 187 in Zürich Kreis 8.
          </p>
          <div className="faqList">
            {FAQS.map((faq, idx) => (
              <FadeIn key={idx} delay={(idx % 4) * 0.05}>
                <details className="faqItem">
                  <summary className="faqSummary">
                    <span>{faq.q}</span>
                    <span className="faqIcon" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </span>
                  </summary>
                  <div className="faqAnswer">
                    <p>{faq.a}</p>
                  </div>
                </details>
              </FadeIn>
            ))}
          </div>
          <div className="faqCtaWrap">
            <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btnPrimary" style={{ fontSize: 15, padding: '14px 32px' }}>
              <CalendarIcon /> Online Termin vereinbaren
            </a>
            <a href={`tel:${SITE.phoneTel}`} className="btn btnOutline" style={{ fontSize: 15, padding: '14px 32px' }}>
              <PhoneIcon /> {SITE.phone}
            </a>
          </div>
        </div>
      </section>

      {/* ══════════ CONTACT ══════════ */}
      <section id="contact" className="contact">
        <div className="contactInner">
          <SectionTitle sub="Kontakt" title="So erreichen Sie uns" />
          <div className="contactGrid">
            {[
              { icon: <MapPinIcon />, title: 'Adresse', lines: [SITE.addressStreet, SITE.addressCity], href: SITE.mapsLink },
              { icon: <PhoneIcon />, title: 'Telefon', lines: [SITE.phone], href: `tel:${SITE.phoneTel}` },
              { icon: <MailIcon />, title: 'E-Mail', lines: [SITE.email], href: `mailto:${SITE.email}` },
              { icon: <CalendarIcon />, title: 'Online Termin', lines: ['Jetzt buchen'], href: SITE.bookingUrl },
            ].map((c, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <a href={c.href} target="_blank" rel="noopener noreferrer" className="contactCard">
                  <div className="contactCardIcon">{c.icon}</div>
                  <h3>{c.title}</h3>
                  {c.lines.map((l, j) => <p key={j}>{l}</p>)}
                </a>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={0.15}>
            <div style={{ marginTop: 40, textAlign: 'center' }}>
              <a href="https://g.page/r/CQECkiQ2P_tsEBM/review" target="_blank" rel="noopener noreferrer" className="btn btnPrimary" style={{ fontSize: 16, padding: '16px 36px', background: '#0e75a3' }}>
                <StarIcon size={18} /> Bewerten Sie uns auf Google
              </a>
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="mapWrap">
              <iframe title="Praxis Seefeld Karte" src={SITE.mapEmbed} loading="lazy" allowFullScreen />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ══════════ HOURS STRIP – gradient green→blue ══════════ */}
      <section className="hoursStrip">
        <div className="hoursInner">
          <div className="hoursText"><ClockIcon /><strong>Öffnungszeiten:</strong><span>{SITE.hours}</span></div>
          <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btnWhite" style={{ padding: '10px 28px', fontSize: 14 }}>Jetzt Termin buchen</a>
          <a href="https://g.page/r/CQECkiQ2P_tsEBM/review" target="_blank" rel="noopener noreferrer" className="btn btnSecondary" style={{ padding: '10px 28px', fontSize: 14 }}>
            <StarIcon size={16} /> Auf Google bewerten
          </a>
        </div>
      </section>

      </main>

      {/* ══════════ FOOTER ══════════ */}
      <footer className="footer" role="contentinfo">
        <div className="footerInner">
          <div className="footerGrid">
            {/* Col 1 – Logo & partner */}
            <div>
              <div className="footerLogo">
                <Image src={SITE.logoUrl} alt="Hausarztpraxis am Seefeld" className="footerLogoImg" width={250} height={70} style={{ objectFit: 'contain', width: '100%', height: 'auto' }} />
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.75, maxWidth: 300, marginBottom: 24 }}>Von hausärztlicher Betreuung mit Vorsorge, Diagnostik und Therapie über Akutbehandlungen nach Voranmeldung bis hin zu kleinchirurgischen Eingriffen.</p>
              {/* Partner */}
              <div style={{ marginTop: 8 }}>
                <p style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 10, color: 'rgba(255,255,255,.7)' }}>Partner</p>
                <a href="https://www.laborteam.ch" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block' }} aria-label="Partner Labor Team">
                  <Image src="/images/labor-team.png" alt="Labor Team" width={150} height={50} style={{ borderRadius: 6, opacity: 0.85, transition: 'opacity .3s', objectFit: 'contain' }} />
                </a>
              </div>
            </div>

            {/* Col 2 – Navigation */}
            <div>
              <h4>Navigation</h4>
              {NAV_LINKS.map((l) => (
                <a key={l.id} href={`#${l.id}`} className="footerLink" onClick={(e) => { e.preventDefault(); scrollTo(l.id); }} style={{ display: 'block', textDecoration: 'none' }}>
                  {l.label}
                </a>
              ))}
              <Link href="/team" className="footerLink" style={{ display: 'block' }}>
                Praxisteam Übersicht
              </Link>
            </div>

            {/* Col 3 – Leistungen */}
            <div>
              <h4>Leistungen</h4>
              {FOOTER_SERVICES.map((s) => (
                <Link
                  key={s.slug || s.label}
                  href={s.slug === 'verkehrsmedizin' ? '/verkehrsmedizin' : `/leistungen/${s.slug}`}
                  className="footerLink"
                  style={{ display: 'block' }}
                >
                  {s.label}
                </Link>
              ))}
            </div>

            {/* Col 4 – Praxisteam & Partner */}
            <div>
              <h4>Ärzte & Team</h4>
              {TEAM.map((m) => (
                <Link key={m.slug} href={`/team/${m.slug}`} className="footerLink" style={{ display: 'block' }}>
                  {m.name}
                </Link>
              ))}
              <h4 style={{ marginTop: 22 }}>Partner</h4>
              {FOOTER_PARTNERS.map((p) => (
                <a key={p.label} href={p.link} target="_blank" rel="noopener noreferrer" className="footerLink" style={{ display: 'block' }}>
                  {p.label}
                </a>
              ))}
            </div>

            {/* Col 4 – Contact */}
            <div>
              <h4>Kontakt</h4>
              <div className="footerContactItem"><MapPinIcon size={18} /><span>{SITE.address}</span></div>
              <div className="footerContactItem"><PhoneIcon size={18} /><a href={`tel:${SITE.phoneTel}`}>{SITE.phone}</a></div>
              <div className="footerContactItem"><MailIcon size={18} /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></div>
              <div className="footerSocial">
                <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FacebookIcon /></a>
                <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><InstagramIcon /></a>
                <a href={SITE.googleBusiness} target="_blank" rel="noopener noreferrer" aria-label="Google Business"><GoogleIcon /></a>
              </div>
              <div style={{ marginTop: 24 }}>
                <a href={SITE.googleBusiness} target="_blank" rel="noopener noreferrer" className="btn btnOutline" style={{ borderColor: 'rgba(255,255,255,0.4)', color: 'white', padding: '10px 20px', fontSize: 13, width: '100%', justifyContent: 'center' }}>
                  <StarIcon size={16} /> Auf Google bewerten
                </a>
              </div>
            </div>
          </div>

          {/* Bottom bar with legal links */}
          <div className="footerBottom">
            <p>&copy; {new Date().getFullYear()} Hausarztpraxis am Seefeld. Alle Rechte vorbehalten.</p>
            <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'center' }}>
              <a href="/impressum" className="footerLegal">Impressum</a>
              <a href="/datenschutz" className="footerLegal">Datenschutz</a>
              <a href="/cookies" className="footerLegal">Cookies</a>
              <span style={{ color: 'rgba(255,255,255,.6)' }}>|</span>
              <a href="https://jerumed-nexus.ch" target="_blank" rel="noopener noreferrer" style={{ color: '#82C2E6', textDecoration: 'none' }} title="Jerumed Nexus">Designed by Jerumed Nexus</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
