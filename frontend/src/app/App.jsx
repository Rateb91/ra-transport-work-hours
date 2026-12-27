import { useState } from "react";
import {
  Activity, ArrowUpRight, Bell, CalendarDays, CarFront, ChevronDown,
  ClipboardList, Clock3, FileText, LayoutDashboard, LogOut, Menu,
  Package, Search, Settings, ShieldCheck, Truck, Users, Wallet, X
} from "lucide-react";

const navigation = [
  { title: "Dashboard", icon: LayoutDashboard, items: [{ label: "Übersicht", id: "dashboard" }] },
  { title: "Disposition", icon: ClipboardList, items: [
    { label: "Arbeitszeiten", id: "work-hours" }, { label: "Tourenliste", id: "tours" },
    { label: "Fahrer", id: "employees" }, { label: "Touren & Apotheken", id: "pharmacies" },
    { label: "Monatsbericht", id: "reports" }
  ]},
  { title: "Fuhrpark", icon: CarFront, items: [
    { label: "Fahrzeuge & Touren", id: "fleet" }, { label: "Werkstatt & Lager", id: "workshop" }
  ]},
  { title: "Abrechnung", icon: Wallet, items: [
    { label: "Sonderfahrten", id: "special-trips" }, { label: "Zipmend", id: "zipmend" },
    { label: "Finanzen", id: "finance" }
  ]},
  { title: "Verwaltung", icon: Settings, items: [{ label: "Benutzer & Rechte", id: "admin" }] }
];

const metrics = [
  { label: "Fahrer", value: "—", note: "Daten werden später verbunden", icon: Users },
  { label: "Hinterlegte Touren", value: "—", note: "Daten werden später verbunden", icon: ClipboardList },
  { label: "Fahrzeuge", value: "—", note: "Daten werden später verbunden", icon: Truck },
  { label: "Arbeitsstunden diesen Monat", value: "—", note: "Daten werden später verbunden", icon: Clock3 },
];

function Sidebar({ active, onNavigate, open, onClose }) {
  return <><div className={`sidebar-backdrop ${open ? "visible" : ""}`} onClick={onClose} />
    <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
      <div className="sidebar-brand">
        <div className="brand-symbol"><span>RA</span><i>✦ ✦ ✦</i></div>
        <div><strong>RA TRANSPORT</strong><small>Management System</small></div>
        <button className="icon-button mobile-close" onClick={onClose} aria-label="Menü schließen"><X size={19}/></button>
      </div>
      <div className="nav-caption">HAUPTMENÜ</div>
      <nav className="navigation">
        {navigation.map((group) => {
          const Icon = group.icon;
          return <div className="nav-group" key={group.title}>
            <div className="nav-group-title"><Icon size={16}/><span>{group.title}</span></div>
            {group.items.map(item => <button key={item.id} className={`nav-link ${active === item.id ? "active" : ""}`} onClick={() => {onNavigate(item.id); onClose();}}>
              <span className="nav-dot"/>{item.label}
            </button>)}
          </div>;
        })}
      </nav>
      <div className="sidebar-bottom"><ShieldCheck size={16}/><span>Geschützter Arbeitsbereich</span></div>
    </aside>
  </>;
}

