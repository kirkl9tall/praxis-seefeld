'use client';
import { useEffect } from 'react';
import { SITE } from '@/data/siteData';
import { CloseIcon, CalendarIcon } from './Icons';
import { DETAILED_TREATMENTS } from './PrpLongevitySection';

export default function NaturmedizinModal({ onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const handleEsc = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  return (
    <div className="modalOverlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="Naturmedizin & PRP Behandlungen Übersicht Seefeld">
      <div className="modalContent" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 860, maxHeight: '88vh', display: 'flex', flexDirection: 'column', borderRadius: '16px', overflow: 'hidden' }}>
        
        {/* Modal Header */}
        <div style={{ background: 'linear-gradient(135deg, #0c2040 0%, #15366C 100%)', padding: '32px 30px 26px', position: 'relative', flexShrink: 0 }}>
          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(255,255,255,.05) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
          <p style={{ fontFamily: 'var(--f-head)', fontSize: 12, letterSpacing: 2.5, textTransform: 'uppercase', color: '#6dbfef', marginBottom: 8, fontWeight: 700, position: 'relative' }}>
            Regenerative Medizin &amp; Longevity Zürich Seefeld
          </p>
          <h2 style={{ fontFamily: 'var(--f-head)', fontSize: 26, fontWeight: 700, color: 'white', lineHeight: 1.25, position: 'relative', margin: 0 }}>
            Alle 14 Behandlungen im Überblick
          </h2>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,.85)', marginTop: 8, position: 'relative', lineHeight: 1.6, margin: '8px 0 0' }}>
            Evidenzbasierte Eigenbluttherapien (PRP), Infusionskuren &amp; zelluläre Vitalität an der Seefeldstrasse 187 in Zürich Seefeld (Kreis 8).
          </p>
        </div>

        <button className="modalClose" onClick={onClose} aria-label="Schliessen" style={{ color: 'white', top: 20, right: 20 }}>
          <CloseIcon size={24} />
        </button>

        {/* Modal Body: Treatment Cards List */}
        <div style={{ padding: '24px 28px 32px', overflowY: 'auto', flex: 1, background: '#FAFBFD' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {DETAILED_TREATMENTS.map((item) => {
              const IconComp = item.icon;
              const isPrp = item.id === 'prp';

              return (
                <div
                  key={item.id}
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '14px',
                    padding: '20px',
                    border: isPrp ? '2px solid #1a7caf' : '1px solid #E2EEF7',
                    boxShadow: isPrp ? '0 6px 20px rgba(26,124,175,0.12)' : '0 2px 8px rgba(21,54,108,0.03)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 12,
                    position: 'relative'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 14, flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                      <div
                        style={{
                          width: 44,
                          height: 44,
                          borderRadius: 12,
                          background: isPrp ? 'linear-gradient(135deg, #15366C, #1a7caf)' : '#EBF5FC',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0
                        }}
                      >
                        <IconComp size={22} color={isPrp ? '#ffffff' : '#1a7caf'} />
                      </div>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                          <h3 style={{ fontSize: 17, fontWeight: 700, color: '#15366C', margin: 0 }}>
                            {item.title}
                          </h3>
                          {item.badge && (
                            <span style={{ fontSize: 10, fontWeight: 800, padding: '2px 8px', borderRadius: 10, background: isPrp ? '#15366C' : '#E8F4FD', color: isPrp ? '#FFFFFF' : '#0c6a9c' }}>
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <p style={{ fontSize: 12.5, color: '#1a7caf', fontWeight: 600, margin: '2px 0 0' }}>
                          {item.subtitle}
                        </p>
                      </div>
                    </div>

                    <div style={{ textAlign: 'right' }}>
                      <span style={{ display: 'inline-block', padding: '4px 12px', borderRadius: '12px', fontSize: '13px', fontWeight: 700, color: 'var(--teal-dark, #15366C)', background: '#EBF5FC', border: '1px solid #D6EAF5', whiteSpace: 'nowrap' }}>
                        {item.price}
                      </span>
                    </div>
                  </div>

                  <p style={{ fontSize: 13.5, lineHeight: 1.6, color: 'var(--text-light, #2a4a72)', margin: 0 }}>
                    {item.shortDesc}
                  </p>

                  {item.benefits && item.benefits.length > 0 && (
                    <div style={{ background: '#F8FBFE', borderRadius: 8, padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 5 }}>
                      {item.benefits.map((b, bIdx) => (
                        <div key={bIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 12.5, color: '#1f3d61' }}>
                          <span style={{ color: '#229E54', fontWeight: 'bold' }}>✓</span>
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: 8, borderTop: '1px solid #F0F5FA' }}>
                    <a
                      href={SITE.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btnPrimary"
                      style={{ fontSize: 13, padding: '8px 18px', borderRadius: 6 }}
                    >
                      <CalendarIcon size={15} /> Termin buchen
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ textAlign: 'center', marginTop: 28, paddingTop: 20, borderTop: '1px solid #E8F0F8' }}>
            <a
              href={SITE.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btnPrimary"
              style={{ fontSize: 15, padding: '14px 34px' }}
            >
              <CalendarIcon size={18} /> Gesamten Termin online vereinbaren
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

