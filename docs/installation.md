# 🚀 Guide d’installation clé en main — LaRST

Pour les associations qui veulent déployer LaRST sans être développeuses.

## 1. Prérequis
- Docker et Docker Compose installés
- Un compte administrateur de l’association

## 2. Installation
```bash
git clone https://github.com/teremuhamblin/LaRST.git
cd LaRST
cp config/.env.example config/.env   # puis remplir les secrets
docker compose -f scripts/deploy/docker-compose.yml up -d
```

## 3. Premier démarrage
1. Ouvrez l’application dans le navigateur.
2. Créez le compte `admin`, puis les comptes `coordinator` et `volunteer`.
3. Importez ou créez bénévoles, bénéficiaires (pseudonymisés) et missions.

## 4. RGPD
- Ne saisissez que les données nécessaires.
- Utilisez `display_name` sur le terrain, jamais les notes sensibles.
- Archivez les fiches inactives (soft delete).

## 5. Sauvegardes
Sauvegardez la base PostgreSQL chaque semaine et testez la restauration.
