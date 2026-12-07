
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const sair = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="brand">
          <span className="brand-icon">E</span>
          <span>Event<span className="brand-highlight">Hub</span></span>
        </Link>

        <nav className="navbar-links">
          <Link
            to="/"
            className={isActive('/') ? 'nav-link active' : 'nav-link'}
          >
            Explorar eventos
          </Link>

          {user ? (
            <>
              <Link
                to="/events/new"
                className={isActive('/events/new') ? 'nav-link active' : 'nav-link'}
              >
                Criar evento
              </Link>

              <Link
                to="/me"
                className={isActive('/me') ? 'nav-link active' : 'nav-link'}
              >
                Meus eventos
              </Link>

              <div className="navbar-user">
                <div className="user-avatar">
                  {user.nome?.charAt(0).toUpperCase()}
                </div>

                <span>Olá, {user.nome.split(' ')[0]}</span>
              </div>

              <button className="nav-logout" onClick={sair}>
                Sair
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">
                Entrar
              </Link>

              <Link to="/register" className="nav-register">
                Criar conta
                <span>↗</span>
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
