'use client';
import { useRef } from 'react';
import { CloseIcon } from '@/components/Icons';

/* Button and window "Mehr über uns". The content comes from the server (children).
   <dialog> keeps the focus inside and closes with Escape. */
export default function AboutDialog({ children }) {
  const ref = useRef(null);
  return (
    <>
      <button type="button" className="btn btnOutline" onClick={() => ref.current.showModal()}>Mehr über uns</button>
      <dialog ref={ref} className="aboutDialog" aria-labelledby="about-dialog-title" onClick={(e) => { if (e.target === ref.current) ref.current.close(); }}>
        <div className="aboutDialogInner">
          <button type="button" className="aboutDialogClose" onClick={() => ref.current.close()} aria-label="Schliessen"><CloseIcon size={24} /></button>
          {children}
        </div>
      </dialog>
    </>
  );
}
