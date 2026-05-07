import { useState } from 'react';

export default function Navigation({ isScrolled }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', to: 'hero' },
    { name: 'About', to: 'about' },
    { name: 'Skills', to: 'skills' },
    { name: 'Projects', to: 'projects' },
    { name: 'Contact', to: 'contact' },
  ];

  return (
    <header className={`nav ${isScrolled ? 'nav-scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#hero" className="logo" aria-label="Go to top">
          Kella.dev
        </a>

        <nav className="desktop-menu" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.to}
              href={`#${link.to}`}
              className="nav-link"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <button
          className="menu-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="mobile-menu">
          <nav className="container mobile-menu-inner" aria-label="Mobile">
            {navLinks.map((link) => (
              <a
                key={link.to}
                href={`#${link.to}`}
                className="mobile-nav-link"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
