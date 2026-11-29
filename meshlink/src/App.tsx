import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { Users, Share2, LayoutDashboard, Settings as SettingsIcon } from 'lucide-react';
import { useAppStore } from './store';
import { useTranslation } from './i18n';
import { Contacts } from './pages/Contacts';
import { Dashboard } from './pages/Dashboard';
import { MeshView } from './pages/MeshView';
import { Settings } from './pages/Settings';

export const App: React.FC = () => {
  const { theme, accent, language } = useAppStore();
  const t = useTranslation(language);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.setProperty('--accent', accent);
  }, [theme, accent]);

  return (
    <BrowserRouter>
      <div className="app-shell">
        <header className="topbar">
          <div className="brand">
            <img src="/icons/logo.png" alt="MeshLink" width={36} height={36} className="brand-logo" />
            <span>{t('appName')}</span>
          </div>
          <nav className="nav">
            <NavLink to="/" end>
              <LayoutDashboard size={18} /> <span>{t('dashboard')}</span>
            </NavLink>
            <NavLink to="/contacts">
              <Users size={18} /> <span>{t('contacts')}</span>
            </NavLink>
            <NavLink to="/mesh">
              <Share2 size={18} /> <span>{t('meshView')}</span>
            </NavLink>
            <NavLink to="/settings">
              <SettingsIcon size={18} /> <span>{t('settings')}</span>
            </NavLink>
          </nav>
        </header>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="/mesh" element={<MeshView />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
};

export default App;
