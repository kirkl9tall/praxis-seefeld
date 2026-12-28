'use client';
import { useEffect, useRef, useState } from 'react';
import { SITE } from '@/data/siteData';

/* Google Maps is requested only after a click on "Karte laden". Until then this
   shows the address (children) and a normal link in a box of the same height. */
export default function MapEmbed({ src, link, children }) {
  const [loaded, setLoaded] = useState(false);
  const frameRef = useRef(null);

  /* The button is gone after the click, so the keyboard continues at the map */
  useEffect(() => {
    if (loaded) frameRef.current.focus({ preventScroll: true });
  }, [loaded]);

  if (loaded) {
    return (
      <div className="mapWrap">
        <iframe ref={frameRef} title={`Karte – ${SITE.name}`} src={src} allowFullScreen />
      </div>
    );
  }

  return (
    <div className="mapWrap mapPlaceholder">
      <div>{children}</div>
      <button type="button" className="btn btnPrimary" aria-describedby="map-note" onClick={() => setLoaded(true)}>
        Karte laden
      </button>
      <p id="map-note" className="mapNote">
        Wenn Sie die Karte laden, werden Daten, zum Beispiel Ihre IP-Adresse, an Google übertragen.
      </p>
      <a href={link} target="_blank" rel="noopener noreferrer">In Google Maps öffnen</a>
    </div>
  );
}
