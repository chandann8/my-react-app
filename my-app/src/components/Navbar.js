import React from 'react';
import PropTypes from 'prop-types';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar({ title, darkMode, onToggleTheme }) {
  return (
    <nav
      className={`navbar navbar-expand ${
        darkMode
          ? 'navbar-dark bg-black border-bottom border-secondary'
          : 'navbar-dark bg-dark'
      }`}
    >
      <div className="container d-flex justify-content-between align-items-center">
        {/* Left: Brand Title + Nav Links */}
        <div className="d-flex align-items-center gap-4">
          <Link className="navbar-brand mb-0" to="/">
            {title}
          </Link>

          <ul className="navbar-nav flex-row gap-3">
            <li className="nav-item">
              <NavLink className="nav-link" to="/" end>
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/about">
                About Us
              </NavLink>
            </li>
          </ul>
        </div>

        {/* Right: Dark Mode Switch */}
        <div className="form-field mb-0">
          <div className="switch">
            <input
              type="checkbox"
              id="switchMdLabel"
              role="switch"
              aria-label="Toggle dark mode"
              checked={darkMode}
              onChange={onToggleTheme}
            />
          </div>
        </div>
      </div>
    </nav>
  );
}

Navbar.propTypes = {
  title: PropTypes.string.isRequired,
  darkMode: PropTypes.bool.isRequired,
  onToggleTheme: PropTypes.func.isRequired,
};