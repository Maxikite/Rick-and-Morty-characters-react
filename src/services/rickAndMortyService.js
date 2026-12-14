const BASE_URL = 'https://rickandmortyapi.com/api';

async function request(path, signal) {
  const response = await fetch(`${BASE_URL}${path}`, { signal });
  if (!response.ok) {
    const error = new Error(`L'API a répondu avec une erreur (${response.status}).`);
    error.status = response.status;
    throw error;
  }

  return response.json();
}

export async function getCharacters({ page = 1, name = '', status = '', gender = '' } = {}, signal) {
  const params = new URLSearchParams({ page: String(page) });
  if (name) params.set('name', name);
  if (status) params.set('status', status);
  if (gender) params.set('gender', gender);

  const data = await request(`/character?${params}`, signal).catch((error) => {
    if (error.status === 404) return { info: { count: 0, pages: 0 }, results: [] };
    throw error;
  });
  return data;
}

export async function getCharacter(id, signal) {
  const response = await fetch(`${BASE_URL}/character/${id}`, { signal });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Impossible de charger le personnage (${response.status}).`);
  return response.json();
}

export async function getEpisodes(episodeUrls, signal) {
  if (episodeUrls.length === 0) return [];

  const ids = episodeUrls.map((url) => url.split('/').pop());
  const data = await request(`/episode/${ids.join(',')}`, signal);
  return Array.isArray(data) ? data : [data];
}
