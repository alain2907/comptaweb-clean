# Architecture SaaS Hybride - Points Clés

## 🎯 Principe Fondamental

**Railway = Logique métier uniquement (0 données)**
**SQLite = Données comptables uniquement (toujours en local chez l'utilisateur)**

## 📊 Architecture Détaillée

### Version Web (Vercel + Backend Local)
```
Frontend (Vercel - https://compta-france.vercel.app)
    ↓ API calls
Backend Local (machine utilisateur - port 3001)
    ↓ SQLite local
Données comptables (~/Documents/ComptabiliteFrance/)
```

**Installation** :
```bash
curl -fsSL https://compta-france.vercel.app/api/install.sh | bash
```

### Version Desktop (Electron)
```
Electron App (.app / .exe / .AppImage)
    ↓ Démarre automatiquement
Backend Local (port 3001) + Frontend Local (port 3000)
    ↓ SQLite local
Données comptables (~/Documents/ComptabiliteFrance/)
```

**Téléchargement** : https://compta-france.vercel.app/telecharger

## 🔒 Principe de Privacy-First

- **Données comptables** : JAMAIS sur Railway, TOUJOURS en local sur la machine de l'utilisateur
- **Railway** : Authentification Firebase, WebSocket, logique métier partagée (futur)
- **SQLite** : Base de données locale sur chaque machine utilisateur
- **Multi-utilisateur** : Chaque Firebase UID a son propre backend local isolé

## 🚀 Installation & Démarrage

### Version Web (Backend Local)
1. Installer le backend local : `curl -fsSL https://compta-france.vercel.app/api/install.sh | bash`
2. Le backend démarre automatiquement (LaunchAgent macOS)
3. Aller sur https://compta-france.vercel.app
4. Se connecter avec Firebase
5. L'app se connecte automatiquement à http://localhost:3001

**Dossiers créés** :
- `~/Library/Application Support/ComptabiliteFrance/` - Backend NestJS
- `~/Documents/ComptabiliteFrance/` - Données SQLite + exports/uploads/backups
- `~/Library/Logs/ComptabiliteFrance/` - Logs

### Version Desktop (Electron)
1. Télécharger `.app` / `.exe` / `.AppImage`
2. Lancer l'application
3. Le backend démarre **automatiquement** (port 3001)
4. Le frontend démarre **automatiquement** (port 3000)
5. **Aucune action manuelle requise**

## 📦 Distribution

### Version Web
- **Frontend** : https://compta-france.vercel.app (déployé automatiquement via Vercel)
- **Script d'installation** : https://compta-france.vercel.app/api/install.sh
- **Backend package** : https://github.com/alain2907/comptabilite-france/releases/tag/v1.0.0-installer

### Version Desktop (TODO)
- **GitHub Releases** : https://github.com/alain2907/comptabilite-france/releases
- Fichiers : `Comptabilite-France-mac.zip`, `Comptabilite-France-Setup.exe`, `Comptabilite-France.AppImage`

## 🛠️ Modules

### Module `installer-backend` (✅ Opérationnel)
- **Emplacement** : `modules/installer-backend/`
- **Script** : `install-mac.sh` (macOS uniquement pour l'instant)
- **Fonction** : Installe backend NestJS + SQLite + LaunchAgent
- **Distribution** : Via Vercel API route `/api/install.sh`
- **GitHub Release** : v1.0.0-installer avec `backend.zip` (82 MB)

### Module `electron` (⏳ En cours)
- **Emplacement** : `modules/electron/`
- **Fonction** : Application Electron avec backend embarqué
- **TODO** : Packaging `.app` / `.exe` / `.AppImage`

### Module `config-backend` (✅ Opérationnel)
- **Emplacement** : `modules/config-backend/`
- **Fonction** : Configuration Firebase UID → Backend URL

### Module `config-frontend` (✅ Opérationnel)
- **Emplacement** : `modules/config-frontend/`
- **Fonction** : UI pour configurer le backend depuis le frontend

## ⚠️ Important

- La page `/configurer-backend` est **uniquement pour Electron** (application desktop)
- Sur la version web (Vercel), elle affiche un message "Application Desktop Requise"
- Les données SQLite sont **toujours locales**, jamais envoyées sur le cloud
- Le backend écoute uniquement sur `localhost` (pas d'accès réseau externe)

## 🔗 URLs

- **App Web** : https://compta-france.vercel.app
- **Script install** : https://compta-france.vercel.app/api/install.sh
- **Page téléchargement** : https://compta-france.vercel.app/telecharger
- **GitHub** : https://github.com/alain2907/comptabilite-france
- **Release installer** : https://github.com/alain2907/comptabilite-france/releases/tag/v1.0.0-installer
