# 🚀 Déploiement Production - Guide Complet

## ✅ Prérequis

Les repos sont déjà sur GitHub :
- Frontend : https://github.com/alain2907/lc-auth-frontend
- Backend : https://github.com/alain2907/lc-auth-backend

---

## 🔥 Étape 1 : Firebase (10 min)

### 1.1 Créer le projet

1. Aller sur https://console.firebase.google.com/
2. **"Ajouter un projet"**
3. Nom : `lc-auth-prod` (ou autre)
4. Google Analytics : **Désactiver** (optionnel)
5. **"Créer le projet"** → Attendre ~30s

### 1.2 Activer Email/Password

1. Menu gauche : **Authentication**
2. **"Commencer"**
3. Onglet **"Sign-in method"**
4. **Email/Password** → Cliquer dessus
5. Toggle **"Activer"** → **Enregistrer**

### 1.3 Récupérer les clés Frontend

1. Cliquer sur l'icône **Paramètres** (⚙️) → **Paramètres du projet**
2. Scroller vers le bas → Section **"Vos applications"**
3. Cliquer sur l'icône **Web** (`</>`)
4. **Nom de l'application** : `lc-auth-frontend`
5. ❌ Ne PAS cocher "Configurer aussi Firebase Hosting"
6. **"Enregistrer l'application"**

Tu verras un bloc de code :
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "lc-auth-prod-xxxxx.firebaseapp.com",
  projectId: "lc-auth-prod-xxxxx",
  storageBucket: "...",
  messagingSenderId: "...",
  appId: "..."
};
```

**📝 NOTER CES 3 VALEURS** :
```
apiKey: AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXX
authDomain: lc-auth-prod-xxxxx.firebaseapp.com
projectId: lc-auth-prod-xxxxx
```

### 1.4 Récupérer les clés Backend (Service Account)

1. Toujours dans **Paramètres du projet**
2. Onglet **"Comptes de service"**
3. **"Générer une nouvelle clé privée"**
4. Confirmer → Un fichier JSON est téléchargé (ex: `lc-auth-prod-xxxxx-firebase-adminsdk-xxxxx.json`)

**📝 Ouvrir ce fichier JSON et NOTER CES 3 VALEURS** :
```json
{
  "project_id": "lc-auth-prod-xxxxx",
  "private_key": "-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQC...\n-----END PRIVATE KEY-----\n",
  "client_email": "firebase-adminsdk-abc12@lc-auth-prod-xxxxx.iam.gserviceaccount.com"
}
```

⚠️ **IMPORTANT** : Garde ce fichier JSON en sécurité, tu en auras besoin.

---

## 🚂 Étape 2 : Railway Backend (10 min)

### 2.1 Créer le service

1. Aller sur https://railway.app/new
2. Cliquer **"Deploy from GitHub repo"**
3. Si première fois : **"Login with GitHub"** → Autoriser Railway
4. Sélectionner **`alain2907/lc-auth-backend`**
5. Railway détecte NestJS automatiquement
6. **"Deploy Now"** (ou "Add variables" si proposé)

### 2.2 Ajouter PostgreSQL

**Option A : Utiliser une DB existante**

Si tu as déjà un service PostgreSQL sur Railway (pour le backend principal) :
1. Clique sur le service PostgreSQL existant
2. Onglet **"Variables"**
3. **Copier la valeur de `DATABASE_URL`**
4. Passe à 2.3

**Option B : Créer une nouvelle DB**

1. Dans le même projet Railway, cliquer **"+ New"**
2. **"Database"** → **"Add PostgreSQL"**
3. Attendre la création (~1 min)
4. Cliquer sur le service **PostgreSQL**
5. Onglet **"Variables"** → **Copier `DATABASE_URL`**

### 2.3 Configurer les variables d'environnement

1. Cliquer sur le service **lc-auth-backend**
2. Onglet **"Variables"**
3. Cliquer **"+ New Variable"** et ajouter **UNE PAR UNE** :

**Variable 1 : NODE_ENV**
```
NODE_ENV
production
```

**Variable 2 : DATABASE_URL**
```
DATABASE_URL
<COLLER_LA_VALEUR_COPIÉE_DEPUIS_POSTGRESQL>
```
Exemple : `postgresql://postgres:password@postgres.railway.internal:5432/railway`

