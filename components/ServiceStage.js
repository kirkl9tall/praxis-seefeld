'use client';
import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ArrowLeft from 'lucide-react/dist/esm/icons/arrow-left.mjs';
import ArrowRight from 'lucide-react/dist/esm/icons/arrow-right.mjs';
import { ICONS } from '@/components/serviceIcons';

/* Homepage: one tab per group. In a group one photo is open, the others wait as narrow strips.
   The arrows walk through all services, also from one group into the next.
   All texts are in the server HTML; without JavaScript every group and photo is shown. */
export default function ServiceStage({ groups }) {
  const [group, setGroup] = useState(0);
  const [open, setOpen] = useState(() => groups.map(() => 0));
  const tabsRef = useRef(null);
  const touch = useRef(null);

  const all = groups.flatMap((g, gi) => g.services.map((s, si) => ({ gi, si, title: s.title })));
  const now = all.findIndex((x) => x.gi === group && x.si === open[group]);
  const prev = all[(now - 1 + all.length) % all.length];
  const next = all[(now + 1) % all.length];

  const show = ({ gi, si }) => {
    setGroup(gi);
    setOpen((o) => o.map((v, i) => (i === gi ? si : v)));
  };

  const onTabKey = (e) => {
    const n = groups.length;
    const to = { ArrowRight: group + 1, ArrowLeft: group - 1, Home: 0, End: n - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const i = (to + n) % n;
    setGroup(i);
    tabsRef.current.children[i].focus();
  };

  /* Swipe sideways on phones; up and down still scrolls the page */
  const onTouchStart = (e) => { touch.current = [e.touches[0].clientX, e.touches[0].clientY]; };
  const onTouchEnd = (e) => {
    if (!touch.current) return;
    const dx = e.changedTouches[0].clientX - touch.current[0];
    const dy = e.changedTouches[0].clientY - touch.current[1];
    touch.current = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) show(dx < 0 ? next : prev);
  };

  return (
    <div className="stage">
      <div className="stageTabs" role="tablist" aria-label="Leistungsgruppen" ref={tabsRef} onKeyDown={onTabKey}>
        {groups.map((g, gi) => (
          <button
            key={g.title}
            type="button"
            role="tab"
            id={`leistungsgruppe-${gi + 1}`}
            aria-controls={`leistungsgruppe-${gi + 1}-inhalt`}
            aria-selected={gi === group}
            tabIndex={gi === group ? 0 : -1}
            onClick={() => setGroup(gi)}
          >
            {g.title}
          </button>
        ))}
      </div>

      {groups.map((g, gi) => (
        <div
          key={g.title}
          role="tabpanel"
          id={`leistungsgruppe-${gi + 1}-inhalt`}
          aria-labelledby={`leistungsgruppe-${gi + 1}`}
          className={`stageGroup${gi === group ? ' isShown' : ''}`}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <ul className={`panels panels${g.services.length}`} role="list">
            {g.services.map((s, si) => {
              const Icon = ICONS[s.icon];
              const isOpen = open[gi] === si;
              return (
                <li key={s.slug} id={`service-card-${s.slug}`} className={`panel${isOpen ? ' isOpen' : ''}`}>
                  <Image src={s.img} alt={s.imgAlt} width={1000} height={667} sizes="(max-width: 800px) 100vw, 56vw" loading="lazy" className="panelImg" />
                  <span className="panelIcon" aria-hidden="true"><Icon size={20} strokeWidth={1.8} /></span>
                  <div className="panelBody">
                    <h3>
                      <button type="button" aria-expanded={isOpen} aria-controls={`panel-${s.slug}`} onClick={() => show({ gi, si })}>
                        {s.title}
                      </button>
                    </h3>
                    <div id={`panel-${s.slug}`} className="panelMore">
                      <p>{s.text}</p>
                      <Link href={s.href || `/leistungen#${s.slug}`} aria-label={`Mehr erfahren: ${s.title}`}>
                        Mehr erfahren <ArrowRight size={18} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      ))}

      <div className="stageNav">
        <button type="button" onClick={() => show(prev)} aria-label={`Vorherige Leistung: ${prev.title}`}>
          <ArrowLeft size={20} aria-hidden="true" /><span>{prev.title}</span>
        </button>
        <p aria-live="polite"><span className="srOnly">{all[now].title}, Leistung </span>{now + 1} von {all.length}</p>
        <button type="button" onClick={() => show(next)} aria-label={`Nächste Leistung: ${next.title}`}>
          <span>{next.title}</span><ArrowRight size={20} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
