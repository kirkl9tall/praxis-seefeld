import Image from 'next/image';
import { GROUP_TEAM } from '@/data/groupTeam';

/* For colleagues without a photo */
function PersonIcon() {
  return (
    <span className="groupTeamIcon" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="56" height="56" fill="currentColor"><circle cx="12" cy="8" r="4.2" /><path d="M3.8 21c0-4.6 3.6-7.6 8.2-7.6s8.2 3 8.2 7.6z" /></svg>
    </span>
  );
}

/* The doctors of the other Praxen Jerumed, below the doctors of this practice */
export default function GroupTeam({ Heading = 'h2' }) {
  return (
    <div className="groupTeam">
      <div className="groupTeamHead">
        <Heading>Ärzteteam unserer weiteren Praxen</Heading>
        <p>Auch sie gehören zu den Praxen Jerumed. Ihre Sprechstunde findet an den genannten Standorten statt, nicht in Zürich-Seefeld.</p>
      </div>
      <ul className="groupTeamList" role="list">
        {GROUP_TEAM.map((d) => (
          <li key={d.url}>
            {d.photo
              ? <Image src={d.photo} alt="" width={220} height={220} loading="lazy" sizes="110px" />
              : <PersonIcon />}
            <p>
              <a href={d.url} target="_blank" rel="noopener noreferrer">{d.name}</a>
              {d.role && <span>{d.role}</span>}
              {d.languages && <span>Sprachen: {d.languages}</span>}
              <span><strong>Sprechstunde in: {d.places}</strong></span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
