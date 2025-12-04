import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path ? 'nav-link active' : 'nav-link';

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="navbar-brand">
          🤝 VolunteerConnect
        </Link>
        
        <div className="nav-links">
          <Link to="/" className={isActive('/')}>
            Home
          </Link>
          <Link to="/events" className={isActive('/events')}>
            Events
          </Link>
          
          {isAuthenticated ? (
            <>
              <Link to="/my-signups" className={isActive('/my-signups')}>
                My Signups
              </Link>
              <span className="nav-link" style={{ opacity: 0.8 }}>
                Hi, {user?.name?.split(' ')[0]}
              </span>
              <button 
                onClick={handleLogout} 
                className="btn btn-secondary btn-sm"
                style={{ marginLeft: '0.5rem' }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className={isActive('/login')}>
                Login
              </Link>
              <Link to="/register" className="btn btn-secondary btn-sm">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
