import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import './CharactersPage.css';
import { getCharacters } from '../services/rickAndMortyService';
import CharacterFilters from '../components/CharacterFilters/CharacterFilters';
import CharacterGrid from '../components/CharacterGrid/CharacterGrid';
import CharacterCard from '../components/CharacterCard/CharacterCard';
import Pagination from '../components/Pagination/Pagination';
import Loader from '../components/Loader/Loader';
import ErrorMessage from '../components/ErrorMessage/ErrorMessage';

function parsePage(value) {
  const page = Number(value);
  return Number.isInteger(page) && page >= 1 ? page : 1;
}

function CharactersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = parsePage(searchParams.get('page'));
  const name = searchParams.get('name') ?? '';
  const status = searchParams.get('status') ?? '';
  const gender = searchParams.get('gender') ?? '';

  const [loadState, setLoadState] = useState('loading');
  const [data, setData] = useState(null);

  useEffect(() => {
    document.title = 'Personnages – Rick et Morty';
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    getCharacters({ page, name, status, gender }, controller.signal)
      .then((result) => {
        setData(result);
        setLoadState(result.results.length > 0 ? 'success' : 'empty');
      })
      .catch((error) => {
        if (error.name === 'AbortError') return;
        setLoadState('error');
      });

    return () => controller.abort();
  }, [page, name, status, gender]);

  function updateSearch(next) {
    const params = {};
    if (next.name) params.name = next.name;
    if (next.status) params.status = next.status;
    if (next.gender) params.gender = next.gender;
    if (next.page > 1) params.page = String(next.page);
    setSearchParams(params);
  }

  function handleSearch(filters) {
    updateSearch({ ...filters, page: 1 });
  }

  function handlePageChange(newPage) {
    updateSearch({ name, status, gender, page: newPage });
    window.scrollTo({ top: 0 });
  }

  const count = data?.info.count ?? 0;

  return (
    <>
      <h1>Personnages</h1>

      <CharacterFilters
        key={`${name}|${status}|${gender}`}
        initialValues={{ name, status, gender }}
        onSearch={handleSearch}
      />

      {loadState === 'loading' && <Loader label="Chargement des personnages…" />}

      {loadState === 'error' && (
        <ErrorMessage message="Impossible de charger les personnages." />
      )}

      {loadState === 'empty' && (
        <div className="characters-empty">
          <p>Aucun personnage ne correspond à votre recherche.</p>
          <p>Modifiez le nom ou retirez un filtre.</p>
          <button type="button" className="btn" onClick={() => setSearchParams({})}>
            Réinitialiser la recherche
          </button>
        </div>
      )}

      {loadState === 'success' && (
        <>
          <p className="characters-count" aria-live="polite">
            {count.toLocaleString('fr-FR')} {count > 1 ? 'personnages trouvés' : 'personnage trouvé'}
          </p>
          <CharacterGrid>
            {data.results.map((character) => (
              <li key={character.id}>
                <CharacterCard character={character} />
              </li>
            ))}
          </CharacterGrid>
          <Pagination page={page} pages={data.info.pages} onPageChange={handlePageChange} />
        </>
      )}
    </>
  );
}

export default CharactersPage;