**Variable 3 : FIREBASE_PROJECT_ID**
```
FIREBASE_PROJECT_ID
lc-auth-prod-xxxxx
```
(Remplacer par la valeur notée à l'étape 1.4)

**Variable 4 : FIREBASE_CLIENT_EMAIL**
```
FIREBASE_CLIENT_EMAIL
firebase-adminsdk-abc12@lc-auth-prod-xxxxx.iam.gserviceaccount.com
```
(Remplacer par la valeur du JSON)

**Variable 5 : FIREBASE_PRIVATE_KEY**
```
FIREBASE_PRIVATE_KEY
-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQC...\n-----END PRIVATE KEY-----\n
```

⚠️ **TRÈS IMPORTANT** :
- Copier **EXACTEMENT** la valeur `private_key` du JSON
- **GARDER les `\n`** (ne pas les remplacer par de vrais retours à la ligne)
- Entourer de guillemets si Railway le demande : `"-----BEGIN...-----\n"`

**Variable 6 : CORS_ORIGINS**
```
CORS_ORIGINS
["http://localhost:3000"]
```
(On mettra l'URL Vercel après)

4. Cliquer **"Deploy"** (si pas déjà fait)

### 2.4 Générer l'URL publique

1. Onglet **"Settings"**
2. Section **"Networking"**
3. **"Generate Domain"**
4. Attendre ~10s → Une URL apparaît

**📝 NOTER L'URL** : `https://lc-auth-backend-production-abc1234.up.railway.app`

### 2.5 Vérifier les logs

1. Onglet **"Deployments"**
2. Cliquer sur le dernier déploiement
3. **"View Logs"**

Tu dois voir :
```
✅ Firebase Admin SDK initialized
🚀 lc-auth-backend running on http://0.0.0.0:3005
📡 CORS origins: ["http://localhost:3000"]
```

Si erreur → Vérifier `FIREBASE_PRIVATE_KEY` (problème le plus fréquent).

---

## ▲ Étape 3 : Vercel Frontend (10 min)

### 3.1 Créer le projet

1. Aller sur https://vercel.com/new
2. **"Import Git Repository"**
3. Si première fois : **"Login with GitHub"** → Autoriser Vercel
4. Chercher et sélectionner **`alain2907/lc-auth-frontend`**
5. **"Import"**

### 3.2 Configurer le projet

1. **Project Name** : `lc-auth-frontend` (ou laisser par défaut)
2. **Framework Preset** : Next.js (auto-détecté)
3. **Root Directory** : `./` (laisser par défaut)
4. **Build Command** : `npm run build` (laisser par défaut)
5. **Output Directory** : `.next` (laisser par défaut)

### 3.3 Ajouter les variables d'environnement

**AVANT de déployer**, cliquer sur **"Environment Variables"** et ajouter :

**Variable 1**
```
Name: NEXT_PUBLIC_API_MODE
Value: proxy
```

**Variable 2**
```
Name: NEXT_PUBLIC_CLOUD_API_URL
Value: https://lc-auth-backend-production-abc1234.up.railway.app/api
```
(Remplacer par l'URL Railway notée à l'étape 2.4, **ajouter `/api` à la fin**)

**Variable 3**
```
Name: NEXT_PUBLIC_FIREBASE_API_KEY
Value: AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXX
```
(Remplacer par la valeur notée à l'étape 1.3)

**Variable 4**
```
Name: NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
Value: lc-auth-prod-xxxxx.firebaseapp.com
```
(Remplacer par la valeur notée à l'étape 1.3)

**Variable 5**
```
Name: NEXT_PUBLIC_FIREBASE_PROJECT_ID
Value: lc-auth-prod-xxxxx
```
(Remplacer par la valeur notée à l'étape 1.3)

### 3.4 Déployer

1. Cliquer **"Deploy"**
2. Attendre 2-3 minutes (build + déploiement)
3. Une fois terminé, cliquer sur **"Visit"** ou copier l'URL

**📝 NOTER L'URL** : `https://lc-auth-frontend.vercel.app` (ou avec un hash)

---

## 🔧 Étape 4 : Mettre à jour CORS (2 min)

### 4.1 Retourner sur Railway

1. https://railway.app → Ton projet
2. Cliquer sur le service **lc-auth-backend**
3. Onglet **"Variables"**
4. Cliquer sur **`CORS_ORIGINS`**
5. **Modifier la valeur** :

```json
["http://localhost:3000","https://lc-auth-frontend.vercel.app"]
```

**⚠️ Remplacer** `lc-auth-frontend.vercel.app` par l'URL **exacte** notée à l'étape 3.4 (sans le `https://`)

Si l'URL Vercel est `https://lc-auth-frontend-abc123.vercel.app`, alors :
```json
["http://localhost:3000","https://lc-auth-frontend-abc123.vercel.app"]
```

6. **"Save"** → Railway redéploie automatiquement (~30s)

---

## ✅ Étape 5 : Tester (5 min)

### 5.1 Test Signup

1. Ouvrir l'URL Vercel : `https://lc-auth-frontend.vercel.app`
2. Tu dois voir la page de **login**
3. Cliquer sur **"Créer un compte"**
4. Email : `test@example.com`
5. Password : `Test1234!`
6. Cliquer **"S'inscrire"**

**Résultat attendu** :
- ✅ Redirection vers `/dashboard`
- ✅ Message "Bienvenue 👋"
- ✅ Email affiché : `test@example.com`

### 5.2 Vérifier Firebase

1. Firebase Console → **Authentication** → **Users**
2. Tu dois voir `test@example.com` dans la liste

### 5.3 Vérifier Railway Logs

1. Railway → Service backend → **Deployments** → Dernier deploy → **View Logs**
2. Chercher :
   ```
   📝 Création nouvel utilisateur: test@example.com
   ✅ Licence créée pour test@example.com
   ```

### 5.4 Vérifier PostgreSQL

1. Railway → Service **PostgreSQL** → **Data**
2. Ou utiliser un client SQL avec la `DATABASE_URL`

Tables créées :
- `users` (1 ligne : test@example.com)
- `licenses` (1 ligne : free, 30 jours)

### 5.5 Test Login/Logout

1. Sur le dashboard, cliquer **"Déconnexion"**
2. Redirection vers `/login`
3. Se reconnecter avec `test@example.com` / `Test1234!`
4. Redirection vers `/dashboard`

---

## 🎯 URLs finales

Une fois terminé :

| Service | URL |
|---------|-----|
| **Frontend Vercel** | `https://lc-auth-frontend.vercel.app` |
| **Backend Railway** | `https://lc-auth-backend-production-abc1234.up.railway.app` |
| **Firebase Console** | `https://console.firebase.google.com/project/lc-auth-prod-xxxxx` |
| **Repos GitHub** | `https://github.com/alain2907/lc-auth-frontend`<br/>`https://github.com/alain2907/lc-auth-backend` |

---

## 🐛 Troubleshooting

### Erreur CORS dans la console

```
Access to fetch at 'https://...railway.app/api/auth/me' from origin 'https://...vercel.app' has been blocked by CORS
```

**Solution** :
1. Vérifier que l'URL Vercel **exacte** est dans `CORS_ORIGINS` Railway
2. Pas de trailing slash : `https://app.vercel.app` (pas `https://app.vercel.app/`)
3. Attendre que Railway redéploie (~30s)

### Erreur 500 sur /api/auth/me

**Logs Railway montrent** : `Firebase init error`

**Solution** :
1. Vérifier `FIREBASE_PRIVATE_KEY` dans Railway
2. Doit contenir `\n` (pas de vrais retours à la ligne)
3. Format : `"-----BEGIN PRIVATE KEY-----\nMIIE...\n-----END PRIVATE KEY-----\n"`

### Build Vercel échoue

**Erreur** : `Module not found: Can't resolve '@/lib/firebase.client'`

**Solution** :
1. Vérifier que toutes les variables `NEXT_PUBLIC_*` sont définies
2. Vercel → Project → **Settings** → **Environment Variables**
3. Redéployer : **Deployments** → `...` → **Redeploy**

### Tables non créées en PostgreSQL

**Solution** :
1. Vérifier `DATABASE_URL` dans Railway
2. Vérifier les logs Railway au démarrage
3. Si besoin, créer manuellement :

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  firebase_uid VARCHAR(255) UNIQUE NOT NULL,
  email VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE licenses (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  type VARCHAR(50) DEFAULT 'free',
  valid_until TIMESTAMPTZ,
  max_entreprises INTEGER DEFAULT 1,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Token Firebase invalide

**Erreur** : `Invalid token` dans les logs Railway

**Solution** :
1. Vérifier que `FIREBASE_PROJECT_ID` est identique côté frontend et backend
2. Effacer le cache navigateur
3. Se déconnecter/reconnecter

---

## 🔒 Sécurité Post-Déploiement

### 1. Sauvegarder les secrets

- Fichier JSON Firebase → 1Password/Bitwarden
- `DATABASE_URL` → Gestionnaire de secrets
- Ne jamais committer ces valeurs dans Git

### 2. Activer les protections

**Firebase** :
- Console → **Authentication** → **Settings**
- Ajouter des domaines autorisés si nécessaire
- Activer "Email enumeration protection"

**Railway** :
- Limiter l'accès au projet (Settings → Members)

**Vercel** :
- Protection par mot de passe (Settings → Deployment Protection) si besoin

### 3. Monitoring

**Railway** :
- Activer les alertes (Settings → Notifications)

**Vercel** :
- Vercel Analytics (Settings → Analytics)

**Sentry** (optionnel) :
- Intégrer pour tracker les erreurs en production

---

## 📊 Métriques de succès

Après déploiement, tu dois avoir :

- ✅ Frontend accessible publiquement
- ✅ Backend accessible via API
- ✅ Signup fonctionne
- ✅ Login/Logout fonctionnent
- ✅ Utilisateurs créés en Firebase Auth
- ✅ Données en PostgreSQL (users + licenses)
- ✅ Pas d'erreur CORS
- ✅ Logs propres (pas d'erreurs)

---

## 🎬 Prochaines étapes

1. **Domaine custom** (optionnel)
   - Vercel : Settings → Domains
   - Ajouter `auth.monapp.com`

2. **CI/CD**
   - GitHub Actions pour les tests
   - Auto-deploy sur push

3. **Tests E2E**
   - Playwright/Cypress
   - Tester signup/login automatiquement

4. **Intégrer à l'app principale**
   - Utiliser ce module auth pour protéger les autres modules
   - Partager le contexte utilisateur

---

**Temps total estimé : ~30 minutes**

Bonne chance ! 🚀
