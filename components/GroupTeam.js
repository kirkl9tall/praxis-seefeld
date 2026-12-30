import Image from 'next/image';
import { GROUP_TEAM } from '@/data/groupTeam';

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
            <Image src={d.photo} alt="" width={220} height={220} loading="lazy" sizes="110px" />
            <p>
              <a href={d.url} target="_blank" rel="noopener noreferrer">{d.name}</a>
              <span>{d.role}</span>
              <span>Sprachen: {d.languages}</span>
              <span><strong>Sprechstunde in: {d.places}</strong></span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
