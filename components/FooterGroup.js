'use client';
import { useState } from 'react';
import ChevronDown from 'lucide-react/dist/esm/icons/chevron-down.mjs';

/* A plain column on wide screens. On phones the title is a button that opens the list.
   The links are always in the HTML. */
export default function FooterGroup({ id, title, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="footerGroup">
      <h2 className="footerTitle">
        <span className="footerGroupTitle">{title}</span>
        <button type="button" className="footerGroupBtn" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          {title}
          <ChevronDown size={20} aria-hidden="true" />
        </button>
      </h2>
      <div id={id} className={open ? 'footerGroupList isOpen' : 'footerGroupList'}>{children}</div>
    </div>
  );
}
