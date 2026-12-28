'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { SITE, NAV_LINKS } from '@/data/siteData';
import {
  ClockIcon, MapPinIcon, MenuIcon, CloseIcon,
  FacebookIcon, InstagramIcon, GoogleIcon,
} from '@/components/Icons';

/* Contact bar and menu, the same on every page */
export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuBtnRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Escape closes the phone menu and puts the focus back on its button */
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setMenuOpen(false);
      menuBtnRef.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`siteHeader ${scrolled ? 'headerScrolled' : ''}`}>
      <div className="topBar">
        <div className="topBarInner">
          <div className="topBarLeft">
            <span className="topBarItem"><ClockIcon size={16} /> {SITE.hoursFull}</span>
            <span className="topBarItem"><MapPinIcon size={16} /> {SITE.address}</span>
          </div>
          <div className="topBarSocial">
            <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FacebookIcon /></a>
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><InstagramIcon /></a>
            <a href={SITE.googleBusiness} target="_blank" rel="noopener noreferrer" aria-label="Google"><GoogleIcon /></a>
          </div>
        </div>
      </div>

      <nav className="navbar" aria-label="Hauptnavigation">
        <div className="navInner">
          <Link href="/" className="navLogo" onClick={closeMenu}>
            <Image src={SITE.logoUrl} alt={`${SITE.name} – Startseite`} className="navLogoImg" width={720} height={257} sizes="210px" priority />
          </Link>
          <div className="navLinks">
            {NAV_LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="navLink">{l.label}</Link>
            ))}
            <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btnPrimary btnNav">Termin buchen</a>
          </div>
          <button
            ref={menuBtnRef}
            type="button"
            className="mobileMenuBtn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Menü schliessen' : 'Menü öffnen'}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
        {menuOpen && (
          <div id="mobile-menu" className="mobileMenu">
            {NAV_LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="mobileMenuItem" onClick={closeMenu}>{l.label}</Link>
            ))}
            <p className="mobileMenuHours">{SITE.hoursFull}</p>
            <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btnPrimary btnFull">Termin buchen</a>
          </div>
        )}
      </nav>
    </header>
  );
}
