import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    if (window.location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="header-container">
        <Link to="/" className="logo-link">
          <div className="logo">
            <div className="logo-icon">
              <svg viewBox="0 0 100 100" className="logo-svg">
                <circle cx="30" cy="30" r="20" fill="#6B7FBD" opacity="0.3"/>
                <circle cx="50" cy="50" r="25" fill="#6B7FBD" opacity="0.5"/>
                <circle cx="70" cy="30" r="15" fill="#6B7FBD" opacity="0.7"/>
                <path d="M 20 70 Q 50 50 80 70" stroke="#6B7FBD" fill="none" strokeWidth="3"/>
              </svg>
            </div>
            <div className="logo-text">
              <span className="logo-i">i</span>
              <span className="logo-pool">Pool</span>
              <span className="logo-care">Care</span>
              <div className="logo-tagline">DE OLHO NA PISCINA, CUIDANDO DE VOCÊ</div>
            </div>
          </div>
        </Link>
        
        <button 
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`main-nav ${mobileMenuOpen ? 'mobile-open' : ''}`}>
          <button onClick={() => scrollToSection('inicio')} className="nav-link">Início</button>
          <button onClick={() => scrollToSection('solucao')} className="nav-link">A Solução</button>
          <button onClick={() => scrollToSection('vantagens')} className="nav-link">Vantagens e Benefícios</button>
          <button onClick={() => scrollToSection('tecnologia')} className="nav-link">A Tecnologia</button>
          <Link to="/art-inteligente" className="nav-link" onClick={() => setMobileMenuOpen(false)}>ART Inteligente</Link>
          <button onClick={() => scrollToSection('depoimentos')} className="nav-link">Depoimentos</button>
          <button onClick={() => scrollToSection('missao')} className="nav-link">Missão, Visão e Valores</button>
          <button onClick={() => scrollToSection('nos')} className="nav-link">Nós</button>
          <button onClick={() => scrollToSection('contatos')} className="nav-link">Contatos</button>
        </nav>
      </div>
    </header>
  );
};

export default Header;