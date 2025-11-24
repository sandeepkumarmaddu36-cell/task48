import React from 'react';
import { useTranslation } from 'react-i18next';
import './Header.css'; // We'll create this file

const Header = ({ user, currentPage, onNavigate, onLogout }) => {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <header className="header">
      <div className="header-content">
        <div
          className="logo"
          onClick={() => onNavigate('home')}
        >
          <span className="logo-icon">🚌</span>
          <h2>BusBooking</h2>
        </div>

        <nav className="nav">
          <button
            className={`nav-btn ${currentPage === 'home' ? 'active' : ''}`}
            onClick={() => onNavigate('home')}
          >
            🏠 {t('Home')}
          </button>
          <button
            className={`nav-btn ${currentPage === 'dashboard' ? 'active' : ''}`}
            onClick={() => onNavigate('dashboard')}
          >
            📊 {t('Dashboard')}
          </button>
          <button
            className={`nav-btn ${currentPage === 'profile' ? 'active' : ''}`}
            onClick={() => onNavigate('profile')}
          >
            👤 {t('Profile')}
          </button>
          <button
            className={`nav-btn ${currentPage === 'invoice' ? 'active' : ''}`}
            onClick={() => onNavigate('invoice')}
          >
            📄 Invoices
          </button>

          {user && (
            <button
              onClick={onLogout}
              className="logout-btn"
            >
              🚪 {t('Logout')}
            </button>
          )}
        </nav>

        <div className="language-selector">
          <button
            className={`lang-btn ${i18n.language === 'en' ? 'active' : ''}`}
            onClick={() => changeLanguage('en')}
          >
            EN
          </button>
          <button
            className={`lang-btn ${i18n.language === 'hi' ? 'active' : ''}`}
            onClick={() => changeLanguage('hi')}
          >
            हि
          </button>
          <button
            className={`lang-btn ${i18n.language === 'fr' ? 'active' : ''}`}
            onClick={() => changeLanguage('fr')}
          >
            FR
          </button>
          <button
            className={`lang-btn ${i18n.language === 'es' ? 'active' : ''}`}
            onClick={() => changeLanguage('es')}
          >
            ES
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
