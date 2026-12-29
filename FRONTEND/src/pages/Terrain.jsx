// 🚐 Mode Terrain — feuille de route mobile + imprimable
import "../styles/print.css";

export default function Terrain({ missions = [] }) {
  return (
    <main>
      <h1>🚐 Feuille de route terrain</h1>
      <button className="no-print" onClick={() => window.print()}>🖨️ Imprimer</button>
      {missions.map((m) => (
        <article key={m.id} className="terrain-card">
          <h2>{m.title}</h2>
          <p>📅 {m.date} · 📍 {m.location || "—"} · 🏷️ {m.status}</p>
          <p>👥 Bénévoles : {(m.volunteers || []).join(", ") || "—"}</p>
          <p>🤝 Bénéficiaires : {(m.beneficiaries || []).join(", ") || "—"}</p>
          <p>☑️ Pointage : ☐ Présent ☐ Absent ☐ Remarque : ______</p>
        </article>
      ))}
    </main>
  );
}
