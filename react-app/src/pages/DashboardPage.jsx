import { useEffect, useState } from 'react';
import { getDashboardSummary } from '../services/dashboardService';

export default function DashboardPage({ user, onSignOut }) {
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(true);

  async function refresh() {
    setBusy(true); setError('');
    try { setSummary(await getDashboardSummary()); }
    catch (problem) { setError(problem.message || 'Dashboard-Daten konnten nicht geladen werden.'); }
    finally { setBusy(false); }
  }
  useEffect(() => { refresh(); }, []);

  return <section>
    <div className="page-heading">
      <div><h1>Dashboard</h1><p>Angemeldet als {user.email}</p></div>
      <button className="secondary-button" onClick={onSignOut}>Abmelden</button>
    </div>
    {error && <div className="msg error" role="alert">{error}</div>}
    <div className="card-grid">
      <article className="metric-card"><h2>Mitarbeiter</h2><strong>{busy ? '…' : summary?.employees.length ?? 0}</strong><p>Aktive Mitarbeiter</p></article>
      <article className="metric-card"><h2>Touren</h2><strong>{busy ? '…' : summary?.activeTours ?? 0}</strong><p>Aktive Touren</p></article>
      <article className="metric-card"><h2>Arbeitszeiteinträge</h2><strong>{busy ? '…' : summary?.recordedShifts ?? 0}</strong><p>Gespeicherte Einträge</p></article>
    </div>
    <div className="section-heading"><h2>Mitarbeiterübersicht</h2><button className="secondary-button" onClick={refresh} disabled={busy}>Aktualisieren</button></div>
    {busy ? <p className="muted">Daten werden geladen…</p> : <div className="table-wrap">
      <table><thead><tr><th>Personalnummer</th><th>Name</th><th>Aktiv</th></tr></thead>
        <tbody>{(summary?.employees || []).map(employee => <tr key={employee.id}><td>{employee.employee_number}</td><td>{employee.name}</td><td>Ja</td></tr>)}</tbody>
      </table>
    </div>}
  </section>;
}
