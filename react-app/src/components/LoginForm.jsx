import { useState } from 'react';

export default function LoginForm({ onSubmit, error, busy }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    await onSubmit(email, password);
  }

  return (
    <section className="auth-panel">
      <h1>Anmelden</h1>
      <p className="muted">Melden Sie sich mit Ihrem bestehenden RA-Transport-Konto an.</p>
      <form onSubmit={handleSubmit}>
        <label htmlFor="login-email">E-Mail-Adresse</label>
        <input id="login-email" type="email" autoComplete="username" required
          value={email} onChange={event => setEmail(event.target.value)} />
        <label htmlFor="login-password">Passwort</label>
        <input id="login-password" type="password" autoComplete="current-password" required
          value={password} onChange={event => setPassword(event.target.value)} />
        {error && <div className="msg error" role="alert">{error}</div>}
        <button type="submit" disabled={busy}>{busy ? 'Anmeldung läuft…' : 'Anmelden'}</button>
      </form>
      <p className="muted small">Der Zugriff wird zusätzlich über die bestehende Benutzerfreigabe geprüft.</p>
    </section>
  );
}
