# Parcours Utilisateur - Modules

## Modules disponibles

1. **Module Auth** (auth-backend + auth-frontend)
2. **Module Gestion Entreprises** (gestion-entreprises-backend + gestion-entreprises-frontend)
3. **Module Config Backend** (config-backend + config-frontend)
4. **Module Installer Backend** (installer-backend) - macOS uniquement
5. **Module Dashboard Entreprise** (dashboard-entreprise) - Dashboard principal entreprise
6. **Module Saisie Écritures** (saisie-ecritures) - Saisie rapide d'écritures comptables
7. **Module Journaux** (journaux) - Gestion des journaux comptables (CRUD)
8. **Module Plan Comptable** (plan-comptable) - Consultation et édition du plan comptable
9. **Module Electron** (electron) - Application desktop (en cours)

## Flux de navigation entre modules

### 🌐 Version Web (Vercel + Backend Local via WebSocket)

```
INSTALLATION BACKEND (première fois uniquement)
│
0. Page Téléchargement (/telecharger)
   │ URL: https://compta-france.vercel.app/telecharger
   │ Module: installer-backend
   │
   │ Option 1 (Recommandée) : PKG Installer macOS
   │   → Télécharge ComptabiliteFrance-Installer.pkg (4.7 KB)
   │   → Double-clic sur le PKG
   │   → Suivre l'assistant d'installation macOS
   │   ⚠️ Problème : macOS Gatekeeper bloque (PKG non signé)
   │   → Workaround : Clic droit → Ouvrir (contourner Gatekeeper)
   │   → Nécessite certificat Apple Developer (99€/an) pour signature
   │
   │ Option 2 (Avancée) : Installation via Terminal
   │   curl -fsSL https://compta-france.vercel.app/api/install.sh | bash
   │   → Installe backend NestJS + SQLite en local
   │   → Configure démarrage automatique (LaunchAgent macOS)
   │   → Backend démarre sur http://localhost:3001
   │   → Crée dossiers dans ~/Documents/ComptabiliteFrance/
   │   → Crée base de données comptabilite.db
   │
   │ Option 3 (Avancée) : Téléchargement manuel
   │   → Télécharge backend.zip depuis Cloudflare R2 (82 MB)
   │   → Installation manuelle requise
   ↓

MODULE AUTH
│
1. Login Firebase (/login-firebase)
   │ URL: https://compta-france.vercel.app/login-firebase
   │ Module: auth-frontend
   │ Authentification avec Firebase Auth (email/password)
   ↓
2. Dashboard Firebase (/dashboard-firebase)
   │ URL: https://compta-france.vercel.app/dashboard-firebase
   │ Module: auth-frontend
   │ Affiche:
   │   - Informations utilisateur
   │   - Informations licence
   │   - Bouton "Gérer mes entreprises"
   │   - Bouton "Télécharger l'application"
   │   - Lien "Configurer le backend" (première utilisation)
   ↓
   │
   ├─→ MODULE CONFIG BACKEND (obligatoire première utilisation)
   │   │
   │   2a. Configuration Backend (/configurer-backend)
   │      │ URL: https://compta-france.vercel.app/configurer-backend
   │      │ Module: config-frontend (refonte complète)
   │      │ ✨ Nouvelle interface de configuration WebSocket
   │      │
   │      │ Étape 1 : Vérifier l'installation
   │      │   - Confirme que le backend local est installé
   │      │
   │      │ Étape 2 : Identifiants de connexion
   │      │   - Affiche automatiquement le Firebase UID
   │      │   - Génère automatiquement une MACHINE_KEY
   │      │   - Boutons "Copier" pour faciliter
   │      │   - Sauvegarde dans localStorage
   │      │
   │      │ Étape 3 : Configuration du LaunchAgent
   │      │   1. Arrêter le service:
   │      │      launchctl unload ~/Library/LaunchAgents/com.comptabilite.france.backend.plist
   │      │
   │      │   2. Éditer le fichier avec nano:
   │      │      nano ~/Library/LaunchAgents/com.comptabilite.france.backend.plist
   │      │
   │      │   3. Ajouter dans <key>EnvironmentVariables</key>:
   │      │      <key>CLOUD_API_URL</key>
   │      │      <string>https://marvelous-joy-production.up.railway.app/api</string>
   │      │      <key>USER_ID</key>
   │      │      <string>[Firebase UID]</string>
   │      │      <key>MACHINE_KEY</key>
   │      │      <string>[MACHINE_KEY générée]</string>
   │      │
   │      │   4. Redémarrer le service:
   │      │      launchctl load ~/Library/LaunchAgents/com.comptabilite.france.backend.plist
   │      │
   │      │   5. Vérifier la connexion:
   │      │      tail -f ~/Library/Logs/ComptabiliteFrance/backend.log
   │      │      ✅ Connecté au serveur Railway
   │      │
   │      │ Architecture expliquée:
   │      │   1. Backend local se connecte à Railway via WebSocket
   │      │   2. Railway route les requêtes du frontend vers backend local
   │      │   3. Données restent 100% locales (SQLite)
   │      │   4. Railway voit uniquement les commandes, pas les données
   │      ↓
   │      Retour au Dashboard
   │
   ↓

MODULE GESTION ENTREPRISES
│
3. Sélection Entreprise (/selection-entreprise)
   │ Module: gestion-entreprises-frontend
   │ Choix de l'entreprise et exercice comptable
   ↓

MODULE DASHBOARD ENTREPRISE
│
4. Dashboard Entreprise (/dashboard/[id])
   │ URL: /dashboard/3?exercice=2
   │ Module: dashboard-entreprise
   │ Affiche:
   │   - Informations entreprise (éditable)
   │   - Statistiques financières (Produits, Charges, Résultat)
   │   - Soldes Intermédiaires de Gestion (SIG complet)
   │   - Boutons d'accès rapide aux modules métier
   │   - Notes d'entreprise
   ↓
5. Modules métier (saisie, balance, grand-livre, etc)
   │ Les requêtes passent par Railway → WebSocket → Backend local
   │ Données 100% locales dans SQLite
```

