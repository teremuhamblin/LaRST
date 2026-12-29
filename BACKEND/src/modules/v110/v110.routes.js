// 🚐 LaRST v1.1.0 — recherche/filtres, historique, désassignation N:N
import { Router } from "express";

const router = Router();

// 🔎 Recherche et filtres multi-critères : ?q=&status=&from=&to=
export function filterItems(items, { q, status, from, to } = {}) {
  return items.filter((it) => {
    if (q && !JSON.stringify(it).toLowerCase().includes(String(q).toLowerCase())) return false;
    if (status && it.status !== status) return false;
    if (from && it.date && it.date < from) return false;
    if (to && it.date && it.date > to) return false;
    return true;
  });
}

// 📜 Historique des missions par bénévole / bénéficiaire
export function historyFor(missions, key, id) {
  return missions.filter((m) => (m[key] || []).includes(id));
}

const demoMissions = [
  { id: 1, title: "Distribution repas", date: "2026-04-10", status: "planned", volunteerIds: [1], beneficiaryIds: [1] },
  { id: 2, title: "Collecte vêtements", date: "2026-04-12", status: "done", volunteerIds: [1, 2], beneficiaryIds: [] },
];

router.get("/missions/search", (req, res) => res.json(filterItems(demoMissions, req.query)));
router.get("/volunteers/:id/history", (req, res) =>
  res.json(historyFor(demoMissions, "volunteerIds", Number(req.params.id))));
router.get("/beneficiaries/:id/history", (req, res) =>
  res.json(historyFor(demoMissions, "beneficiaryIds", Number(req.params.id))));

// 🗑️ Désassignation (DELETE sur relations N:N)
router.delete("/missions/:id/volunteers/:volunteerId", (req, res) => {
  const m = demoMissions.find((x) => x.id === Number(req.params.id));
  if (!m) return res.status(404).json({ error: "Mission introuvable" });
  m.volunteerIds = m.volunteerIds.filter((v) => v !== Number(req.params.volunteerId));
  return res.status(204).send();
});
router.delete("/missions/:id/beneficiaries/:beneficiaryId", (req, res) => {
  const m = demoMissions.find((x) => x.id === Number(req.params.id));
  if (!m) return res.status(404).json({ error: "Mission introuvable" });
  m.beneficiaryIds = m.beneficiaryIds.filter((b) => b !== Number(req.params.beneficiaryId));
  return res.status(204).send();
});

export default router;
