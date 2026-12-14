import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router';
import './CharacterDetailPage.css';
import { getCharacter } from '../services/rickAndMortyService';
import StatusBadge from '../components/StatusBadge/StatusBadge';
import EpisodeList from '../components/EpisodeList/EpisodeList';
import Loader from '../components/Loader/Loader';
import ErrorMessage from '../components/ErrorMessage/ErrorMessage';
import NotFound from '../components/NotFound/NotFound';

function CharacterDetailPage() {
  const { id } = useParams();
  const routerLocation = useLocation();

  const isValidId = /^[1-9]\d*$/.test(id);

  const [loadState, setLoadState] = useState('loading');
  const [character, setCharacter] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!isValidId) return;

    const controller = new AbortController();

    getCharacter(id, controller.signal)
      .then((result) => {
        if (result) {
          setCharacter(result);
          setLoadState('success');
        } else {
          setLoadState('notFound');
        }
      })
      .catch((error) => {
        if (error.name === 'AbortError') return;
        setLoadState('error');
      });

    return () => controller.abort();
  }, [id, isValidId]);

  useEffect(() => {
    if (loadState === 'success') document.title = `${character.name} – Rick et Morty`;
  }, [loadState, character]);

  const notFound = (
    <NotFound
      title="Personnage introuvable"
      message={`Aucun personnage ne correspond à l'identifiant « ${id} ».`}
    />
  );

  if (!isValidId || loadState === 'notFound') return notFound;
  if (loadState === 'loading') return <Loader label="Chargement du personnage…" />;
  if (loadState === 'error') {
    return <ErrorMessage message="Impossible de charger ce personnage." />;
  }

  const backTo = `/characters${routerLocation.state?.fromSearch ?? ''}`;

  return (
    <article className="detail">
      <Link to={backTo} className="back-link">
        Retour aux personnages
      </Link>

      <div className="detail-card">
        <img
          className="detail-image"
          src={character.image}
          alt={`Portrait de ${character.name}`}
          width="300"
          height="300"
        />

        <div className="detail-info">
          <h1>{character.name}</h1>
          <StatusBadge status={character.status} />

          <dl className="detail-facts">
            <div>
              <dt>Espèce</dt>
              <dd>
                {character.species}
                {character.type && ` (${character.type})`}
              </dd>
            </div>
            <div>
              <dt>Genre</dt>
              <dd>{character.gender}</dd>
            </div>
            <div>
              <dt>Origine</dt>
              <dd>{character.origin.name}</dd>
            </div>
            <div>
              <dt>Dernière position connue</dt>
              <dd>{character.location.name}</dd>
            </div>
          </dl>
        </div>
      </div>

      <section className="detail-episodes">
        <h2>Épisodes ({character.episode.length})</h2>
        <EpisodeList episodeUrls={character.episode} />
      </section>
    </article>
  );
}

export default CharacterDetailPage;
