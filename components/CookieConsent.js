'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

/* Consent for Google Analytics. Nothing is requested from Google Analytics before
   "Akzeptieren". The choice is kept in localStorage, not in a cookie. */
const GA_ID = 'G-8BT3HKD7BY';
const STORAGE_KEY = 'cookie-consent';
const OPEN_EVENT = 'open-cookie-settings';

function readChoice() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'accepted' || value === 'declined' ? value : null;
  } catch {
    return null;
  }
}

function saveChoice(value) {
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {
    /* Storage is blocked: the choice counts for this page view only */
  }
}

function loadAnalytics() {
  window[`ga-disable-${GA_ID}`] = false;
  if (document.getElementById('google-analytics')) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  /* Statistics only: no advertising storage, signals or personalisation */
  window.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const script = document.createElement('script');
  script.id = 'google-analytics';
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}

/* Stops Analytics and deletes its cookies (_ga and _ga_…) */
function clearAnalytics() {
  window[`ga-disable-${GA_ID}`] = true;
  const parts = window.location.hostname.split('.');
  const domains = parts.map((_, i) => parts.slice(i).join('.'));
  document.cookie.split(';').forEach((cookie) => {
    const name = cookie.split('=')[0].trim();
    if (!/^_ga(_|$)/.test(name)) return;
    document.cookie = `${name}=; Max-Age=0; path=/`;
    domains.forEach((domain) => {
      document.cookie = `${name}=; Max-Age=0; path=/; domain=${domain}`;
    });
  });
}

/* Opens the banner again, for example from the footer */
export function CookieSettingsButton({ className }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
      Cookie-Einstellungen
    </button>
  );
}

export default function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState(null);
  const bannerRef = useRef(null);
  const openerRef = useRef(null);

  useEffect(() => {
    const stored = readChoice();
    setChoice(stored);
    if (stored === 'accepted') loadAnalytics();
    else clearAnalytics();
    if (!stored) setOpen(true);

    const onOpen = () => {
      openerRef.current = document.activeElement;
      setOpen(true);
      requestAnimationFrame(() => bannerRef.current?.focus());
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  const choose = (value) => {
    const wasLoaded = Boolean(document.getElementById('google-analytics'));
    saveChoice(value);
    setChoice(value);
    setOpen(false);
    openerRef.current?.focus();
    openerRef.current = null;
    if (value === 'accepted') {
      loadAnalytics();
      return;
    }
    clearAnalytics();
    /* A new page view without the script that was already running */
    if (wasLoaded) window.location.reload();
  };

  if (!open) return null;

  return (
    <section ref={bannerRef} tabIndex={-1} className="cookieBanner" aria-labelledby="cookie-banner-title">
      <div className="cookieBannerInner">
        <div>
          <p id="cookie-banner-title" className="cookieBannerTitle">Dürfen wir Google Analytics verwenden?</p>
          <p>
            Damit messen wir, wie unsere Website genutzt wird. Google Analytics wird erst geladen, wenn Sie zustimmen. Ihre Wahl können Sie jederzeit unter «Cookie-Einstellungen» ändern. Mehr dazu:{' '}
            <Link href="/cookies">Cookie-Richtlinie</Link> und <Link href="/datenschutz">Datenschutzerklärung</Link>.
          </p>
          {choice && <p>Ihre aktuelle Wahl: {choice === 'accepted' ? 'akzeptiert' : 'abgelehnt'}</p>}
        </div>
        <div className="cookieBannerBtns">
          <button type="button" className="btn btnPrimary" onClick={() => choose('declined')}>Ablehnen</button>
          <button type="button" className="btn btnPrimary" onClick={() => choose('accepted')}>Akzeptieren</button>
        </div>
      </div>
    </section>
  );
}
