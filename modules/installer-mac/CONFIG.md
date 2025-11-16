# ⚙️ CONFIGURATION - Module Installer macOS

**Source unique de vérité pour la configuration de l'installeur**

---

## 🌐 URLs

### Frontend Vercel

| URL | Usage |
|-----|-------|
| `https://gestion3008.vercel.app` | Application principale |
| `https://gestion3008.vercel.app/api/install.sh` | Script d'installation via curl |
| `https://gestion3008.vercel.app/telecharger` | Page de téléchargement |

### Backend Koyeb

| URL | Usage |
|-----|-------|
| `https://actual-mariya-comptabilite-68bab61c.koyeb.app` | Backend cloud principal |
| `https://actual-mariya-comptabilite-68bab61c.koyeb.app/api` | Base API |
| `https://actual-mariya-comptabilite-68bab61c.koyeb.app/api/health` | Health check |

### Cloudflare R2 (CDN)

| URL | Fichier | Taille |
|-----|---------|--------|
| `https://pub-9e3d86a4776244b2a9dbc8478170a03f.r2.dev/ComptabiliteFrance-Installer.pkg` | Installeur PKG | 4.7 KB |
| `https://pub-9e3d86a4776244b2a9dbc8478170a03f.r2.dev/backend.zip` | Backend complet | 82 MB |

---

## 📂 Chemins d'installation macOS

### Dossiers système

| Chemin | Description | Permissions |
|--------|-------------|-------------|
| `~/Library/Application Support/ComptabiliteFrance/` | Installation backend | rwx------ |
| `~/Documents/ComptabiliteFrance/` | Données utilisateur | rwx------ |
| `~/Library/Logs/ComptabiliteFrance/` | Logs application | rw------- |
| `~/Library/LaunchAgents/com.comptabilite.france.backend.plist` | Service système | rw------- |

### Structure de données

```
~/Documents/ComptabiliteFrance/
├── database.sqlite       ← Base SQLite principale
├── exports/              ← Exports FEC, CSV, PDF
├── uploads/              ← Imports FEC, factures
├── scripts/              ← Scripts utilisateur
└── backups/              ← Sauvegardes automatiques
```

---

## 🔧 Variables d'environnement LaunchAgent

### Configuration complète

```xml
<key>EnvironmentVariables</key>
<dict>
    <!-- Environnement -->
    <key>NODE_ENV</key>
    <string>production</string>

    <!-- Serveur -->
    <key>PORT</key>
    <string>3001</string>

    <!-- Base de données -->
    <key>DB_PATH</key>
    <string>~/Documents/ComptabiliteFrance/database.sqlite</string>

    <!-- Backend Cloud (KOYEB) -->
    <key>CLOUD_API_URL</key>
    <string>https://actual-mariya-comptabilite-68bab61c.koyeb.app/api</string>

    <!-- Dossiers de travail -->
    <key>EXPORTS_DIR</key>
    <string>~/Documents/ComptabiliteFrance/exports</string>

    <key>UPLOADS_DIR</key>
    <string>~/Documents/ComptabiliteFrance/uploads</string>

    <key>SCRIPTS_DIR</key>
    <string>~/Documents/ComptabiliteFrance/scripts</string>

    <key>BACKUPS_DIR</key>
    <string>~/Documents/ComptabiliteFrance/backups</string>
</dict>
```

---

## 🔄 Processus de modification

### ⚠️ Modifier l'URL Koyeb

**Si l'URL backend cloud change :**

1. **Mettre à jour ce fichier (CONFIG.md)**
   - Section "Backend Koyeb"
   - Section "Variables d'environnement"

2. **Mettre à jour `.env.lock`**
   ```bash
   CLOUD_API_URL=https://NOUVELLE-URL.koyeb.app/api
   ```

3. **Mettre à jour `install-mac.sh`** (ligne ~112)
   ```bash
   <key>CLOUD_API_URL</key>
   <string>https://NOUVELLE-URL.koyeb.app/api</string>
   ```

4. **Synchroniser avec frontend**
   ```bash
   cp modules/installer-mac/install-mac.sh \
      comptabilite-france/frontend/public/install-mac.sh
   ```

5. **Mettre à jour CHANGELOG.md**
   ```markdown
   ## [1.1.0] - Date
   ### Changed
   - CLOUD_API_URL: Changé vers nouvelle URL Koyeb
   ```

6. **Tester**
   ```bash
   curl https://gestion3008.vercel.app/api/install.sh | bash
   ```

### ⚠️ Modifier l'URL Frontend

**Si l'URL Vercel change :**

1. **Mettre à jour CONFIG.md** (section URLs)

2. **Mettre à jour `install-mac.sh`** (ligne ~155)
   ```bash
   echo "Rendez-vous sur https://NOUVELLE-URL.vercel.app"
   ```