### 💻 Version Desktop (Electron)

```
INSTALLATION (première fois uniquement)
│
0. Télécharger .app / .exe / .AppImage
   │ Depuis https://compta-france.vercel.app/telecharger
   │ Module: electron
   │ → Démarre automatiquement backend (port 3001)
   │ → Démarre automatiquement frontend (port 3000)
   ↓

MODULE AUTH
│
1. Login Firebase (page d'accueil Electron)
   │ Module: auth-frontend (local)
   │ Authentification avec Firebase Auth
   ↓
2. Dashboard Firebase
   │ Module: auth-frontend (local)
   │ Affiche:
   │   - Informations utilisateur
   │   - Informations licence
   │   - Bouton "Gérer mes entreprises"
   │   - Bouton "Configurer mon backend" (uniquement Electron)
   ↓
   │
   ├─→ MODULE CONFIG BACKEND (optionnel, première utilisation Electron)
   │   │
   │   3a. Configuration Backend (/configurer-backend)
   │      │ Module: config-frontend
   │      │ ⚠️ Page accessible UNIQUEMENT dans Electron
   │      │ Configuration automatique en 1 clic:
   │      │   - Affiche le Firebase UID de l'utilisateur
   │      │   - Vérifie le statut du backend (test/configuré)
   │      │   - Bouton "Configurer en 1 clic"
   │      │   - Met à jour USER_ID dans .env
   │      │   - Redémarre le backend automatiquement
   │      ↓
   │      Retour au Dashboard
   │
   ↓
MODULE GESTION ENTREPRISES
│
4. Sélection Entreprise (/selection-entreprise)
   │ Module: gestion-entreprises-frontend (local)
   │ Choix de l'entreprise et exercice comptable
   ↓
5. Modules métier (saisie, balance, grand-livre, etc)
```

## Règles d'accès

- **Obligatoire** : Authentification Firebase valide pour accéder aux modules
- **Point d'entrée unique** : `/login-firebase`
- Toutes les routes sauf `/login-firebase` sont protégées

## Architecture SaaS Hybride - Isolation Multi-Utilisateur

### Principe (Version Web)
Chaque utilisateur dispose de :
- Son propre backend local (SQLite sur son PC via installer-backend)
- Un `USER_ID` unique (son Firebase UID)
- Données 100% locales dans un fichier SQLite (chemin configurable dans le LaunchAgent)

