# Architecture SaaS Hybride - Points Clés

## 🎯 Principe Fondamental

**Koyeb = Logique métier uniquement (0 données) + Proxy WebSocket**
**SQLite = Données comptables uniquement (toujours en local chez l'utilisateur)**

## 📊 Architecture Détaillée

### Version Web (Vercel + Backend Local via WebSocket)
```
Frontend (Vercel - https://compta-france.vercel.app)
    ↓ HTTPS API calls (mode proxy)
Koyeb (https://actual-mariya-comptabilite-68bab61c.koyeb.app)
    ↓ WebSocket relay
Backend Local (machine utilisateur - port 3001)
    ↓ SQLite local
Données comptables (~/Documents/ComptabiliteFrance/)
```

**Flux de données** :
1. Frontend Vercel envoie requête → Koyeb (`/proxy/entreprises?userId=xxx`)
2. Koyeb route via WebSocket → Backend local de l'utilisateur
3. Backend local exécute sur SQLite → Renvoie résultat via WebSocket
4. Koyeb retourne la réponse → Frontend Vercel

**Installation** :
```bash
curl -fsSL https://compta-france.vercel.app/api/install.sh | bash
```

**Alternative PKG (bloquée par macOS sans signature)** :
- URL : https://pub-9e3d86a4776244b2a9dbc8478170a03f.r2.dev/ComptabiliteFrance-Installer.pkg
- Poids : 4.7 KB
- Problème : macOS bloque les PKG non signés (nécessite certificat Apple Developer 99€/an)
- Workaround : Clic droit → Ouvrir (contourner Gatekeeper)

### Version Desktop (Electron) - TODO
```
Electron App (.app / .exe / .AppImage)
    ↓ Démarre automatiquement
Backend Local (port 3001) + Frontend Local (port 3000)
    ↓ SQLite local
Données comptables (~/Documents/ComptabiliteFrance/)
```

**Téléchargement** : https://compta-france.vercel.app/telecharger

## 🔒 Principe de Privacy-First

- **Données comptables** : JAMAIS sur Koyeb, TOUJOURS en local sur la machine de l'utilisateur
- **Koyeb** : Authentification Firebase + Proxy WebSocket uniquement (logique métier)
- **SQLite** : Base de données locale sur chaque machine utilisateur
- **Multi-utilisateur** : Chaque Firebase UID a son propre backend local isolé
- **WebSocket** : Koyeb route les requêtes vers le bon backend via `userId`

## 🚀 Installation & Démarrage

### Version Web (Backend Local)

**Étape 1 : Installation du backend**
```bash
curl -fsSL https://compta-france.vercel.app/api/install.sh | bash
```

**Ce qui est installé** :
- Backend NestJS dans `~/Library/Application Support/ComptabiliteFrance/`
- Base SQLite vide dans `~/Documents/ComptabiliteFrance/comptabilite.db` (⚠️ à remplacer par votre vraie base)
- LaunchAgent pour démarrage automatique
- Backend démarre sur `http://localhost:3001`

**⚠️ Configuration WebSocket requise** :
Après installation, le backend a besoin de ces variables pour se connecter à Koyeb :
- `CLOUD_API_URL` : https://actual-mariya-comptabilite-68bab61c.koyeb.app/api
- `USER_ID` : Firebase UID de l'utilisateur
- `MACHINE_KEY` : Clé unique de la machine

**Étape 2 : Configuration post-installation**
1. Aller sur https://compta-france.vercel.app
2. Se connecter avec Firebase (email/password)
3. Aller sur `/configurer-backend` pour configurer la connexion WebSocket
4. La page affiche automatiquement :
   - Votre Firebase UID (copier avec bouton)
   - Une MACHINE_KEY générée automatiquement (sauvegardée dans localStorage)
5. Suivre les instructions étape par étape pour éditer le LaunchAgent :
   - Arrêter le service : `launchctl unload ~/Library/LaunchAgents/com.comptabilite.france.backend.plist`
   - Éditer le fichier : `nano ~/Library/LaunchAgents/com.comptabilite.france.backend.plist`
   - Ajouter les 3 variables dans `<key>EnvironmentVariables</key>` :
     - `CLOUD_API_URL` → https://actual-mariya-comptabilite-68bab61c.koyeb.app/api
     - `USER_ID` → Firebase UID copié
     - `MACHINE_KEY` → Clé générée
   - Redémarrer : `launchctl load ~/Library/LaunchAgents/com.comptabilite.france.backend.plist`
   - Vérifier les logs : `tail -f ~/Library/Logs/ComptabiliteFrance/backend.log`
6. Voir dans les logs : "✅ Connecté au serveur Koyeb"
7. Commencer à utiliser l'application (données 100% locales)

**Dossiers créés** :
- `~/Library/Application Support/ComptabiliteFrance/` - Backend NestJS
- `~/Documents/ComptabiliteFrance/` - Données SQLite + exports/uploads/backups
- `~/Library/Logs/ComptabiliteFrance/` - Logs

### Version Desktop (Electron) - TODO
1. Télécharger `.app` / `.exe` / `.AppImage`
2. Lancer l'application
3. Le backend démarre **automatiquement** (port 3001)
4. Le frontend démarre **automatiquement** (port 3000)
5. **Aucune action manuelle requise**

## 📦 Distribution

### Version Web
- **Frontend** : https://compta-france.vercel.app (Vercel auto-deploy)
- **Script d'installation** : https://compta-france.vercel.app/api/install.sh
- **Backend package** : https://pub-9e3d86a4776244b2a9dbc8478170a03f.r2.dev/backend.zip (Cloudflare R2 - 82 MB)
- **Railway** : https://marvelous-joy-production.up.railway.app

### Version Desktop (TODO)
- **GitHub Releases** : https://github.com/alain2907/comptabilite-france/releases
- Fichiers : `Comptabilite-France-mac.zip`, `Comptabilite-France-Setup.exe`, `Comptabilite-France.AppImage`

## 🛠️ Modules

### Module `installer-backend` (✅ Opérationnel)
- **Emplacement** : `modules/installer-backend/`
- **Fichiers** :
  - `install-mac.sh` (script d'installation macOS)
  - `backend.zip` (82 MB - hébergé sur Cloudflare R2)
  - `ComptabiliteFrance-Installer.pkg` (4.7 KB - PKG macOS non signé)
- **Fonction** : Installe backend NestJS + SQLite + LaunchAgent
- **Distribution** : Via Vercel API route `/api/install.sh` (curl recommandé)
- **URL backend.zip** : https://pub-9e3d86a4776244b2a9dbc8478170a03f.r2.dev/backend.zip
- **URL PKG** : https://pub-9e3d86a4776244b2a9dbc8478170a03f.r2.dev/ComptabiliteFrance-Installer.pkg
- **⚠️ PKG bloqué** : macOS Gatekeeper bloque les PKG non signés (nécessite Apple Developer Certificate)

### Module `websocket-client` (✅ Opérationnel)
- **Emplacement** : `comptabilite-france/backend/src/websocket-client/`
- **Fichier** : `websocket-client.service.ts`
- **Fonction** : Client WebSocket qui connecte le backend local à Railway
- **Connexion** : Socket.IO vers `https://marvelous-joy-production.up.railway.app/client`
- **Commandes supportées** :
  - `entreprises:list`, `entreprises:get`, `entreprises:create`
  - `exercices:list`
  - `ecritures:list`, `ecritures:create`
  - `comptes:list`, `comptes:search`
  - `etats:balance`, `etats:grand-livre`

### Module `electron` (⏳ En cours)
- **Emplacement** : `modules/electron/`
- **Fonction** : Application Electron avec backend embarqué
- **TODO** : Packaging `.app` / `.exe` / `.AppImage`

### Module `config-backend` (✅ Opérationnel)
- **Emplacement** : `modules/config-backend/`
- **Fonction** : Configuration Firebase UID → Backend URL + WebSocket

### Module `config-frontend` (✅ Opérationnel)
- **Emplacement** : `modules/config-frontend/`
- **Fonction** : UI pour configurer le backend et la connexion WebSocket depuis le frontend

### Module `dashboard-entreprise` (✅ Opérationnel)
- **Emplacement** : `modules/dashboard-entreprise/`
- **Page** : `/dashboard/[id]?exercice=[exerciceId]`
- **Fonction** : Dashboard principal après sélection entreprise + exercice
- **Affichage** :
  - Informations entreprise (éditable)
  - Statistiques financières (Produits, Charges, Résultat)
  - Soldes Intermédiaires de Gestion (SIG complet)
  - Boutons d'accès rapide : Saisie, Balance, Grand-livre, Écritures
  - Notes d'entreprise

### Module `saisie-ecritures` (✅ Opérationnel)
- **Emplacement** : `modules/saisie-ecritures/`
- **Page** : `/saisie`
- **Fonction** : Saisie rapide d'écritures comptables au kilomètre
- **Fonctionnalités** :
  - Auto-complétion des comptes (plan comptable français)
  - Détection automatique de TVA (20%, 10%, 5.5%, 2.1%)
  - Génération automatique des lignes de TVA
  - Navigation clavier optimisée (Enter, Ctrl+S, Tab)
  - Auto-save et brouillons
  - Validation temps réel (Débit = Crédit)
  - Numérotation automatique des pièces

### Module `journaux` (✅ Opérationnel)
- **Emplacement** : `modules/journaux/`
- **Pages** :
  - `/journaux` - Liste des journaux
  - `/journaux/nouveau` - Création de journal
  - `/journaux/[id]` - Édition de journal
- **Fonction** : Gestion CRUD des journaux comptables
- **Fonctionnalités** :
  - Création de journaux (AC, VE, BQ, CA, OD...)
  - Modification code/libellé
  - Activation/désactivation
  - Suppression avec confirmation
  - Tableau avec tri et statuts

### Module `plan-comptable` (✅ Opérationnel)
- **Emplacement** : `modules/plan-comptable/`
- **Page** : `/plan-comptable`
- **Fonction** : Consultation et édition du plan comptable de l'entreprise
- **Fonctionnalités** :
  - Affichage de tous les comptes (PCG français - 8 classes)
  - Recherche textuelle (numéro + libellé)
  - Filtre par classe comptable (1-8)
  - Édition en ligne : libellé, taux TVA, comptes charge/TVA
  - Configuration TVA automatique pour saisie
  - Navigation vers détail compte (grand-livre)
  - Statistiques (nombre de comptes)

## ⚠️ Important

### Configuration WebSocket
- Le backend local **doit être configuré** après installation avec :
  - `CLOUD_API_URL` (Railway)
  - `USER_ID` (Firebase UID)
  - `MACHINE_KEY` (clé unique)
- Sans ces variables, le backend démarre mais **ne se connecte pas à Railway**
- La configuration se fait via `/configurer-backend` après le premier login Firebase

### Pages

#### `/telecharger` (✅ Opérationnel)
- Accessible sans authentification
- **Option 1 (recommandée)** : PKG installer macOS (4.7 KB) - Bloqué par Gatekeeper (non signé)
- **Option 2 (avancée)** : curl command → Installation automatique via Terminal
- **Option 3 (avancée)** : backend.zip 82 MB → Installation manuelle
- Téléchargement depuis Cloudflare R2 (pas de compte GitHub requis)
- **Problème** : PKG nécessite clic droit → Ouvrir (contourner Gatekeeper) OU certificat Apple Developer

#### `/configurer-backend` (✅ Opérationnel - Refonte complète)
- Configuration post-installation du backend local
- Affiche automatiquement le Firebase UID de l'utilisateur
- Génère et sauvegarde une MACHINE_KEY unique (localStorage)
- Boutons copier pour faciliter la configuration
- Instructions complètes étape par étape avec commandes Terminal
- Explications du fonctionnement WebSocket Railway
- Guide pour éditer le LaunchAgent manuellement

#### `/dashboard-firebase` (✅ Opérationnel)
- Dashboard principal après connexion Firebase
- Accès aux fonctionnalités comptables
- Lien vers `/configurer-backend` pour la première utilisation

### Données
- Les données SQLite sont **toujours locales**, jamais envoyées sur Koyeb
- Le backend écoute uniquement sur `localhost:3001` (pas d'accès réseau externe)
- Koyeb voit uniquement les commandes et résultats (pas les données brutes)

## 🔗 URLs

### Frontend (Vercel)
- **App Web** : https://compta-france.vercel.app
- **Login Firebase** : https://compta-france.vercel.app/login-firebase
- **Dashboard** : https://compta-france.vercel.app/dashboard-firebase
- **Télécharger** : https://compta-france.vercel.app/telecharger
- **Configurer backend** : https://compta-france.vercel.app/configurer-backend
- **Script install API** : https://compta-france.vercel.app/api/install.sh

### Backend & Storage
- **Koyeb** : https://actual-mariya-comptabilite-68bab61c.koyeb.app
- **Koyeb WebSocket** : wss://actual-mariya-comptabilite-68bab61c.koyeb.app/client
- **Backend zip (Cloudflare R2)** : https://pub-9e3d86a4776244b2a9dbc8478170a03f.r2.dev/backend.zip (82 MB)
- **PKG installer (Cloudflare R2)** : https://pub-9e3d86a4776244b2a9dbc8478170a03f.r2.dev/ComptabiliteFrance-Installer.pkg (4.7 KB - non signé)

### Repositories
- **GitHub** : https://github.com/alain2907/comptabilite-france
- **GitHub Releases** : https://github.com/alain2907/comptabilite-france/releases

## 🔧 Variables d'environnement

### Frontend (Vercel)
```
NEXT_PUBLIC_API_MODE=proxy
NEXT_PUBLIC_CLOUD_API_URL=https://actual-mariya-comptabilite-68bab61c.koyeb.app/api
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyDLo9WiL2rZPgKY3l_1QsUxue4nuVX2o7s
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=compta-3008.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=compta-3008
```

### Backend local (à configurer après installation)
```
NODE_ENV=production
PORT=3001
DB_PATH=/Users/alainnataf/Dropbox/LOGICIEL COMPTA/comptabilite-france/backend/data/comptabilite.sqlite
CLOUD_API_URL=https://actual-mariya-comptabilite-68bab61c.koyeb.app/api
USER_ID=<Firebase UID de l'utilisateur>
MACHINE_KEY=<Clé unique générée>
```

**⚠️ Important** :
- Utiliser le chemin **absolu** vers `comptabilite.sqlite` (la base de production avec toutes les données)
- Ne PAS utiliser `~/Documents/ComptabiliteFrance/comptabilite.db` (base vide de test)
