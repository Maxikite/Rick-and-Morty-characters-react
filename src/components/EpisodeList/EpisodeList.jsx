import { useEffect, useState } from 'react';
import './EpisodeList.css';
import { getEpisodes } from '../../services/rickAndMortyService';
import Loader from '../Loader/Loader';

function EpisodeList({ episodeUrls }) {
  const [loadState, setLoadState] = useState('loading');
  const [episodes, setEpisodes] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    getEpisodes(episodeUrls, controller.signal)
      .then((result) => {
        setEpisodes(result);
        setLoadState('success');
      })
      .catch((error) => {
        if (error.name === 'AbortError') return;
        setEpisodes([]);
        setLoadState('empty');
      });

    return () => controller.abort();
  }, [episodeUrls]);

  if (loadState === 'loading') return <Loader label="Chargement des épisodes…" />;

  if (loadState === 'empty' || episodes.length === 0) {
    return <p className="episodes-empty">Aucun épisode référencé.</p>;
  }

  return (
    <ul className="episodes">
      {episodes.map((episode) => (
        <li key={episode.id}>
          <span className="episode-code">{episode.episode}</span>
          <span>{episode.name}</span>
        </li>
      ))}
    </ul>
  );
}

export default EpisodeList;
