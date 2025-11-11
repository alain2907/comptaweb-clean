# 🔥 Configuration Firebase pour lc-auth

## Pourquoi Firebase ?

Firebase Auth permet une authentification sécurisée sans gérer les mots de passe côté backend. Les tokens JWT Firebase sont vérifiés par le backend via Firebase Admin SDK.

---

## 📝 Étape 1 : Créer un projet Firebase (5 min)

1. Aller sur [console.firebase.google.com](https://console.firebase.google.com/)
2. Cliquer **"Add project"** (ou utiliser un projet existant)
3. Nom du projet : `lc-auth` (ou autre nom)
4. Désactiver Google Analytics (optionnel)
5. Cliquer **"Create project"**

---

## 🔑 Étape 2 : Obtenir les clés Frontend (3 min)

### Dans Firebase Console :

1. **Project Settings** (⚙️ en haut à gauche)
2. Scroller jusqu'à **"Your apps"**
3. Cliquer sur l'icône **Web** (`</>`)
4. Nom de l'app : `lc-auth-frontend`
5. ❌ Ne pas cocher "Firebase Hosting"
6. Cliquer **"Register app"**

### Copier les valeurs :

```javascript
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "lc-auth-xxxxx.firebaseapp.com",
  projectId: "lc-auth-xxxxx",
  // ... (ignorer le reste)
};
```

### Mettre à jour `.env.local` du frontend :

```bash
cd "/Users/alainnataf/Dropbox/LOGICIEL COMPTA/lc-auth-frontend"
nano .env.local  # ou ouvrir avec VSCode
```

Remplir :
```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSy...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=lc-auth-xxxxx.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=lc-auth-xxxxx
```

---

## 🔐 Étape 3 : Activer Email/Password Auth (2 min)

1. Dans Firebase Console > **Authentication**
2. Cliquer **"Get started"**
3. Onglet **"Sign-in method"**
4. Activer **"Email/Password"**
5. ❌ Laisser "Email link" désactivé
6. Save

---

## 🛡️ Étape 4 : Obtenir les clés Backend (Service Account) (3 min)

### Dans Firebase Console :

1. **Project Settings** (⚙️)
2. Onglet **"Service accounts"**
3. Cliquer **"Generate new private key"**
4. Confirmer → Un fichier JSON est téléchargé

### Le fichier JSON contient :

```json
{
  "type": "service_account",
  "project_id": "lc-auth-xxxxx",
  "private_key_id": "...",
  "private_key": "-----BEGIN PRIVATE KEY-----\nMIIEvQ...\n-----END PRIVATE KEY-----\n",
  "client_email": "firebase-adminsdk-xxxxx@lc-auth-xxxxx.iam.gserviceaccount.com",
  "client_id": "...",
  "auth_uri": "...",
  "token_uri": "...",
  ...
}
```

### Mettre à jour `.env` du backend :

```bash
cd "/Users/alainnataf/Dropbox/LOGICIEL COMPTA/lc-auth-backend"
nano .env  # ou ouvrir avec VSCode
```

Copier ces 3 valeurs **exactement** depuis le JSON :

```env
FIREBASE_PROJECT_ID=lc-auth-xxxxx
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@lc-auth-xxxxx.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAAS...\n-----END PRIVATE KEY-----\n"
```

**⚠️ Important** : Le `FIREBASE_PRIVATE_KEY` doit garder les `\n` (ne pas les remplacer par de vrais retours à la ligne).

---

## ✅ Étape 5 : Tester en local (5 min)

### Terminal 1 - Backend

```bash
cd "/Users/alainnataf/Dropbox/LOGICIEL COMPTA/lc-auth-backend"
npm install
npm run start:dev
```

Vérifier dans les logs :
```
✅ Firebase Admin SDK initialized
🚀 lc-auth-backend running on http://localhost:3005
```

### Terminal 2 - Frontend

```bash
cd "/Users/alainnataf/Dropbox/LOGICIEL COMPTA/lc-auth-frontend"
npm install
npm run dev
```

### Navigateur

1. Aller sur http://localhost:3000
2. Cliquer **"Créer un compte"**
3. Email : `test@example.com`, Password : `test1234`
4. Cliquer **"S'inscrire"**

**Résultat attendu** :
- ✅ Redirection vers `/dashboard`
- ✅ Message "Bienvenue 👋"
- ✅ Dans les logs backend : `📝 Création nouvel utilisateur: test@example.com`

---

## 🔍 Vérifier dans Firebase Console

1. **Authentication** > **Users**
2. Tu devrais voir `test@example.com` dans la liste

---

## 🌐 Configuration Production (Vercel + Railway)

### Frontend Vercel

Dans Vercel Project > **Settings** > **Environment Variables**, ajouter :

```
NEXT_PUBLIC_API_MODE=proxy
NEXT_PUBLIC_CLOUD_API_URL=https://lc-auth-backend-production.up.railway.app/api
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSy...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=lc-auth-xxxxx.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=lc-auth-xxxxx
```

### Backend Railway

Dans Railway Service > **Variables**, ajouter :

```
NODE_ENV=production
DATABASE_URL=postgresql://...  (copier depuis le service PostgreSQL)
FIREBASE_PROJECT_ID=lc-auth-xxxxx
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@lc-auth-xxxxx.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
CORS_ORIGINS=["https://lc-auth-frontend.vercel.app"]
```

**⚠️ Important** : Sur Railway, copier le `FIREBASE_PRIVATE_KEY` **tel quel** avec les `\n`.

---

## 🐛 Troubleshooting

### "Firebase config is invalid"

→ Vérifier que les 3 variables `NEXT_PUBLIC_FIREBASE_*` sont bien définies.

### "Firebase Admin init error"

→ Vérifier que `FIREBASE_PRIVATE_KEY` contient bien `\n` (pas de vrais retours à la ligne).

### "Token verification failed"

→ Vérifier que le `FIREBASE_PROJECT_ID` est le même côté frontend et backend.

### "CORS error"

→ Ajouter l'URL du frontend dans `CORS_ORIGINS` du backend.

---

## 🔒 Sécurité

- ✅ Le fichier JSON du service account est **très sensible**
- ✅ Ne **jamais** le committer dans Git
- ✅ Le stocker dans un gestionnaire de secrets (1Password, Bitwarden, etc.)
- ✅ Rotater les clés régulièrement (Firebase Console > Service Accounts > Manage keys)

---

## 📚 Ressources

- [Firebase Console](https://console.firebase.google.com/)
- [Firebase Auth Docs](https://firebase.google.com/docs/auth)
- [Firebase Admin SDK](https://firebase.google.com/docs/admin/setup)
