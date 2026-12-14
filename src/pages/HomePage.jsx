import { Link } from 'react-router';
import './HomePage.css';

function HomePage() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>Tous les personnages de Rick et Morty</h1>
        <p>
          Parcourez le catalogue complet, cherchez un personnage par son nom, filtrez par statut ou par
          genre, puis ouvrez sa fiche pour retrouver ses épisodes.
        </p>
        <div className="hero-actions">
          <Link to="/characters" className="btn btn-accent">
            Parcourir le catalogue
          </Link>
        </div>
      </div>

      <div className="portal" aria-hidden="true">
        <div className="portal-ring" />
        <div className="portal-ring portal-ring-back" />
        <div className="portal-core">
          <img src="https://rickandmortyapi.com/api/character/avatar/1.jpeg" alt="" width="300" height="300" />
          <img src="https://rickandmortyapi.com/api/character/avatar/2.jpeg" alt="" width="300" height="300" />
        </div>
      </div>
    </section>
  );
}

export default HomePage;
