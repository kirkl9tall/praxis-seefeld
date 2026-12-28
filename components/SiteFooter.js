import Image from 'next/image';
import Link from 'next/link';
import { SITE, NAV_LINKS, FOOTER_PARTNERS } from '@/data/siteData';
import { SERVICE_PAGES } from '@/data/services';
import { TEAM } from '@/data/team';
import FooterGroup from '@/components/FooterGroup';
import { CookieSettingsButton } from '@/components/CookieConsent';
import {
  PhoneIcon, MailIcon, MapPinIcon, ClockIcon,
  FacebookIcon, InstagramIcon, GoogleIcon, StarIcon,
} from '@/components/Icons';

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footerInner">
        <div className="footerGrid">
          <div>
            <div className="footerLogo">
              <Image src={SITE.logoUrl} alt={SITE.name} className="footerLogoImg" width={720} height={257} sizes="210px" />
            </div>
            <p className="footerText">Hausärztliche Betreuung mit Vorsorge, Diagnostik und Therapie sowie Akutbehandlungen nach Voranmeldung.</p>
            <p className="footerPartnerLabel">Partner</p>
            <a href="https://www.laborteam.ch" target="_blank" rel="noopener noreferrer" className="footerPartnerLogo" aria-label="Partner: Labor Team">
              <Image src="/images/labor-team.png" alt="" width={75} height={50} />
            </a>
          </div>

          <FooterGroup id="footer-navigation" title="Navigation">
            {NAV_LINKS.map((l) => <Link key={l.href} href={l.href} className="footerLink">{l.label}</Link>)}
          </FooterGroup>

          <FooterGroup id="footer-leistungen" title="Leistungen">
            {SERVICE_PAGES.map((s) => <Link key={s.slug} href={s.href} className="footerLink">{s.title}</Link>)}
          </FooterGroup>

          <FooterGroup id="footer-team" title="Ärzte & Partner">
            {TEAM.map((d) => <Link key={d.slug} href={`/team/${d.slug}`} className="footerLink">{d.name}</Link>)}
            {FOOTER_PARTNERS.map((p) => (
              <a key={p.label} href={p.link} target="_blank" rel="noopener noreferrer" className="footerLink">{p.label}</a>
            ))}
          </FooterGroup>

          <div>
            <h2 className="footerTitle">Kontakt</h2>
            <div className="footerContactItem"><MapPinIcon size={18} /><a href={SITE.mapsLink} target="_blank" rel="noopener noreferrer">{SITE.address}</a></div>
            <div className="footerContactItem"><PhoneIcon size={18} /><a href={`tel:${SITE.phoneTel}`}>{SITE.phone}</a></div>
            <div className="footerContactItem"><MailIcon size={18} /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></div>
            <div className="footerContactItem"><ClockIcon size={18} /><span>{SITE.hours}<br />{SITE.closed}<br />{SITE.hoursNote}</span></div>
            <div className="footerSocial">
              <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FacebookIcon /></a>
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><InstagramIcon /></a>
              <a href={SITE.googleBusiness} target="_blank" rel="noopener noreferrer" aria-label="Google"><GoogleIcon /></a>
            </div>
            <a href={SITE.googleBusiness} target="_blank" rel="noopener noreferrer" className="btn btnSecondary footerReview">
              <StarIcon size={16} /> Auf Google bewerten
            </a>
          </div>
        </div>

        <div className="footerBottom">
          <p>&copy; {new Date().getFullYear()} {SITE.name}. Alle Rechte vorbehalten.</p>
          <div className="footerBottomLinks">
            <Link href="/impressum" className="footerLegal">Impressum</Link>
            <Link href="/datenschutz" className="footerLegal">Datenschutz</Link>
            <Link href="/cookies" className="footerLegal">Cookies</Link>
            <CookieSettingsButton className="footerLegal" />
            <a href="https://jerumed-nexus.ch" target="_blank" rel="noopener noreferrer" className="footerDesigner">Designed by Jerumed Nexus</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
