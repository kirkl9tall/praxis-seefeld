'use client';
import { useState } from 'react';
import Heart from 'lucide-react/dist/esm/icons/heart.mjs';
import Activity from 'lucide-react/dist/esm/icons/activity.mjs';
import ScanLine from 'lucide-react/dist/esm/icons/scan-line.mjs';
import Ear from 'lucide-react/dist/esm/icons/ear.mjs';
import Award from 'lucide-react/dist/esm/icons/award.mjs';
import Droplets from 'lucide-react/dist/esm/icons/droplets.mjs';
import FlaskConical from 'lucide-react/dist/esm/icons/flask-conical.mjs';
import Stethoscope from 'lucide-react/dist/esm/icons/stethoscope.mjs';
import ClipboardCheck from 'lucide-react/dist/esm/icons/clipboard-check.mjs';

/* ── Layout constants (580×580 virtual canvas) ── */
const S = 580, CX = 290, CY = 290;
const IR = 220;   // central image radius
const NR = 40;    // node circle radius
const BR = 224;   // center → node center distance

const TEAL  = '#1a7caf';  // Bleu médical Seefeld
const TDARK = '#15366C';  // Bleu foncé
const TGREEN = '#22c55e'; // Vert santé

const rad = d => d * Math.PI / 180;
const pt = (r, d) => ({
  x: +(CX + r * Math.cos(rad(d))).toFixed(1),
  y: +(CY + r * Math.sin(rad(d))).toFixed(1),
});

/* ── 9 nodes at 40° intervals for Seefeld ── */
const NODES = [
  { idx: 0, slug: 'herzuntersuchung', angle: -90, Icon: Heart, label: 'Herzuntersuchung' },
  { idx: 1, slug: 'lungenuntersuchungen', angle: -50, Icon: Activity, label: 'Lungenuntersuchung' },
  { idx: 2, slug: 'roentgenuntersuchung', angle: -10, Icon: ScanLine, label: 'Röntgenabklärung' },
  { idx: 3, slug: 'ohrenspuelung', angle: 30, Icon: Ear, label: 'Ohrenspülung' },
  { idx: 4, slug: 'fahreignungsabklaerung', angle: 70, Icon: Award, label: 'Fahreignung' },
  { idx: 5, slug: 'eisenmangel', angle: 110, Icon: Droplets, label: 'Eisenmangel' },
  { idx: 6, slug: 'labor', angle: 150, Icon: FlaskConical, label: 'Laboranalysen' },
  { idx: 7, slug: 'therapien', angle: 190, Icon: Stethoscope, label: 'Therapien' },
  { idx: 8, slug: 'vorsorge-checkup', angle: 230, Icon: ClipboardCheck, label: 'Vorsorge & Check-up' },
];

/* ── Focus, Center and Mega-Zoom Service Card in Marquee ── */
export function focusServiceCard(slug) {
  if (typeof window === 'undefined') return;

  const section = document.getElementById('services');
  if (section) {
    const yOffset = -50;
    const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }

  // Clear existing active zoom or resume timers
  clearTimeout(window._cardZoomTimeout);
  clearTimeout(window._marqueeResumeTimeout);

  setTimeout(() => {
    const card = document.getElementById(`service-card-${slug}`) || document.querySelector(`[data-service-slug="${slug}"]`);
    const track = document.querySelector('.marqueeTrack') || document.querySelector('.servicesMarqueeTrack');
    const container = document.querySelector('.marqueeContainer') || document.querySelector('.servicesMarqueeContainer');

    document.querySelectorAll('.cardMegaZoom').forEach(el => el.classList.remove('cardMegaZoom'));
    document.querySelectorAll('.serviceCardHighlight').forEach(el => el.classList.remove('serviceCardHighlight'));

    if (card && track && container) {
      track.style.animation = 'none';

      const containerWidth = container.clientWidth;
      const cardCenter = card.offsetLeft + (card.offsetWidth / 2);
      const targetTranslateX = (containerWidth / 2) - cardCenter;

      track.style.transition = 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)';
      track.style.transform = `translateX(${targetTranslateX}px)`;

      // Trigger Mega Zoom and attractive hover effect (enlarges x2)
      card.classList.add('cardMegaZoom');

      // Keep effect for exactly 1 second (1000ms), then return to normal!
      window._cardZoomTimeout = setTimeout(() => {
        card.classList.remove('cardMegaZoom');

        // Resume smooth marquee scrolling
        window._marqueeResumeTimeout = setTimeout(() => {
          if (track) {
            track.style.transition = '';
            track.style.animation = '';
            track.style.transform = '';
          }
        }, 500);
      }, 1000);
    } else if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
      card.classList.add('cardMegaZoom');
      window._cardZoomTimeout = setTimeout(() => {
        card.classList.remove('cardMegaZoom');
      }, 1000);
    }
  }, 350);
}

