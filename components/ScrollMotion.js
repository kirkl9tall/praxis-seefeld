'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/* The blocks of a page come up like out of the lake: from below, a little tilted, and they settle on
   the water. In a row the left one comes first, so the row moves like a wave.
   Everything is visible without this script: it only hides what is still
   below the screen, and it does nothing for visitors who asked for less motion. */
const BLOCKS = [
  '.featuresInner > li', '.fadeIn', '.servicesHeader', '.stage', '.teamInner > .sectionTitle', '.teamDesc',
  '.homeBlogHead', '.tileRow > .tile', '.faqInner > .sectionTitle', '.faqItem', '.contactInner > .sectionTitle',
  '.contactCard', '.contactHours', '.mapWrap', '.prpSectionHeader', '.prpFilterBar', '.prpCard',
  '.serviceGroupTitle', '.serviceCard', '.serviceDetails', '.bookingBox', '.innerPhoto', '.innerSection',
  '.innerFaq > h2', '.innerFaqItem', '.innerRelated > h2', '.innerLink', '.pager > *', '.blogNews h2', '.blogNews li',
  '.articleBody > *', '.articleMore > h2', '.teamListItem', '.groupTeamHead', '.groupTeamList > li', '.doctorIntro', '.footerGrid > *',
].join(', ');

/* place: 0 at the left edge of the screen, 1 at the right edge */
function surface(el, { place, wide }) {
  const tilt = wide ? 0 : (place < 0.5 ? -2.2 : 2.2);
  el.animate(
    [
      { opacity: 0, transform: `translateY(72px) rotate(${tilt}deg)`, easing: 'cubic-bezier(.22, .8, .3, 1)' },
      { opacity: 1, transform: `translateY(-7px) rotate(${tilt * -0.18}deg)`, offset: 0.62, easing: 'ease-in-out' },
      { opacity: 1, transform: 'none' },
    ],
    { duration: 1250, delay: place * 380, fill: 'backwards' },
  );
}

export default function ScrollMotion() {
  const path = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return undefined;

    const waiting = new Map();
    const observer = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach(({ target }) => {
        observer.unobserve(target);
        delete target.dataset.waiting;
        surface(target, waiting.get(target));
        waiting.delete(target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });

    document.querySelectorAll(BLOCKS).forEach((el) => {
      const box = el.getBoundingClientRect();
      // Not what is already on the screen, not what is hidden, not a block inside another one
      if (box.top < window.innerHeight || !box.width || el.parentElement.closest('[data-waiting]')) return;
      waiting.set(el, { place: Math.min(1, Math.max(0, box.left / window.innerWidth)), wide: box.width > window.innerWidth * 0.6 });
      el.dataset.waiting = '';
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      waiting.forEach((_, el) => delete el.dataset.waiting);
    };
  }, [path]);

  return null;
}
