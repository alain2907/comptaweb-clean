# 🖥️ Comptabilité France - Application Desktop (Electron)

Application desktop autonome avec backend et frontend embarqués.

## 📦 Architecture

L'application Electron embarque :
- **Backend NestJS** (port 3001)
- **Frontend Next.js** (port 3000)
- **Base de données SQLite** locale

## 🚀 Développement

### 1. Installer les dépendances

```bash
npm run install-all
```

### 2. Lancer en mode développement

**Important** : Vous devez lancer le backend et le frontend manuellement d'abord :

```bash
# Terminal 1 : Backend
cd backend
npm run start:dev

# Terminal 2 : Frontend
cd frontend
npm run dev

# Terminal 3 : Electron (après que les serveurs soient prêts)
npm run dev
```

Ou avec `concurrently` (automatique) :

```bash
npm run dev
```

## 📦 Build et Packaging

### 1. Builder le backend et frontend

```bash
npm run build:backend
npm run build:next
```

### 2. Packager pour votre plateforme

#### macOS

```bash
npm run package:mac
```

Génère :
- `dist-electron/Comptabilite France-{version}.dmg`
- `dist-electron/Comptabilite France-{version}-mac.zip`

#### Windows

```bash
npm run package:win
```

Génère :
- `dist-electron/Comptabilite France Setup {version}.exe` (installeur)
- `dist-electron/Comptabilite France {version}.exe` (portable)

#### Linux

```bash
npm run package:linux
```

Génère :
- `dist-electron/Comptabilite France-{version}.AppImage`
- `dist-electron/comptabilite-france_{version}_amd64.deb`

## 📂 Structure en production

Quand l'application est packagée, les fichiers sont organisés ainsi :

```
app/
├── electron/
│   └── main.js              # Point d'entrée Electron
├── backend/
│   ├── dist/                # Backend NestJS compilé
│   └── node_modules/        # Dépendances backend
└── frontend/
    ├── .next/               # Build Next.js
    ├── node_modules/        # Dépendances frontend
    └── package.json
```

## 💾 Données utilisateur

### Emplacement de la base de données

**macOS** :
```
~/Documents/ComptabiliteFrance/database.sqlite
```

**Windows** :
```
%USERPROFILE%\Documents\ComptabiliteFrance\database.sqlite
```

**Linux** :
```
~/.local/share/comptabilite-france/database.sqlite
```

## 🔧 Configuration

### Variables d'environnement (production)

En production, Electron configure automatiquement :

```javascript
// Backend
PORT=3001
NODE_ENV=production
DB_PATH=~/Documents/ComptabiliteFrance/database.sqlite

// Frontend
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### Modifier le port backend

Éditer `electron/main.js` :

```javascript
backendProcess = spawn(nodePath, [backendPath], {
  env: {
    PORT: '3001',  // <-- Changer ici
    // ...
  },
});
```

## 🐛 Debug

### Ouvrir les DevTools

- **macOS** : `Cmd + Option + I`
- **Windows/Linux** : `Ctrl + Shift + I`

Ou via le menu : `Affichage > Outils de développement`

### Logs en production

Les logs sont affichés dans la console Electron :

```bash
# macOS
~/Library/Logs/Comptabilite France/

# Windows
%APPDATA%\Comptabilite France\logs\

# Linux
~/.config/Comptabilite France/logs/
```

### Mode verbose

Lancer avec :

```bash
DEBUG=* electron .
```

## 🎨 Icônes

Les icônes se trouvent dans `assets/` :

- `icon.png` - Icône source (1024x1024)
- `icon.icns` - macOS
- `icon.ico` - Windows

Pour régénérer les icônes :

```bash
cd assets
./create-icon.sh
```

## 📝 Menu de l'application

Le menu inclut :

### Fichier
- Nouvelle entreprise (`Cmd/Ctrl+N`)
- Exporter FEC
- Quitter (`Cmd/Ctrl+Q`)

### Édition
- Annuler, Rétablir
- Couper, Copier, Coller
- Tout sélectionner

### Affichage
- Actualiser
- Outils de développement
- Zoom
- Plein écran

### Aide
- Documentation
- À propos

## 🔒 Sécurité

- `nodeIntegration: false` - Désactive l'accès Node.js depuis le renderer
- `contextIsolation: true` - Isole le contexte JavaScript
- `enableRemoteModule: false` - Désactive le module remote (déprécié)

Les liens externes s'ouvrent dans le navigateur système par défaut.

## 🚢 Distribution

### Signature de code

#### macOS (requis pour éviter "App is damaged")

1. Obtenir un certificat Apple Developer
2. Ajouter à `package.json` :

```json
"build": {
  "mac": {
    "identity": "Developer ID Application: Votre Nom (TEAM_ID)",
    "hardenedRuntime": true,
    "gatekeeperAssess": false,
    "entitlements": "build/entitlements.mac.plist",
    "entitlementsInherit": "build/entitlements.mac.plist"
  }
}
```

#### Windows (optionnel mais recommandé)

Utiliser un certificat de signature de code Windows.

### Auto-updater

Pour activer les mises à jour automatiques, voir :
- [electron-builder auto-updater](https://www.electron.build/auto-update)
- Intégrer avec GitHub Releases ou un serveur custom

## 📊 Taille de l'application

Estimation des tailles de build :

- **macOS** : ~150-200 MB (DMG compressé)
- **Windows** : ~120-180 MB (installeur)
- **Linux** : ~130-190 MB (AppImage)

Pour réduire la taille :
- Utiliser `asar: true` (par défaut)
- Exclure les `devDependencies`
- Optimiser les `node_modules`

## 🤝 Contribution

Voir `CONTRIBUTING.md` pour les guidelines de développement.

## 📄 Licence

PROPRIETARY - © Comptabilité France