/* labelStyle – Glassmorphic tooltip directly above the icon circle */
function labelStyle(isHovered) {
  return {
    position: 'absolute',
    bottom: 'calc(100% + 12px)',
    left: '50%',
    transform: `translateX(-50%) translateY(${isHovered ? '0' : '4px'}) translateZ(0)`,
    textAlign: 'center',
    whiteSpace: 'nowrap',
    pointerEvents: 'none',
    userSelect: 'none',
    fontSize: 13,
    fontWeight: 700,
    fontFamily: "var(--f-body, system-ui, sans-serif)",
    letterSpacing: '.8px',
    textTransform: 'uppercase',
    color: '#ffffff',
    background: '#0c2040',
    border: `1.5px solid ${TEAL}`,
    borderRadius: 4,
    padding: '6px 14px',
    opacity: isHovered ? 1 : 0,
    transition: 'all .3s cubic-bezier(.4, 0, .2, 1)',
    zIndex: 9999,
    boxShadow: '0 6px 20px rgba(0,0,0,0.4)',
    WebkitFontSmoothing: 'antialiased',
    MozOsxFontSmoothing: 'grayscale',
  };
}

export default function MedicalHero({ onNodeClick }) {
  const [hov, setHov] = useState(null);

  const handleNodeClick = (e, slug, idx) => {
    e.preventDefault();
    if (onNodeClick) {
      onNodeClick(slug, idx);
    } else {
      focusServiceCard(slug);
    }
  };

  return (
    <div className="clinicalFloatCanvas" style={{ position: 'relative', width: '100%', maxWidth: S, aspectRatio: '1 / 1' }}>
      <style>{`
        @keyframes mhPop  {
          0%   { opacity: 0; transform: scale(.25) translateZ(0); }
          65%  { transform: scale(1.12) translateZ(0); }
          100% { opacity: 1; transform: scale(1) translateZ(0); }
        }
        @keyframes clinicalOrbit {
          from { transform: rotate(0deg) translateZ(0); }
          to { transform: rotate(360deg) translateZ(0); }
        }
        @keyframes clinicalCounterOrbit {
          from { transform: rotate(0deg) translateZ(0); }
          to { transform: rotate(-360deg) translateZ(0); }
        }
        
        /* Orbiting wrapper and counter rotation styles */
        .orbitingWrapper {
          position: absolute;
          inset: 0;
          animation: clinicalOrbit 38s linear infinite;
          transform-origin: 50% 50%;
        }
        .counterOrbitingWrapper {
          position: relative;
          width: 100%;
          height: 100%;
          animation: clinicalCounterOrbit 38s linear infinite;
          transform-origin: 50% 50%;
        }
        
        /* Pause orbit rotation on hover */
        .clinicalFloatCanvas:hover .orbitingWrapper,
        .clinicalFloatCanvas:hover .counterOrbitingWrapper {
          animation-play-state: paused !important;
        }
      `}</style>

      {/* ── SVG: Ambient aura & fixed central photo ── */}
      <svg viewBox={`0 0 ${S} ${S}`}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}>
        <defs>
          <clipPath id="mhC2"><circle cx={CX} cy={CY} r={IR} /></clipPath>
          <filter id="mhPG2" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="10" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <radialGradient id="mhA2" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={TEAL} stopOpacity=".18" />
            <stop offset="70%" stopColor={TDARK} stopOpacity=".06" />
            <stop offset="100%" stopColor={TEAL} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient aura */}
        <circle cx={CX} cy={CY} r={IR + 78} fill="url(#mhA2)" />

        {/* Central photo */}
        <image
          href="/images/banner.webp"
          x={CX - IR}
          y={CY - IR}
          width={IR * 2}
          height={IR * 2}
          clipPath="url(#mhC2)"
          preserveAspectRatio="xMidYMid slice"
        />

        {/* ── Concentric dashed rings around the photo ── */}
        <circle cx={CX} cy={CY} r={IR + 22}
          fill="none"
          stroke="rgba(255,255,255,.55)"
          strokeWidth="1.5"
          strokeDasharray="4 8"
          strokeLinecap="round" />

        <circle cx={CX} cy={CY} r={IR + 46}
          fill="none"
          stroke="rgba(255,255,255,.38)"
          strokeWidth="1.5"
          strokeDasharray="3 10"
          strokeLinecap="round" />

        <circle cx={CX} cy={CY} r={IR + 70}
          fill="none"
          stroke="rgba(255,255,255,.22)"
          strokeWidth="1.2"
          strokeDasharray="3 14"
          strokeLinecap="round" />

        <circle cx={CX} cy={CY} r={IR + 96}
          fill="none"
          stroke="rgba(255,255,255,.10)"
          strokeWidth="1"
          strokeDasharray="2 16"
          strokeLinecap="round" />

        {/* Teal glow border on photo */}
        <circle cx={CX} cy={CY} r={IR}
          fill="none" stroke={TEAL} strokeWidth="3" strokeOpacity=".65"
          filter="url(#mhPG2)" />
        <circle cx={CX} cy={CY} r={IR}
          fill="none" stroke="rgba(255,255,255,.09)" strokeWidth="1.5" />
      </svg>

      {/* ── Orbiting wrapper for circular flow ── */}
      <div className="orbitingWrapper" style={{ zIndex: 10 }}>
        {/* ── Icon nodes – centered exactly on node point, floating individually ── */}
        {NODES.map((n, i) => {
          const pos = pt(BR, n.angle);
          const isH = hov === i;
          const delay = `${.26 + i * .07}s`;

          return (
            <a key={i}
              href={`#service-card-${n.slug}`}
              className="iconNodeContainer"
              onMouseEnter={() => setHov(i)}
              onMouseLeave={() => setHov(null)}
              onClick={(e) => handleNodeClick(e, n.slug, n.idx)}
              aria-label={`Zum Service ${n.label}`}
              style={{
                /* exactly centered on the computed node point */
                position: 'absolute',
                left: `${(pos.x / S) * 100}%`,
                top: `${(pos.y / S) * 100}%`,
                transform: `translate(-50%, -50%) scale(${isH ? 1.15 : 1})`,
                transition: 'transform .3s cubic-bezier(.34,1.56,.64,1)',
                zIndex: isH ? 999 : 10,
                cursor: 'pointer',
                display: 'block',
                textDecoration: 'none',
              }}
            >
              {/* Pop-in wrapper */}
              <div style={{
                position: 'relative',
                width: NR * 2,
                height: NR * 2,
                animation: `mhPop .5s ease ${delay} both`,
              }}>
                {/* Counter orbiting wrapper child (Keeps icons perfectly upright!) */}
                <div className="counterOrbitingWrapper">
                  {/* Icon circle */}
                  <div style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    background: isH
                      ? `linear-gradient(135deg, ${TEAL}, #2882BE)`
                      : 'rgba(12, 32, 64, 0.92)',
                    border: `1.5px solid ${isH ? TEAL : 'rgba(26,124,175,.55)'}`,
                    boxShadow: isH
                      ? `0 0 22px rgba(26,124,175,.65), 0 0 55px rgba(26,124,175,.22)`
                      : '0 2px 10px rgba(0,0,0,.35)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all .3s ease',
                    backdropFilter: 'blur(8px)',
                  }}>
                    <n.Icon size={18} color={isH ? '#fff' : '#cce8f7'} strokeWidth={1.8}
                      style={{ transition: 'color .3s' }} />
                  </div>

                  {/* Tooltip label */}
                  <span style={labelStyle(isH)}>
                    {n.label}
                  </span>
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}

