import { Link, useLocation } from 'react-router';
import './CharacterCard.css';
import StatusBadge from '../StatusBadge/StatusBadge';

function CharacterCard({ character }) {
  const location = useLocation();

  return (
    <article className="character-card">
      <img
        className="character-card-image"
        src={character.image}
        alt={`Portrait de ${character.name}`}
        width="300"
        height="300"
        loading="lazy"
      />
      <div className="character-card-body">
        <h2>
          <Link to={`/characters/${character.id}`} state={{ fromSearch: location.search }}>
            {character.name}
          </Link>
        </h2>
        <StatusBadge status={character.status} />
        <p>
          {character.species}, {character.gender}
        </p>
      </div>
    </article>
  );
}

export default CharacterCard;
