
import { useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const whatsappNumber = '919849923508';
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="nav-container container">

        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-name">Alankaara<span>.ai</span></span>
          <span className="brand-tagline">THE ART OF VIRTUAL TRY-ON</span>
        </a>

        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={`nav-links ${menuOpen ? 'active' : ''}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#demo" onClick={closeMenu}>Experience</a>
          <a href="#features" onClick={closeMenu}>Features</a>
          <a href="#products" onClick={closeMenu}>Our Products</a>
          <a href="#about" onClick={closeMenu}>About Us</a>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="nav-cta"
          >
            <MessageCircle size={16} />
            Get a Quote
          </a>
        </nav>

      </div>
    </header>
  );
}