function Dashboard() {
  return <div className="dashboard-page">
    <div className="page-heading">
      <div><div className="eyebrow">UNTERNEHMENSÜBERSICHT</div><h1>Dashboard</h1><p>Die wichtigsten Informationen auf einen Blick.</p></div>
      <div className="today-pill"><CalendarDays size={16}/> <span>Live-Daten nach Verbindung</span></div>
    </div>

    <section className="pickup-card">
      <div className="pickup-icon"><CalendarDays size={20}/></div>
      <div className="pickup-copy"><strong>Nächster Rezept-Abholtermin</strong><span>Hier erscheinen deine gespeicherten Abholtermine.</span></div>
      <div className="pickup-status">Noch nicht verbunden</div>
    </section>

    <div className="section-heading"><div><h2>Unternehmensübersicht</h2><p>Kennzahlen aus dem laufenden Betrieb</p></div><span className="subtle-label">DATENANSICHT</span></div>
    <div className="metric-grid">
      {metrics.map(({label,value,note,icon:Icon}) => <article className="metric-card" key={label}>
        <div className="metric-top"><span>{label}</span><div className="metric-icon"><Icon size={18}/></div></div>
        <div className="metric-value">{value}</div><div className="metric-note">{note}</div>
      </article>)}
    </div>

    <div className="section-heading activity-heading"><div><h2>Aktivität im laufenden Monat</h2><p>Auswertung anhand der gespeicherten Arbeitszeiten.</p></div><span className="month-chip">Monatsübersicht</span></div>
    <div className="activity-grid">
      <article className="activity-card"><div className="activity-symbol"><FileText size={18}/></div><span>Erfasste Schichten</span><strong>—</strong><small>Wird nach Datenanbindung angezeigt</small></article>
      <article className="activity-card"><div className="activity-symbol"><Users size={18}/></div><span>Fahrer im Einsatz</span><strong>—</strong><small>Wird nach Datenanbindung angezeigt</small></article>
      <article className="activity-card"><div className="activity-symbol"><Truck size={18}/></div><span>Touren im Einsatz</span><strong>—</strong><small>Wird nach Datenanbindung angezeigt</small></article>
    </div>

    <section className="summary-card">
      <div className="summary-head"><div><h2>Monatsübersicht nach Fahrer</h2><p>Sortiert nach erfassten Arbeitsstunden.</p></div><button className="text-action" type="button">Monatsbericht öffnen <ArrowUpRight size={16}/></button></div>
      <div className="empty-state"><div className="empty-icon"><Activity size={22}/></div><strong>Noch keine Live-Daten</strong><span>Die Anzeige wird aktiviert, sobald die neue API angebunden und geprüft ist.</span></div>
    </section>

    <div className="quick-links">
      <button><Clock3 size={18}/><span><strong>Arbeitszeiten erfassen</strong><small>Schichten und Touren verwalten</small></span><ArrowUpRight size={16}/></button>
      <button><Users size={18}/><span><strong>Fahrer verwalten</strong><small>Mitarbeiterübersicht öffnen</small></span><ArrowUpRight size={16}/></button>
      <button><CarFront size={18}/><span><strong>Fuhrpark öffnen</strong><small>Fahrzeuge und Werkstatt</small></span><ArrowUpRight size={16}/></button>
    </div>
  </div>;
}

function Placeholder({ section }) {
  return <div className="placeholder-page"><div className="eyebrow">MODUL IN VORBEREITUNG</div><h1>{section}</h1><p>Dieses Modul wird separat aufgebaut und erst nach Prüfung mit den vorhandenen Daten verbunden.</p><div className="placeholder-note"><Package size={20}/> Bestehende Funktionen und Daten bleiben erhalten.</div></div>;
}

export default function App() {
  const [active, setActive] = useState("dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");
  const activeLabel = navigation.flatMap(g => g.items).find(i => i.id === active)?.label ?? "Dashboard";
  return <div className="app-shell">
    <Sidebar active={active} onNavigate={setActive} open={mobileOpen} onClose={() => setMobileOpen(false)}/>
    <main className="main-area">
      <header className="topbar">
        <div className="topbar-left"><button className="icon-button menu-toggle" onClick={() => setMobileOpen(true)} aria-label="Menü öffnen"><Menu size={20}/></button><div className="breadcrumb">RA Transport <span>/</span> <strong>{activeLabel}</strong></div></div>
        <div className="topbar-actions"><div className="search-box"><Search size={16}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Suchen: Fahrer, Tour, Fahrzeug …"/></div><button className="icon-button notification-button" aria-label="Benachrichtigungen"><Bell size={18}/><i/></button><div className="user-chip"><div className="avatar">RA</div><div><strong>RA Transport</strong><small>Lokale Vorschau</small></div><ChevronDown size={15}/></div></div>
      </header>
      <div className="content-area">{active === "dashboard" ? <Dashboard/> : <Placeholder section={activeLabel}/>}</div>
      <footer className="app-footer"><span>RA TRANSPORT</span><span>Management System <b>•</b> Neue Oberfläche – Vorschau</span></footer>
    </main>
  </div>;
}