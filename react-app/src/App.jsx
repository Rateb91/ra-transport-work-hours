import { useEffect, useState } from 'react';
import { NavLink, Navigate, Route, Routes } from 'react-router-dom';
import { getAuthorizedSession, signIn, signOut } from './services/authService';
import LoginForm from './components/LoginForm.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import DispositionPage from './pages/DispositionPage.jsx';
import FleetPage from './pages/FleetPage.jsx';
import BillingPage from './pages/BillingPage.jsx';
import AdministrationPage from './pages/AdministrationPage.jsx';

const navigation = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/disposition', label: 'Disposition' },
  { to: '/fuhrpark', label: 'Fuhrpark' },
  { to: '/abrechnung', label: 'Abrechnung' },
  { to: '/verwaltung', label: 'Verwaltung' }
];

export default function App() {
  const [auth, setAuth] = useState({ checking: true, user: null, role: null, permissions: {} });
  const [loginError, setLoginError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let alive = true;
    getAuthorizedSession().then(result => {
      if (alive) setAuth({ checking: false, ...result });
    }).catch(problem => {
      if (alive) {
        setAuth({ checking: false, user: null, role: null, permissions: {} });
        if (problem.message !== 'Auth session missing!') setLoginError(problem.message);
      }
    });
    return () => { alive = false; };
  }, []);

  async function handleLogin(email, password) {
    setBusy(true); setLoginError('');
    try { setAuth({ checking: false, ...(await signIn(email, password)) }); }
    catch (problem) { setLoginError(problem.message || 'Anmeldung fehlgeschlagen.'); }
    finally { setBusy(false); }
  }

  async function handleSignOut() {
    await signOut();
    setAuth({ checking: false, user: null, role: null, permissions: {} });
  }

  if (auth.checking) return <div className="loading-screen">RA Transport · Verbindung wird geprüft…</div>;

  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="#/" aria-label="RA Transport Startseite">
        <span className="brand-mark">RA</span>
        <span><strong>RA Transport</strong><small>TOUREN- UND FAHRZEITENVERWALTUNG</small></span>
      </a>
      {auth.user && <span className="topbar-status">{auth.user.email}</span>}
    </header>
    {!auth.user ? <main className="auth-main"><LoginForm onSubmit={handleLogin} error={loginError} busy={busy} /></main> :
      <div className="workspace">
        <aside className="sidebar">
          <div className="sidebar-caption">HAUPTMENÜ</div>
          <nav aria-label="Hauptnavigation">{navigation.map(item =>
            <NavLink key={item.to} to={item.to} end={item.end}
              className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>{item.label}</NavLink>)}</nav>
          <div className="sidebar-footer">RA TRANSPORT<br/><span>Management System</span></div>
        </aside>
        <main className="main-content"><Routes>
          <Route path="/" element={<DashboardPage user={auth.user} onSignOut={handleSignOut} />} />
          <Route path="/disposition" element={<DispositionPage />} />
          <Route path="/fuhrpark" element={<FleetPage />} />
          <Route path="/abrechnung" element={<BillingPage />} />
          <Route path="/verwaltung" element={<AdministrationPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes></main>
      </div>}
  </div>;
}
