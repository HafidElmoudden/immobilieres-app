import { Link, useLocation } from 'react-router-dom';
import { Home } from 'lucide-react';
import './Header.css';

export function Header() {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="header-logo">
          <Home className="logo-icon" size={28} />
          <span className="logo-text">Immobilières</span>
        </Link>

        <nav className="header-nav">
          <Link
            to="/"
            className={`nav-link ${isActive('/') ? 'nav-link--active' : ''}`}
          >
            Annonces
          </Link>
          <Link
            to="/create"
            className={`nav-link ${isActive('/create') ? 'nav-link--active' : ''}`}
          >
            Créer une annonce
          </Link>
        </nav>
      </div>
    </header>
  );
}
