import { useState, useEffect } from 'react';
import '../styles/Navbar.css';
import logo from '../assets/logo.jpeg';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Home', 'About Us', 'Products', 'Industries', 'Contact'];

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar__inner">
        <a href="#" className="navbar__logo">
          <img src={logo} alt="ANM Ispat" className="navbar__logo-img" />
        </a>

        <nav>
          <ul className="navbar__nav">
            {navLinks.map(link => (
              <li key={link}>
                <a href={`#${link.toLowerCase().replace(' ', '-')}`}>{link}</a>
              </li>
            ))}
          </ul>
        </nav>

        <a href="#contact" className="navbar__cta">Partner With Us</a>

        <button
          className="navbar__hamburger"
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {menuOpen && (
        <div className="navbar__mobile-menu">
          {navLinks.map(link => (
            <a key={link} href={`#${link.toLowerCase().replace(' ', '-')}`} onClick={() => setMenuOpen(false)}>
              {link}
            </a>
          ))}
          <a href="#contact" className="btn-primary" style={{ marginTop: 8 }}>Partner With Us</a>
        </div>
      )}
    </header>
  );
}