3. **Mettre à jour `comptabilite-france/frontend/src/pages/telecharger.tsx`**
   ```tsx
   curl -fsSL https://NOUVELLE-URL.vercel.app/api/install.sh | bash
   ```

4. **Synchroniser + Tester**

---

## 📦 Versions

### Dépendances système requises

| Logiciel | Version minimale | Installation |
|----------|------------------|--------------|
| **macOS** | 10.12 (Sierra) | Système |
| **Node.js** | 18.0+ | Homebrew (automatique) |
| **npm** | 9.0+ | Inclus avec Node.js |

### Dépendances backend (package.json)

```json
{
  "@nestjs/common": "^10.0.0",
  "@nestjs/core": "^10.0.0",
  "@nestjs/websockets": "^10.0.0",
  "socket.io": "^4.6.0",
  "typeorm": "^0.3.0",
  "sqlite3": "^5.1.0"
}
```

---

## 🎯 Ports utilisés

| Port | Service | URL |
|------|---------|-----|
| `3000` | Frontend Next.js (dev) | http://localhost:3000 |
| `3001` | Backend local NestJS | http://localhost:3001 |
| `8000` | Backend cloud Koyeb | https://actual-mariya-comptabilite-68bab61c.koyeb.app |

---

## 🔐 Sécurité

### URLs de confiance

```bash
# Frontend (Vercel)
https://gestion3008.vercel.app

# Backend Cloud (Koyeb)
https://actual-mariya-comptabilite-68bab61c.koyeb.app

# CDN (Cloudflare R2)
https://pub-9e3d86a4776244b2a9dbc8478170a03f.r2.dev
```

### Fichiers sensibles à ne PAS committer

- ❌ `.DS_Store`
- ❌ `*.log`
- ❌ Clés privées Firebase
- ❌ Credentials Supabase

### Fichiers protégés

- ✅ `.env.lock` - Configuration verrouillée (avec `***` pour secrets)
- ✅ `CONFIG.md` - Ce fichier (URLs publiques uniquement)
- ✅ `CONTRAINTES.md` - Règles strictes

---

## 📝 Logs

### Emplacements

| Fichier | Contenu |
|---------|---------|
| `~/Library/Logs/ComptabiliteFrance/install.log` | Logs d'installation |
| `~/Library/Logs/ComptabiliteFrance/backend.log` | Stdout backend |
| `~/Library/Logs/ComptabiliteFrance/backend-error.log` | Stderr backend |

### Consulter les logs

```bash
# Logs d'installation
cat ~/Library/Logs/ComptabiliteFrance/install.log

# Logs backend en temps réel
tail -f ~/Library/Logs/ComptabiliteFrance/backend.log

# Erreurs backend
tail -f ~/Library/Logs/ComptabiliteFrance/backend-error.log

# Logs système LaunchAgent
log show --predicate 'process == "com.comptabilite.france.backend"' --last 1h
```

---

## 🧪 Tests

### Vérifier l'installation

```bash
# 1. Service actif ?
launchctl list | grep comptabilite

# 2. Backend répond ?
curl http://localhost:3001/api

# 3. Connexion au cloud ?
curl http://localhost:3001/api/proxy/health

# 4. Base de données existe ?
ls -lh ~/Documents/ComptabiliteFrance/database.sqlite
```

### Désinstallation complète

```bash
# Arrêter le service
launchctl unload ~/Library/LaunchAgents/com.comptabilite.france.backend.plist

# Supprimer tous les fichiers
rm -rf ~/Library/Application\ Support/ComptabiliteFrance
rm -rf ~/Documents/ComptabiliteFrance
rm -rf ~/Library/Logs/ComptabiliteFrance
rm ~/Library/LaunchAgents/com.comptabilite.france.backend.plist

# Vérifier
ps aux | grep comptabilite
```

---

## 📊 Statistiques

### Taille des fichiers

| Fichier/Dossier | Taille | Description |
|-----------------|--------|-------------|
| `install-mac.sh` | ~6 KB | Script d'installation |
| `ComptabiliteFrance-Installer.pkg` | 4.7 KB | Installeur PKG |
| `backend.zip` | 82 MB | Backend complet (production) |
| Installation complète | ~85 MB | Application + node_modules |
| Base SQLite vide | 0 KB | Grandit avec les données |

### Temps d'installation

| Étape | Durée approximative |
|-------|---------------------|
| Téléchargement backend | 10-30s (selon connexion) |
| Installation Node.js | 2-5 min (si nécessaire) |
| Configuration | 5-10s |
| **Total** | **30s - 6 min** |

---

**Dernière mise à jour** : 2025-11-16
**Auteur** : Alain Nataf
