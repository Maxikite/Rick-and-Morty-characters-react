import { useEffect } from 'react';
import { Link } from 'react-router';
import './NotFound.css';

function NotFound({
  title = 'Page introuvable',
  message = "La page que vous cherchez n'existe pas ou a été déplacée.",
}) {
  useEffect(() => {
    document.title = `${title} – Rick et Morty`;
  }, [title]);

  return (
    <section className="not-found">
      <p className="not-found-code" aria-hidden="true">
        404
      </p>
      <h1>{title}</h1>
      <p>{message}</p>
      <div className="not-found-actions">
        <Link to="/characters" className="btn">
          Voir les personnages
        </Link>
        <Link to="/" className="btn btn-secondary">
          Retour à l'accueil
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
