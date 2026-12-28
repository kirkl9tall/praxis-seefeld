'use client';
import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { SITE } from '@/data/siteData';

const AUTO_MS = 4500;

export default function PhotoSlider({ photos }) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const step = useCallback((n) => setCurrent((c) => (c + n + photos.length) % photos.length), [photos.length]);

  /* Stops under the mouse, with keyboard focus and when the device asks for less motion */
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = setInterval(() => step(1), AUTO_MS);
    return () => clearInterval(timer);
  }, [paused, current, step]);

  return (
    <div
      className="sliderWrap"
      role="group"
      aria-roledescription="Karussell"
      aria-label="Fotos der Praxis"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="sliderTrack" style={{ transform: `translateX(-${current * 100}%)` }}>
        {photos.map((p, i) => (
          <Image key={p.src} src={p.src} alt={p.alt} aria-hidden={i !== current} className="sliderImg" width={1200} height={900} sizes="(max-width: 900px) 100vw, 700px" loading="lazy" />
        ))}
      </div>
      <div className="sliderOverlay">
        <p className="sliderAddress">{SITE.addressStreet}</p>
        <p className="sliderCity">{SITE.addressCity}</p>
      </div>
      <button type="button" className="sliderArrow sliderArrowL" onClick={() => step(-1)} aria-label="Vorheriges Foto">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><polyline points="15 18 9 12 15 6" /></svg>
      </button>
      <button type="button" className="sliderArrow sliderArrowR" onClick={() => step(1)} aria-label="Nächstes Foto">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><polyline points="9 6 15 12 9 18" /></svg>
      </button>
      <div className="sliderDots">
        {photos.map((p, i) => (
          <button key={p.src} type="button" className={`sliderDot ${i === current ? 'sliderDotActive' : ''}`} onClick={() => setCurrent(i)} aria-label={`Foto ${i + 1} von ${photos.length}`} aria-current={i === current ? 'true' : undefined} />
        ))}
      </div>
    </div>
  );
}
