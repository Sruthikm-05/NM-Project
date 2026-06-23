import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Briefcase, Bookmark, Menu, X } from 'lucide-react';
import '../styles/Navbar.css';

const Navbar = ({ savedCount }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <Briefcase className="logo-icon" size={28} />
          <span>Smart Job Portal</span>
        </Link>

        <div className="menu-icon" onClick={toggleMenu}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </div>

        <ul className={isOpen ? 'nav-menu active' : 'nav-menu'}>
          <li className="nav-item">
            <NavLink to="/" className="nav-links" onClick={closeMenu}>
              Home
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/jobs" className="nav-links" onClick={closeMenu}>
              Jobs
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/saved" className="nav-links saved-link" onClick={closeMenu}>
              <Bookmark size={20} className="nav-icon" />
              Saved Jobs
              {savedCount > 0 && <span className="badge">{savedCount}</span>}
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
