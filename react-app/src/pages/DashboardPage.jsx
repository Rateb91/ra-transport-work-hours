export default function DashboardPage() {
  return (
    <section>
      <div className="page-heading">
        <div><h1>Dashboard</h1><p>Unternehmensübersicht und Schnellzugriff</p></div>
      </div>
      <div className="notice">
        React-Grundgerüst bereit. Die bestehenden Live-Daten und Funktionen werden
        schrittweise aus der bisherigen Anwendung übernommen.
      </div>
      <div className="card-grid">
        {[
          ['Mitarbeiter', 'Fahrer und Personalverwaltung'],
          ['Disposition', 'Arbeitszeiten und Touren'],
          ['Fuhrpark', 'Fahrzeuge, Werkstatt und Lager'],
          ['Abrechnung', 'Abrechnungen und Rechnungen']
        ].map(([title, description]) => (
          <article className="metric-card" key={title}>
            <h2>{title}</h2><p>{description}</p><span className="pending">Migration ausstehend</span>
          </article>
        ))}
      </div>
    </section>
  );
}
