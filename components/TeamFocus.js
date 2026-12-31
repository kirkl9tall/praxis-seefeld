'use client';
import { useEffect } from 'react';

/* On a touch screen there is no mouse to hover with: the team card under the finger grows instead.
   Only the attribute "data-focus" is set here; the size is in the styles (.teamAll). */
export default function TeamFocus() {
  useEffect(() => {
    let last = null;
    const touch = (e) => {
      const card = e.target.closest?.('.teamAll > *') ?? null;
      if (card === last) return;
      last?.removeAttribute('data-focus');
      card?.setAttribute('data-focus', '');
      last = card;
    };
    document.addEventListener('touchstart', touch, { passive: true });
    return () => document.removeEventListener('touchstart', touch);
  }, []);

  return null;
}
