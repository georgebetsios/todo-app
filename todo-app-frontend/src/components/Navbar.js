import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../styles/Navbar.css';

function Navbar({ token, onLogout }) {
  const navigate = useNavigate();
  const location = useLocation();
  const page = location.pathname.replace('/', '') || 'home';

  const go = (p) => {
    navigate(p === 'home' ? '/' : `/${p}`);
    setOpen(false);
  };

  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);


  useEffect(() => {
    const onDocClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);


  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const handleLogout = () => {
    setOpen(false);
    if (typeof onLogout === 'function') onLogout();
  };

  return (
    <nav className="navbar" style={{ borderRadius: (page === 'register' || page === 'login') ? '10px 10px 0 0' : '10px' }}>
      <div className="navbar-left">
        <div
          className="navbar-logo"
          role="button"
          tabIndex={0}
          onClick={() => go('home')}
          onKeyDown={(e) => { if (e.key === 'Enter') go('home'); }}
        >
          Todo App
        </div>
      </div>


      <ul className="navbar-links">
        {page !== 'home' && (
          <li><span className="nav-link" onClick={() => go('home')}>Home</span></li>
        )}
        {token && (
          <li>
            <button className="navbar-logout-btn" onClick={() => { setOpen(false); onLogout(); }}>Logout</button>
          </li>
        )}
      </ul>



      {!(page === 'home' && !token) && (
        <div className="navbar-hamburger" ref={menuRef}>
          <button
            className={`hamburger-btn ${open ? 'open' : ''}`}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <span className="hamburger-line" />
            <span className="hamburger-line" />
            <span className="hamburger-line" />
          </button>

          <div
            className={`hamburger-menu ${open ? 'show' : ''}`}
            role="menu"
            aria-hidden={!open}
          >
            {page !== 'home' && (
              <button className="hamburger-item" onClick={() => go('home')} role="menuitem">
                Home
              </button>
            )}
            {token && (
              <button className="hamburger-item" onClick={handleLogout} role="menuitem">
                Logout
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