### Fonctionnement (Version Web)
1. L'utilisateur installe le backend via `curl -fsSL https://compta-france.vercel.app/api/install.sh | bash`
2. Le backend démarre automatiquement sur `http://localhost:3001` (LaunchAgent macOS)
3. L'utilisateur se connecte sur https://compta-france.vercel.app avec Firebase
4. L'utilisateur va sur `/configurer-backend` pour configurer la connexion WebSocket
5. L'utilisateur édite le LaunchAgent pour ajouter `CLOUD_API_URL`, `USER_ID`, `MACHINE_KEY`
6. Le backend local se connecte à Railway via WebSocket
7. Railway route les requêtes du frontend Vercel vers le backend local de l'utilisateur
8. **Isolation garantie** :
   - Chaque utilisateur a son propre backend local (SQLite)
   - Railway route via `userId` unique (Firebase UID)
   - Données 100% locales, jamais envoyées sur Railway

### Principe (Version Desktop Electron)
Chaque utilisateur dispose de :
- Son propre backend local (SQLite embarqué dans l'app)
- Un `USER_ID` unique (son Firebase UID)
- Configuration via `/configurer-backend` (uniquement Electron)

### Fonctionnement (Version Desktop Electron)
1. L'utilisateur télécharge et lance l'app Electron
2. Le backend et frontend démarrent automatiquement
3. L'utilisateur configure son backend via `/configurer-backend` (première utilisation)
4. Le backend met à jour son `.env` avec le Firebase UID
5. **Isolation garantie** : Chaque utilisateur n'accède qu'à ses propres données

### Première utilisation
- **Version Web** : Installer le backend local (1 commande)
- **Version Desktop** : Configurer le backend (1 clic)
- Pas besoin de manipulation technique

## Implémentation de la protection

### Pages protégées
- `/dashboard-firebase` : Vérifie l'authentification Firebase
- `/configurer-backend` : Vérifie l'authentification Firebase (refonte complète - config WebSocket)
- `/selection-entreprise` : Accès direct aux données (simplifié)
- `/telecharger` : Page publique (pas de protection) - installation automatique mise en avant
- Toutes les pages de modules doivent implémenter la vérification d'authentification

### Code de protection type
```typescript
useEffect(() => {
  const unsubscribe = auth.onAuthStateChanged((user) => {
    if (!user) {
      router.push('/login-firebase');
    }
  });
  return () => unsubscribe();
}, [router]);
```

### Détection Electron
```typescript
const isElectron = typeof window !== 'undefined' &&
  (window.navigator.userAgent.includes('Electron') ||
   (window as any).electronAPI !== undefined);
```

## URLs importantes

### Frontend (Vercel)
- **App Web** : https://compta-france.vercel.app
- **Login** : https://compta-france.vercel.app/login-firebase
- **Dashboard** : https://compta-france.vercel.app/dashboard-firebase
- **Télécharger** : https://compta-france.vercel.app/telecharger
- **Configurer backend** : https://compta-france.vercel.app/configurer-backend
- **Script installation** : https://compta-france.vercel.app/api/install.sh

### Backend & Storage
- **Railway** : https://marvelous-joy-production.up.railway.app
- **WebSocket** : wss://marvelous-joy-production.up.railway.app/client
- **Backend zip (Cloudflare R2)** : https://pub-9e3d86a4776244b2a9dbc8478170a03f.r2.dev/backend.zip (82 MB)
- **PKG installer (Cloudflare R2)** : https://pub-9e3d86a4776244b2a9dbc8478170a03f.r2.dev/ComptabiliteFrance-Installer.pkg (4.7 KB - non signé)

### Repositories
- **GitHub** : https://github.com/alain2907/comptabilite-france
- **GitHub Releases** : https://github.com/alain2907/comptabilite-france/releases

## Commandes utiles

### Installation backend (macOS)
```bash
curl -fsSL https://compta-france.vercel.app/api/install.sh | bash
```

### Vérifier le backend
```bash
curl http://localhost:3001/api
```

### Voir les logs (macOS)
```bash
tail -f ~/Library/Logs/ComptabiliteFrance/backend.log
```

### Arrêter/Démarrer le backend (macOS)
```bash
# Arrêter
launchctl unload ~/Library/LaunchAgents/com.comptabilite.france.backend.plist

# Démarrer
launchctl load ~/Library/LaunchAgents/com.comptabilite.france.backend.plist
```
