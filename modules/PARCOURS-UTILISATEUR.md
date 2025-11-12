# Parcours Utilisateur - Modules

## Modules disponibles

1. **Module Auth** (auth-backend + auth-frontend)
2. **Module Gestion Entreprises** (gestion-entreprises-backend + gestion-entreprises-frontend)
3. **Module Config Backend** (config-backend + config-frontend)
4. **Module Installer Backend** (installer-backend) - macOS uniquement
5. **Module Electron** (electron) - Application desktop (en cours)

## Flux de navigation entre modules

### 🌐 Version Web (Vercel + Backend Local)

```
INSTALLATION BACKEND (première fois uniquement)
│
0. Page Téléchargement (/telecharger)
   │ Installation en 1 commande:
   │ curl -fsSL https://compta-france.vercel.app/api/install.sh | bash
   │ Module: installer-backend
   │ → Installe backend NestJS + SQLite en local
   │ → Configure démarrage automatique (LaunchAgent macOS)
   │ → Crée dossiers dans ~/Documents/ComptabiliteFrance/
   ↓

MODULE AUTH
│
1. Login Firebase (/login-firebase)
   │ Module: auth-frontend
   │ Authentification avec Firebase Auth
   ↓
2. Dashboard Firebase (/dashboard-firebase)
   │ Module: auth-frontend
   │ Affiche:
   │   - Informations utilisateur
   │   - Informations licence
   │   - Bouton "Gérer mes entreprises"
   │   - Bouton "Télécharger l'application"
   ↓

MODULE GESTION ENTREPRISES
│
3. Sélection Entreprise (/selection-entreprise)
   │ Module: gestion-entreprises-frontend
   │ Choix de l'entreprise et exercice comptable
   ↓
4. Modules métier (saisie, balance, grand-livre, etc)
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
- Données 100% locales dans `~/Documents/ComptabiliteFrance/`

### Fonctionnement (Version Web)
1. L'utilisateur installe le backend via `curl -fsSL https://compta-france.vercel.app/api/install.sh | bash`
2. Le backend démarre automatiquement (LaunchAgent macOS)
3. L'utilisateur se connecte sur https://compta-france.vercel.app
4. Le frontend se connecte à `http://localhost:3001`
5. **Isolation garantie** : Chaque utilisateur n'accède qu'à ses propres données (SQLite local)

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
- `/configurer-backend` : Vérifie l'authentification Firebase + détection Electron
- `/selection-entreprise` : Accès direct aux données (simplifié)
- `/telecharger` : Page publique (pas de protection)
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

- **App Web** : https://compta-france.vercel.app
- **Script installation** : https://compta-france.vercel.app/api/install.sh
- **Page téléchargement** : https://compta-france.vercel.app/telecharger
- **GitHub Releases** : https://github.com/alain2907/comptabilite-france/releases
- **Release installer** : https://github.com/alain2907/comptabilite-france/releases/tag/v1.0.0-installer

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
