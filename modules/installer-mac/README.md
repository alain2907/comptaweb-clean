# 📦 Module Installer macOS

**Installation automatique du backend local Comptabilité France sur macOS**

---

## 📋 Vue d'ensemble

Ce module gère l'installation automatique du backend local NestJS + SQLite sur macOS. Il crée un service système (LaunchAgent) qui démarre automatiquement au login et se connecte au backend cloud Koyeb.

**Utilisateur cible** : Utilisateurs finaux qui installent l'application via le frontend Vercel.

---

## 🏗️ Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                    FLUX D'INSTALLATION                        │
└──────────────────────────────────────────────────────────────┘

1. Utilisateur se connecte Firebase
   └─> Dashboard détecte "Pas de backend local"

2. Bouton "Télécharger" → Page /telecharger
   └─> 3 options d'installation :

   ┌─────────────────────────────────────────────────┐
   │ Option 1: PKG (RECOMMANDÉ)                      │
   │ ├─ URL: ComptabiliteFrance-Installer.pkg       │
   │ ├─ Taille: 4.7 KB                               │
   │ └─ Action: Double-clic → Installation auto      │
   └─────────────────────────────────────────────────┘

   ┌─────────────────────────────────────────────────┐
   │ Option 2: CURL (DÉVELOPPEURS)                   │
   │ ├─ Commande:                                    │
   │ │  curl -fsSL https://gestion3008.vercel.app/   │
   │ │       api/install.sh | bash                   │
   │ └─ Action: Télécharge + exécute install-mac.sh │
   └─────────────────────────────────────────────────┘

   ┌─────────────────────────────────────────────────┐
   │ Option 3: MANUEL (AVANCÉ)                       │
   │ ├─ URL: backend.zip (82 MB)                     │
   │ └─ Action: Installation manuelle requise        │
   └─────────────────────────────────────────────────┘

3. Script install-mac.sh s'exécute
   ├─ Vérifie/Installe Node.js
   ├─ Crée les dossiers système
   ├─ Télécharge le backend
   ├─ Crée la base SQLite
   └─ Configure le LaunchAgent

