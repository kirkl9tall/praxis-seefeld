"use client";

import { useEffect } from 'react';

export default function GA4Tracker() {
  useEffect(() => {
    const handleGlobalClick = (e) => {
      let target = e.target;

      // Traverse up to find the closest anchor tag
      while (target && target.tagName !== 'A') {
        target = target.parentNode;
      }

      if (target && target.tagName === 'A' && target.href) {
        if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
          const href = target.href;
          if (href.startsWith('mailto:')) {
            window.gtag('event', 'email_click', {
              event_category: 'engagement',
              event_label: href.replace('mailto:', ''),
            });
          } else if (href.startsWith('tel:')) {
            window.gtag('event', 'click_to_call', {
              event_category: 'engagement',
              event_label: href.replace('tel:', ''),
            });
          } else if (href.includes('app.arzt-direkt.de')) {
            window.gtag('event', 'book_appointment', {
              event_category: 'conversion',
              event_label: href,
            });
          }
        }
      }
    };

    document.addEventListener('click', handleGlobalClick);

    return () => {
      document.removeEventListener('click', handleGlobalClick);
    };
  }, []);

  return null;
}
