import { NavLink, Navigate, Route, Routes } from 'react-router-dom';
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
  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#/" aria-label="RA Transport Startseite">
          <span className="brand-mark">RA</span>
          <span>
            <strong>RA Transport</strong>
            <small>TOUREN- UND FAHRZEITENVERWALTUNG</small>
          </span>
        </a>
        <div className="topbar-status">React Preview</div>
      </header>

      <div className="workspace">
        <aside className="sidebar">
          <div className="sidebar-caption">HAUPTMENÜ</div>
          <nav aria-label="Hauptnavigation">
            {navigation.map(item => (
              <NavLink key={item.to} to={item.to} end={item.end}
                className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="sidebar-footer">RA TRANSPORT<br/><span>Management System</span></div>
        </aside>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/disposition" element={<DispositionPage />} />
            <Route path="/fuhrpark" element={<FleetPage />} />
            <Route path="/abrechnung" element={<BillingPage />} />
            <Route path="/verwaltung" element={<AdministrationPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