4. Backend local démarre automatiquement
   ├─ Port: 3001
   ├─ WebSocket → Koyeb (https://actual-mariya-comptabilite-68bab61c.koyeb.app)
   └─ Base: ~/Documents/ComptabiliteFrance/database.sqlite

5. Dashboard passe à "ready"
```

---

## 📂 Structure du module

```
modules/installer-mac/
├── README.md                    ← Ce fichier
├── CONFIG.md                    ← Configuration centralisée
├── CONTRAINTES.md               ← Règles pour Claude Code
├── CHANGELOG.md                 ← Historique des modifications
├── .env.lock                    ← Configuration verrouillée
├── .gitignore                   ← Fichiers à ignorer
├── install-mac.sh               ← Script d'installation principal
├── install-mac-public.sh        ← Copie pour frontend/public/
├── scripts/
│   └── build-pkg.sh             ← Génère le .pkg
└── tests/
    └── test-install.sh          ← Tests d'installation
```

---

## 🔧 Fichiers du module

### `install-mac.sh`

**Script principal d'installation**

#### Étapes d'installation :

1. **Vérification/Installation Node.js**
   - Détecte si Node.js est installé
   - Installe via Homebrew si nécessaire

2. **Création des dossiers**
   ```
   ~/Library/Application Support/ComptabiliteFrance/  ← Installation
   ~/Documents/ComptabiliteFrance/                    ← Données utilisateur
   ~/Library/Logs/ComptabiliteFrance/                 ← Logs
   ```

3. **Téléchargement du backend**
   - Production : `https://pub-9e3d86a4776244b2a9dbc8478170a03f.r2.dev/backend.zip`
   - Développement : Copie locale depuis Dropbox

4. **Création de la base de données**
   - SQLite vierge : `~/Documents/ComptabiliteFrance/database.sqlite`
   - Dossiers de travail :
     - `exports/` - Exports FEC, CSV
     - `uploads/` - Imports
     - `scripts/` - Scripts utilisateur
     - `backups/` - Sauvegardes

5. **Configuration du LaunchAgent**
   - Fichier : `~/Library/LaunchAgents/com.comptabilite.france.backend.plist`
   - Démarrage automatique au login
   - Restart automatique en cas de crash

#### Variables d'environnement configurées :

```xml
<key>EnvironmentVariables</key>
<dict>
    <key>NODE_ENV</key>
    <string>production</string>
    <key>PORT</key>
    <string>3001</string>
    <key>DB_PATH</key>
    <string>$DATA_DIR/database.sqlite</string>
    <key>CLOUD_API_URL</key>
    <string>https://actual-mariya-comptabilite-68bab61c.koyeb.app/api</string>
    <key>EXPORTS_DIR</key>
    <string>$DATA_DIR/exports</string>
    <key>UPLOADS_DIR</key>
    <string>$DATA_DIR/uploads</string>
    <key>SCRIPTS_DIR</key>
    <string>$DATA_DIR/scripts</string>
    <key>BACKUPS_DIR</key>
    <string>$DATA_DIR/backups</string>
</dict>
```

---

## 🌐 Intégration Frontend

### Page `/telecharger`

**Fichier** : `comptabilite-france/frontend/src/pages/telecharger.tsx`

```tsx
// Installeur PKG (recommandé)
<a href="https://pub-9e3d86a4776244b2a9dbc8478170a03f.r2.dev/ComptabiliteFrance-Installer.pkg">
  📦 Télécharger l'installeur PKG
</a>

// Installation via curl
<code>
  curl -fsSL https://gestion3008.vercel.app/api/install.sh | bash
</code>

// Backend manuel
<a href="https://pub-9e3d86a4776244b2a9dbc8478170a03f.r2.dev/backend.zip">
  Télécharger backend.zip
</a>
```

### API Endpoint `/api/install.sh`

**Fichier** : `comptabilite-france/frontend/src/pages/api/install.sh.ts`

```typescript
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const scriptPath = path.join(process.cwd(), 'public', 'install-mac.sh');
  const scriptContent = fs.readFileSync(scriptPath, 'utf-8');

  res.setHeader('Content-Type', 'text/x-shellscript; charset=utf-8');
  res.status(200).send(scriptContent);
}
```

**Important** : Le fichier `public/install-mac.sh` doit être synchronisé avec `modules/installer-mac/install-mac.sh`.

---

## 🧪 Tests

### Test manuel complet

```bash
# 1. Lancer l'installation
curl -fsSL https://gestion3008.vercel.app/api/install.sh | bash

# 2. Vérifier le service
launchctl list | grep comptabilite

# 3. Vérifier les logs
tail -f ~/Library/Logs/ComptabiliteFrance/backend.log

# 4. Tester l'API
curl http://localhost:3001/api

# 5. Vérifier la connexion Koyeb
curl http://localhost:3001/api/proxy/health
```

### Test de désinstallation

```bash
# Arrêter le service
launchctl unload ~/Library/LaunchAgents/com.comptabilite.france.backend.plist

# Supprimer les fichiers
rm -rf ~/Library/Application\ Support/ComptabiliteFrance
rm -rf ~/Documents/ComptabiliteFrance
rm -rf ~/Library/Logs/ComptabiliteFrance
rm ~/Library/LaunchAgents/com.comptabilite.france.backend.plist
```

---

## 🔄 Processus de mise à jour

### Mettre à jour le script d'installation

1. **Modifier `modules/installer-mac/install-mac.sh`**
2. **Synchroniser avec frontend** :
   ```bash
   cp modules/installer-mac/install-mac.sh \
      comptabilite-france/frontend/public/install-mac.sh
   ```
3. **Tester localement** :
   ```bash
   bash modules/installer-mac/install-mac.sh
   ```
4. **Commit & Push** :
   ```bash
   git add modules/installer-mac/
   git add comptabilite-france/frontend/public/install-mac.sh
   git commit -m "Update: installer-mac avec Koyeb"
   git push
   ```
5. **Vercel redéploie automatiquement** le frontend
6. **Tester l'endpoint** :
   ```bash
   curl https://gestion3008.vercel.app/api/install.sh
   ```

### Mettre à jour l'URL Koyeb

Si l'URL Koyeb change :

1. **Modifier `modules/installer-mac/CONFIG.md`** (documenter)
2. **Modifier `modules/installer-mac/.env.lock`** (nouvelle URL)
3. **Modifier `install-mac.sh`** ligne 112 :
   ```bash
   <key>CLOUD_API_URL</key>
   <string>https://NOUVELLE-URL.koyeb.app/api</string>
   ```
4. **Synchroniser avec frontend/public/**
5. **Mettre à jour CHANGELOG.md**

---

## 📊 Dossiers installés

### Structure après installation

```
~/Library/Application Support/ComptabiliteFrance/
├── backend/                 ← Code NestJS compilé
│   ├── main.js
│   └── ...
├── node_modules/            ← Dépendances
└── package.json

~/Documents/ComptabiliteFrance/
├── database.sqlite          ← Base SQLite principale
├── exports/                 ← Exports FEC, CSV
├── uploads/                 ← Imports FEC
├── scripts/                 ← Scripts utilisateur
└── backups/                 ← Sauvegardes automatiques

~/Library/Logs/ComptabiliteFrance/
├── install.log              ← Logs d'installation
├── backend.log              ← Logs stdout
└── backend-error.log        ← Logs stderr

~/Library/LaunchAgents/
└── com.comptabilite.france.backend.plist  ← Service système
```

---

## 🔐 Sécurité

### Vérifications du script

- ✅ Vérifie que Node.js est installé
- ✅ Crée les dossiers avec les bonnes permissions
- ✅ Télécharge depuis HTTPS uniquement
- ✅ Logs toutes les opérations
- ✅ Gestion d'erreurs avec `set -e`

### Permissions nécessaires

- **Lecture/Écriture** : `~/Library/Application Support/ComptabiliteFrance/`
- **Lecture/Écriture** : `~/Documents/ComptabiliteFrance/`
- **Écriture** : `~/Library/LaunchAgents/`
- **Exécution** : Homebrew (si installation Node.js requise)

### URLs de confiance

- ✅ `https://gestion3008.vercel.app` - Frontend Vercel
- ✅ `https://actual-mariya-comptabilite-68bab61c.koyeb.app` - Backend Koyeb
- ✅ `https://pub-9e3d86a4776244b2a9dbc8478170a03f.r2.dev` - Cloudflare R2

---

## 🐛 Dépannage

### Le backend ne démarre pas

```bash
# Vérifier les logs
tail -f ~/Library/Logs/ComptabiliteFrance/backend-error.log

# Vérifier le service
launchctl list | grep comptabilite

# Redémarrer manuellement
launchctl unload ~/Library/LaunchAgents/com.comptabilite.france.backend.plist
launchctl load ~/Library/LaunchAgents/com.comptabilite.france.backend.plist
```

### Connection refused sur localhost:3001

```bash
# Vérifier que le port est libre
lsof -i :3001

# Tuer le processus si nécessaire
kill -9 $(lsof -t -i:3001)

# Relancer le service
launchctl kickstart -k gui/$(id -u)/com.comptabilite.france.backend
```

### Erreur "Backend pas connecté au cloud"

```bash
# Vérifier la variable CLOUD_API_URL
launchctl getenv CLOUD_API_URL

# Tester la connexion Koyeb
curl https://actual-mariya-comptabilite-68bab61c.koyeb.app/api/health

# Vérifier les logs
tail -f ~/Library/Logs/ComptabiliteFrance/backend.log
```

---

## 📚 Ressources

- [LaunchAgent Documentation](https://developer.apple.com/library/archive/documentation/MacOSX/Conceptual/BPSystemStartup/Chapters/CreatingLaunchdJobs.html)
- [Homebrew](https://brew.sh)
- [Node.js macOS](https://nodejs.org/en/download/)

---

## 📝 Historique

- **2025-11-16** : Migration vers Koyeb (https://actual-mariya-comptabilite-68bab61c.koyeb.app)
- **2025-11-14** : Ajout création automatique des dossiers de travail
- **2025-11-13** : Version initiale avec Railway
- **2025-11-12** : Création du module installer-mac

---

**Auteur** : Alain Nataf
**Dernière mise à jour** : 2025-11-16
