# Configuration Firebase Authentication

## Vue d'ensemble

Cette application utilise **Firebase Authentication** uniquement pour gérer l'accès et les permissions. **Les données comptables restent en local** (SQLite/IndexedDB).

## Architecture

```
Client (Next.js)                Backend (NestJS)
     │                               │
     ├─ Firebase Auth SDK            ├─ Firebase Admin SDK
     │  - Login/Register             │  - Vérifie les tokens
     │  - Récupère ID token          │  - Gère les rôles
     │                               │
     ├─ Envoie token dans            ├─ Endpoints protégés
     │  Authorization: Bearer ...    │  avec FirebaseAuthGuard
     │                               │
     └─ Données locales              └─ Pas de données Firebase
        (SQLite/IndexedDB)              (sauf auth)
```

## Étape 1 : Créer un projet Firebase

1. Allez sur https://console.firebase.google.com/
2. Cliquez sur "Ajouter un projet"
3. Nom du projet : `comptabilite-france` (ou votre choix)
4. Désactivez Google Analytics (optionnel)
5. Créez le projet

## Étape 2 : Activer Authentication

1. Dans la console Firebase, allez dans **Authentication**
2. Cliquez sur "Commencer"
3. Activez **Email/Password**
4. Optionnel : Activez aussi **Google** et **Microsoft** pour le SSO

## Étape 3 : Configuration Frontend (Next.js)

### 3.1 Récupérer les clés Firebase

1. Dans Firebase Console, cliquez sur l'icône ⚙️ > Paramètres du projet
2. Scrollez jusqu'à "Vos applications"
3. Cliquez sur l'icône Web `</>`
4. Donnez un nom : `comptabilite-frontend`
5. **NE PAS** cocher "Firebase Hosting"
6. Récupérez la configuration :

```javascript
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "votre-projet.firebaseapp.com",
  projectId: "votre-projet"
};
```

### 3.2 Créer le fichier .env.local

```bash
cd comptabilite-france/frontend
cp .env.example .env.local
```

Éditez `.env.local` :

```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIza...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=votre-projet.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=votre-projet

NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

## Étape 4 : Configuration Backend (NestJS)

### 4.1 Générer une clé de service

1. Dans Firebase Console > ⚙️ > Paramètres du projet
2. Onglet **Comptes de service**
3. Cliquez sur "Générer une nouvelle clé privée"
4. Téléchargez le fichier JSON

### 4.2 Configurer le backend

**Option A : Variable d'environnement (recommandé pour prod)**

```bash
cd comptabilite-france/backend
cp .env.example .env
```

Copiez le contenu du JSON dans `.env` :

```env
FIREBASE_SERVICE_ACCOUNT={"type":"service_account","project_id":"...","private_key":"..."}
```

**Option B : Fichier JSON (pratique pour dev)**

Placez le fichier JSON dans `backend/firebase-service-account.json`

Puis dans `.env` :

```env
GOOGLE_APPLICATION_CREDENTIALS=./firebase-service-account.json
```

⚠️ **Important** : Ajoutez à `.gitignore` :

```
firebase-service-account.json
.env
.env.local
```

## Étape 5 : Test de l'authentification

### 5.1 Démarrer les serveurs

```bash
# Terminal 1 - Backend
cd comptabilite-france/backend
npm run start:dev

# Terminal 2 - Frontend
cd comptabilite-france/frontend
npm run dev
```

### 5.2 Créer un compte de test

1. Ouvrez http://localhost:3000/register
2. Créez un compte : `test@example.com` / `test123`
3. Vous serez redirigé vers la sélection d'entreprise

### 5.3 Tester les endpoints protégés

```bash
# Récupérer le token (dans la console du navigateur)
# Ouvrez les DevTools > Console
const token = await firebase.auth().currentUser.getIdToken();
console.log(token);

# Tester l'endpoint protégé
curl -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  http://localhost:3001/api/auth/me
```

## Étape 6 : Gestion des rôles (Custom Claims)

### 6.1 Script pour définir un admin

Créez `backend/scripts/set-admin.js` :

```javascript
const admin = require('firebase-admin');

// Initialiser avec les credentials
admin.initializeApp({
  credential: admin.credential.applicationDefault()
});

// Email de l'utilisateur à promouvoir admin
const email = 'admin@example.com';

async function setAdmin() {
  const user = await admin.auth().getUserByEmail(email);
  await admin.auth().setCustomUserClaims(user.uid, { role: 'admin' });
  console.log(`✅ ${email} est maintenant admin`);
}

setAdmin().catch(console.error);
```

Exécutez :

```bash
cd backend
GOOGLE_APPLICATION_CREDENTIALS=./firebase-service-account.json \
  node scripts/set-admin.js
```

### 6.2 Vérifier le rôle côté client

```typescript
const idTokenResult = await user.getIdTokenResult();
console.log('Role:', idTokenResult.claims.role); // "admin"
```

## Étape 7 : Déploiement

### Frontend (Vercel)

```bash
vercel env add NEXT_PUBLIC_FIREBASE_API_KEY
vercel env add NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
vercel env add NEXT_PUBLIC_FIREBASE_PROJECT_ID
vercel env add NEXT_PUBLIC_API_URL
```

### Backend (Railway, Render, etc.)

Ajoutez la variable d'environnement :

```
FIREBASE_SERVICE_ACCOUNT={"type":"service_account",...}
```

## Sécurité

✅ **Ce qui est sécurisé** :
- Les tokens sont vérifiés côté serveur par Firebase Admin
- Les données comptables ne transitent jamais par Firebase
- Les tokens expirent automatiquement (1h par défaut)

⚠️ **À faire** :
- Activer CORS uniquement pour vos domaines
- Utiliser HTTPS en production
- Rate limiting sur les endpoints sensibles
- Logs d'audit pour les opérations critiques

## Troubleshooting

### Erreur "Firebase: Error (auth/configuration-not-found)"

→ Vérifiez que `.env.local` existe et contient les bonnes clés

### Erreur "Invalid token" côté backend

→ Vérifiez que `FIREBASE_SERVICE_ACCOUNT` est bien configuré

### Erreur CORS

Ajoutez dans `backend/src/main.ts` :

```typescript
app.enableCors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
});
```

## Support

- Documentation Firebase : https://firebase.google.com/docs/auth
- Firebase Admin SDK : https://firebase.google.com/docs/admin/setup
