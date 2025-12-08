import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ROUTES } from '../utils/constants';

function getFirstName(name) {
  if (!name) return '';
  return name.split(' ')[0];
}

function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate(ROUTES.HOME);
  }

  function getLinkClass(path) {
    return location.pathname === path ? 'nav-link active' : 'nav-link';
  }

  return (
    <nav className="navbar">
      <div className="container">
        <Link to={ROUTES.HOME} className="navbar-brand">
          VolunteerConnect
        </Link>

        <div className="nav-links">
          <Link to={ROUTES.HOME} className={getLinkClass(ROUTES.HOME)}>Home</Link>
          <Link to={ROUTES.EVENTS} className={getLinkClass(ROUTES.EVENTS)}>Events</Link>

          {isAuthenticated ? (
            <>
              <Link to={ROUTES.MY_SIGNUPS} className={getLinkClass(ROUTES.MY_SIGNUPS)}>
                My Signups
              </Link>
              <span className="nav-link nav-greeting">Hi, {getFirstName(user?.name)}</span>
              <button onClick={handleLogout} className="btn btn-secondary btn-sm nav-logout">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to={ROUTES.LOGIN} className={getLinkClass(ROUTES.LOGIN)}>Login</Link>
              <Link to={ROUTES.REGISTER} className="btn btn-secondary btn-sm">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
