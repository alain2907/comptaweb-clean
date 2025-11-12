# Module Electron - Application Desktop

Module pour transformer l'application web en application desktop native (macOS, Windows, Linux).

## 📦 Fonctionnalités

- ✅ Démarrage automatique du backend local (port 3001)
- ✅ Démarrage automatique du frontend Next.js (port 3000)
- ✅ Fenêtre native avec menu personnalisé
- ✅ Base de données SQLite locale dans `~/Documents/ComptabiliteFrance/`
- ✅ Connexion WebSocket automatique à Railway
- ✅ Packaging pour distribution (.app, .exe, .AppImage)

## 🚀 Installation

### Dans votre projet

1. Copier le dossier `electron/` à la racine du projet
2. Copier le dossier `assets/` avec les icônes
3. Ajouter les scripts dans `package.json` :

```json
{
  "name": "comptabilite-france",
  "version": "1.0.0",
  "main": "electron/main.js",
  "scripts": {
    "dev": "concurrently \"npm run dev:backend\" \"npm run dev:next\" \"wait-on http://localhost:3001 http://localhost:3000 && electron .\"",
    "dev:backend": "cd backend && npm run start:dev",
    "dev:next": "cd frontend && npm run dev",
    "build": "npm run build:backend && npm run build:next && npm run build:electron",
    "build:backend": "cd backend && npm run build",
    "build:next": "cd frontend && npm run build",
    "build:electron": "electron-builder",
    "package:mac": "electron-builder --mac",
    "package:win": "electron-builder --win",
    "package:linux": "electron-builder --linux"
  },
  "dependencies": {
    "electron-is-dev": "^2.0.0"
  },
  "devDependencies": {
    "concurrently": "^8.2.2",
    "electron": "^28.0.0",
    "electron-builder": "^24.9.1",
    "wait-on": "^7.2.0"
  },
  "build": {
    "appId": "com.comptabilite.france",
    "productName": "Comptabilite France",
    "directories": {
      "output": "dist-electron"
    },
    "files": [
      "electron/**/*",
      "backend/dist/**/*",
      "backend/node_modules/**/*",
      "frontend/.next/**/*",
      "frontend/node_modules/**/*",
      "frontend/package.json",
      "package.json"
    ],
    "extraResources": [
      {
        "from": "backend/dist",
        "to": "backend"
      },
      {
        "from": "backend/node_modules",
        "to": "backend/node_modules"
      },
      {
        "from": "frontend/.next",
        "to": "frontend/.next"
      },
      {
        "from": "frontend/node_modules",
        "to": "frontend/node_modules"
      },
      {
        "from": "frontend/package.json",
        "to": "frontend/package.json"
      }
    ],
    "mac": {
      "category": "public.app-category.finance",
      "icon": "assets/icon.icns",
      "target": ["dmg", "zip"]
    },
    "win": {
      "icon": "assets/icon.ico",
      "target": ["nsis", "portable"]
    },
    "linux": {
      "icon": "assets/icon.png",
      "target": ["AppImage", "deb"],
      "category": "Office"
    }
  }
}
```

## 📖 Architecture

### Fichier principal : `electron/main.js`

```javascript
// Démarre automatiquement le backend local
function startBackend() {
  // En dev: npm run start:dev depuis ./backend
  // En prod: node main.js depuis les fichiers embarqués
}

// Démarre automatiquement le frontend Next.js
function startFrontend() {
  // En dev: npm run dev depuis ./frontend
  // En prod: npx next start depuis les fichiers embarqués
}

// Crée la fenêtre Electron
function createWindow() {
  // Charge http://localhost:3000
  // Attend que le serveur Next.js soit prêt
}
```

### Variables d'environnement (automatiques)

```bash
# Backend
PORT=3001
NODE_ENV=production
DB_PATH=~/Documents/ComptabiliteFrance/database.sqlite

# Frontend
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## 🎯 Utilisation

### Mode développement

```bash
npm run dev
```

Electron démarre automatiquement :
- Backend sur http://localhost:3001
- Frontend sur http://localhost:3000
- Fenêtre de l'application

### Mode production

1. **Builder** :
```bash
npm run build
```

2. **Packager pour votre OS** :
```bash
# macOS
npm run package:mac

# Windows
npm run package:win

# Linux
npm run package:linux
```

3. **Distribuer** :
Le fichier `.app` / `.exe` / `.AppImage` est dans `dist-electron/`

## 💾 Données utilisateur

La base SQLite est créée automatiquement dans :

- **macOS** : `~/Documents/ComptabiliteFrance/database.sqlite`
- **Windows** : `%USERPROFILE%\Documents\ComptabiliteFrance\database.sqlite`
- **Linux** : `~/.local/share/comptabilite-france/database.sqlite`

## 🔧 Personnalisation

### Changer le port backend

Dans `electron/main.js` :

```javascript
env: {
  PORT: '3001', // <-- Modifier ici
  // ...
}
```

### Menu de l'application

Le menu est défini dans `electron/main.js` (lignes 69-141) :

- Fichier : Nouvelle entreprise, Exporter FEC, Quitter
- Édition : Annuler, Copier/Coller
- Affichage : DevTools, Zoom, Plein écran
- Aide : Documentation, À propos

## 🎨 Icônes

Placez vos icônes dans `assets/` :
- `icon.png` (1024x1024) - Source
- `icon.icns` - macOS
- `icon.ico` - Windows

## 🔒 Sécurité

- `nodeIntegration: false` - Pas d'accès Node.js depuis le renderer
- `contextIsolation: true` - Isolation du contexte JavaScript
- Les liens externes s'ouvrent dans le navigateur système

## 📝 Notes importantes

### Pour l'utilisateur final

L'utilisateur (comptable) n'a **AUCUNE action manuelle** à faire :
- ✅ Double-clic sur l'icône
- ✅ Tout démarre automatiquement
- ✅ Aucune connaissance technique requise

### Architecture Privacy-First

- **Données SQLite** : Toujours en local sur la machine de l'utilisateur
- **Railway** : Logique métier uniquement (0 données comptables stockées)
- Les données ne quittent jamais la machine de l'utilisateur

## 🐛 Debug

### DevTools

- **macOS** : `Cmd + Option + I`
- **Windows/Linux** : `Ctrl + Shift + I`

### Logs backend

Visibles dans la console Electron en mode développement.

## 📚 Références

- [Electron Documentation](https://www.electronjs.org/docs)
- [electron-builder](https://www.electron.build/)
- [Next.js with Electron](https://nextjs.org/docs)

## 🤝 Contribution

Ce module fait partie de l'architecture SaaS Hybride de Comptabilité France.

Voir `PARCOURS-UTILISATEUR.md` pour comprendre l'architecture complète.
