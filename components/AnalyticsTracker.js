'use client';
import { useEffect } from 'react';

/* Sends clicks on mail, phone and booking links to Google Analytics.
   window.gtag exists only after the visitor has agreed (CookieConsent.js). */
export default function AnalyticsTracker() {
  useEffect(() => {
    const onClick = (e) => {
      const href = e.target.closest?.('a')?.href;
      if (!href || typeof window.gtag !== 'function') return;
      if (href.startsWith('mailto:')) {
        window.gtag('event', 'email_click', { event_category: 'engagement', event_label: href.slice(7) });
      } else if (href.startsWith('tel:')) {
        window.gtag('event', 'click_to_call', { event_category: 'engagement', event_label: href.slice(4) });
      } else if (href.includes('app.arzt-direkt.de')) {
        window.gtag('event', 'book_appointment', { event_category: 'conversion', event_label: href });
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
}
