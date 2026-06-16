import { useState, useEffect } from 'react';
import { Wrench, Phone, Menu, X } from 'lucide-react';
import './Header.css';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container header-container">
        <a href="/" className="logo" aria-label="Revive Mechanical BC — Home">
          <Wrench className="logo-icon" size={24} aria-hidden="true" />
          <span>Revive Mechanical BC</span>
        </a>

        <nav className={`nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
          <a href="#services" className="nav-link" onClick={closeMenu}>Services</a>
          <a href="#about" className="nav-link" onClick={closeMenu}>About Us</a>
          <a href="#reviews" className="nav-link" onClick={closeMenu}>Reviews</a>
          
          <div className="nav-actions-mobile">
             <a href="tel:778-891-4356" className="nav-link text-link" onClick={closeMenu}>
              (778) 891-4356
            </a>
            <a href="#book" className="btn btn-primary" onClick={closeMenu}>Book Online</a>
          </div>
        </nav>

        <div className="header-actions">
          <a href="tel:778-891-4356" className="text-link" aria-label="Call Revive Mechanical BC">
            <Phone size={16} aria-hidden="true" style={{marginRight: '4px', verticalAlign: 'middle'}}/>
            (778) 891-4356
          </a>
          <a href="#book" className="btn btn-primary">Book Online</a>
        </div>

        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {menuOpen && <div className="nav-overlay" onClick={closeMenu} aria-hidden="true" />}
    </header>
  );
}
