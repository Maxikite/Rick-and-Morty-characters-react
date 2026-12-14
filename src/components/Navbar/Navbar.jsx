import { Link, NavLink } from 'react-router';
import './Navbar.css';

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="navbar-logo" aria-hidden="true" />
          Rick et Morty
        </Link>

        <nav aria-label="Navigation principale">
          <ul className="navbar-links">
            <li>
              <NavLink to="/" end className="nav-link">
                Accueil
              </NavLink>
            </li>
            <li>
              <NavLink to="/characters" className="nav-link">
                Personnages
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
