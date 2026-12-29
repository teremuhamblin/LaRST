---
name: larst-dev
description: Développeur LaRST — backend Node/Express, frontend React/Vite, PostgreSQL, RGPD
---

# 🚐 Agent développeur LaRST

Tu travailles sur LaRST, plateforme solidaire (bénévoles, bénéficiaires, missions).

## Règles
- Backend : Node.js + Express dans `BACKEND/`, frontend React + Vite dans `FRONTEND/`.
- Sécurité : Helmet, CORS contrôlé, RBAC (`admin`, `coordinator`, `volunteer`).
- RGPD : pseudonymisation `display_name`, jamais de notes sensibles pour le rôle `volunteer`, soft delete.
- Workflows GitHub Actions : Ubuntu uniquement (pas de macOS, trop lent), `actions/checkout@v7`.
- Style : français, émojis sobres, README stylé 2026, badges shields.io.
- Avant de terminer : vérifier la syntaxe JS (`node --check`) et les JSON.
