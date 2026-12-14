import { useState } from 'react';
import './CharacterFilters.css';

const STATUS_OPTIONS = [
  { value: 'alive', label: 'Alive' },
  { value: 'dead', label: 'Dead' },
  { value: 'unknown', label: 'unknown' },
];

const GENDER_OPTIONS = [
  { value: 'female', label: 'Female' },
  { value: 'male', label: 'Male' },
  { value: 'genderless', label: 'Genderless' },
  { value: 'unknown', label: 'unknown' },
];

const EMPTY_FILTERS = { name: '', status: '', gender: '' };

function CharacterFilters({ initialValues = EMPTY_FILTERS, onSearch }) {
  const [form, setForm] = useState(initialValues);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSearch({ ...form, name: form.name.trim() });
  }

  function handleReset() {
    setForm(EMPTY_FILTERS);
    onSearch(EMPTY_FILTERS);
  }

  return (
    <form className="filters" role="search" aria-label="Rechercher un personnage" onSubmit={handleSubmit}>
      <div className="filters-field filters-field-name">
        <label htmlFor="filter-name">Nom</label>
        <input
          id="filter-name"
          name="name"
          type="search"
          placeholder="Ex. : Rick"
          value={form.name}
          onChange={handleChange}
        />
      </div>

      <div className="filters-field">
        <label htmlFor="filter-status">Statut</label>
        <select id="filter-status" name="status" value={form.status} onChange={handleChange}>
          <option value="">Tous</option>
          {STATUS_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="filters-field">
        <label htmlFor="filter-gender">Genre</label>
        <select id="filter-gender" name="gender" value={form.gender} onChange={handleChange}>
          <option value="">Tous</option>
          {GENDER_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="filters-actions">
        <button type="submit" className="btn">
          Rechercher
        </button>
        <button type="button" className="btn btn-secondary" onClick={handleReset}>
          Réinitialiser
        </button>
      </div>
    </form>
  );
}

export default CharacterFilters;
