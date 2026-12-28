import Image from 'next/image';
import Link from 'next/link';
import Stethoscope from 'lucide-react/dist/esm/icons/stethoscope.mjs';
import Thermometer from 'lucide-react/dist/esm/icons/thermometer.mjs';
import CalendarClock from 'lucide-react/dist/esm/icons/calendar-clock.mjs';
import Bandage from 'lucide-react/dist/esm/icons/bandage.mjs';
import Ear from 'lucide-react/dist/esm/icons/ear.mjs';
import Droplets from 'lucide-react/dist/esm/icons/droplets.mjs';
import Microscope from 'lucide-react/dist/esm/icons/microscope.mjs';
import HeartPulse from 'lucide-react/dist/esm/icons/heart-pulse.mjs';
import Wind from 'lucide-react/dist/esm/icons/wind.mjs';
import ScanLine from 'lucide-react/dist/esm/icons/scan-line.mjs';
import ClipboardCheck from 'lucide-react/dist/esm/icons/clipboard-check.mjs';
import Syringe from 'lucide-react/dist/esm/icons/syringe.mjs';
import Car from 'lucide-react/dist/esm/icons/car.mjs';
import FileText from 'lucide-react/dist/esm/icons/file-text.mjs';
import Pill from 'lucide-react/dist/esm/icons/pill.mjs';
import Route from 'lucide-react/dist/esm/icons/route.mjs';
import ArrowRight from 'lucide-react/dist/esm/icons/arrow-right.mjs';
import { SERVICE_GROUPS } from '@/data/services';

const ICONS = {
  stethoscope: Stethoscope, thermometer: Thermometer, calendar: CalendarClock, bandage: Bandage,
  ear: Ear, droplets: Droplets, microscope: Microscope, heartPulse: HeartPulse, wind: Wind,
  scan: ScanLine, clipboard: ClipboardCheck, syringe: Syringe, car: Car, file: FileText,
  pill: Pill, route: Route,
};

/* With its own page the title link covers the whole card, otherwise the card is plain text */
function ServiceCard({ service, Heading }) {
  const Icon = ICONS[service.icon];
  return (
    <li id={`service-card-${service.slug}`} className={service.href ? 'serviceCard serviceCardLinked' : 'serviceCard'}>
      <Image className="serviceCardImg" src={service.img} alt={service.imgAlt} width={400} height={240} sizes="(max-width: 700px) 300px, 400px" loading="lazy" />
      <div className="serviceCardBody">
        <div className="serviceCardTitleRow">
          <span className="serviceCardIcon" aria-hidden="true"><Icon size={19} /></span>
          <Heading className="serviceCardTitle">
            {service.href ? <Link href={service.href} className="serviceCardLink">{service.title}</Link> : service.title}
          </Heading>
        </div>
        <p className="serviceCardText">{service.text}</p>
        {service.href && (
          <div className="serviceCardMore" aria-hidden="true">
            Mehr erfahren <span className="serviceCardArrow"><ArrowRight size={15} strokeWidth={2.5} /></span>
          </div>
        )}
      </div>
    </li>
  );
}

/* The four groups. renderDetails(service) can add the full text of a service below its group. */
export default function ServiceGroups({ level = 3, renderDetails }) {
  const GroupHeading = `h${level}`;
  return SERVICE_GROUPS.map((group) => (
    <div key={group.title} className="serviceGroup">
      <GroupHeading className="serviceGroupTitle">{group.title}</GroupHeading>
      <ul className={`serviceCards serviceCards${group.services.length}`} role="list">
        {group.services.map((s) => <ServiceCard key={s.slug} service={s} Heading={`h${level + 1}`} />)}
      </ul>
      {renderDetails && group.services.map(renderDetails)}
    </div>
  ));
}
