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
          <img src="https://ipoolcare.com/wp-content/uploads/2024/05/logo.png" alt="iPoolCare" className="logo-image" />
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