# Changelog

Toutes les modifications notables du module `installer-mac` seront documentées dans ce fichier.

Le format est basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/).

---

## [1.1.0] - 2025-11-16

### ⭐ Migration Railway → Koyeb

#### Changed
- **CLOUD_API_URL** : Changé de Railway vers Koyeb
  - Avant : `https://comptabilite-france-backend-production.up.railway.app/api`
  - Après : `https://actual-mariya-comptabilite-68bab61c.koyeb.app/api`

- **FRONTEND_URL** : Changé de compta-france vers gestion3008
  - Avant : `https://compta-france.vercel.app`
  - Après : `https://gestion3008.vercel.app`

#### Added
- ✅ Création automatique des dossiers de travail :
  - `exports/` - Pour les exports FEC, CSV
  - `uploads/` - Pour les imports
  - `scripts/` - Pour les scripts utilisateur
  - `backups/` - Pour les sauvegardes

- ✅ Variable d'environnement `CLOUD_API_URL` dans LaunchAgent
- ✅ Messages informatifs pendant l'installation
- ✅ Logs détaillés dans `~/Library/Logs/ComptabiliteFrance/`

#### Fixed
- Correction du chemin frontend dans le message final d'installation
- Ajout de la gestion d'erreur pour Node.js manquant

---

## [1.0.0] - 2025-11-14

### 🎉 Version initiale

#### Added
- ✅ Script `install-mac.sh` pour installation automatique sur macOS
- ✅ Installation de Node.js via Homebrew si nécessaire
- ✅ Création de la base SQLite vierge
- ✅ Configuration du LaunchAgent pour démarrage automatique
- ✅ Téléchargement du backend depuis Cloudflare R2
- ✅ Logs d'installation dans `~/Library/Logs/ComptabiliteFrance/`

#### Infrastructure
- **Platform** : macOS 10.12+
- **Backend** : NestJS + SQLite
- **Service** : LaunchAgent (démarrage automatique)
- **CDN** : Cloudflare R2 (backend.zip, 82 MB)

#### Configuration initiale
- `PORT` = 3001
- `NODE_ENV` = production
- `DB_PATH` = ~/Documents/ComptabiliteFrance/database.sqlite
- `INSTALL_DIR` = ~/Library/Application Support/ComptabiliteFrance
- `FRONTEND_URL` = https://compta-france.vercel.app (obsolète)

---

## Format du Changelog

### Types de changements
- `Added` : Nouvelles fonctionnalités
- `Changed` : Modifications de fonctionnalités existantes
- `Deprecated` : Fonctionnalités bientôt supprimées
- `Removed` : Fonctionnalités supprimées
- `Fixed` : Corrections de bugs
- `Security` : Corrections de sécurité

### Exemple d'entrée future

```markdown
## [1.2.0] - 2025-XX-XX

### Added
- Support installation silencieuse avec flags

### Changed
- CLOUD_API_URL: Nouvelle région Koyeb

### Fixed
- Bug lors de l'installation avec Node.js déjà présent
```

---

**Maintenu par** : Alain Nataf
