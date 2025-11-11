# 🚀 Déploiement des modules Auth standalone

## 📦 Architecture
- **Backend**: lc-auth-backend → Railway (PostgreSQL)
- **Frontend**: lc-auth-frontend → Vercel

---

## 1️⃣ Déployer le Backend sur Railway

### Étape 1: Créer le projet Railway

```bash
cd "/Users/alainnataf/Dropbox/LOGICIEL COMPTA/lc-auth-backend"
railway init
```

**Choix interactifs:**
- Workspace: `alain2907's Projects`
- Create new project: `Yes`
- Project name: `lc-auth-backend`

### Étape 2: Ajouter PostgreSQL

```bash
railway add
```

**Choix:**
- Service: `PostgreSQL`

Railway va automatiquement créer la variable `DATABASE_URL`.

### Étape 3: Configurer les variables d'environnement

Ouvre le dashboard Railway: https://railway.app/dashboard

Dans le projet `lc-auth-backend` → Variables, ajoute:

```bash
NODE_ENV=production

FIREBASE_PROJECT_ID=compta-3008

FIREBASE_CLIENT_EMAIL=firebase-adminsdk-fbsvc@compta-3008.iam.gserviceaccount.com

FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----
MIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQCNAu3kThkSEQmu
/YZzjnVQy7wMC8ZOmhCnEAclFB+I+IjDHtx/H9diIwn0vjda4Ny6FYqxY3SV6dfN
J/R0CYnaxPIX/7AjpjTDBiqHe4X7bo/baqG42ppYc91O7+3iVRH+/3CwtVh8LaDu
iGn+5gExnXWGEOU8O86C3gXaWSA9T6WjlQ2VRZHm4IqyA7Zzfm/HpcwzqXji1il0
knt6smvDhCYjWUQ3K9FN5K/ZrYEU3YbntKn3UP1M842b9L+1Idik0ticQtn18hQ3
6uYIgRsSnMnKpt4pABMj9KbdWuMmT5wiYvjRcsIYrmhSk5lC35cmPzRlzt9FxH04
AQBi4Rn5AgMBAAECggEAAtivinzXbYwu/3DfhSx3v/Gw4icIXH9TJ+V/WMIDJfMV
uFHtPlqwm2ryJpYtYgtTy/onLSVWYzf6csokRDBfb5gAprfdq3E4M5nyWKmcvtfQ
lcEIB9t6eJ/JdJsMGKtsxtKLXjchlLYgv209Ay0g59+8vCqnT0k0xg2rHWklqQnP
daRkkhaJeJIQEiVnFCxRmOMz1Qlmwrazwf51cy9lbR7fHGk4plXEmYlUHQW3MSUl
4vnTq3ef0m9qCTLKDNsBrLN6iVOl1S7mtJAZVZ2LzpFWxrpYFQJQn/501gL09uxL
jcJ5j+XjIxybjQ3axSXEiCfxXUrYevIC4CZif3FDVQKBgQDCsX+Db4DFgx7gC3Nj
AZkSsbPhgi2oATfW5ymJ0Bg+1BCjayhhkEKTVD1reHdGUNM7MFcvCItBoyhQLEzx
ijoEmz3If91xORiStlFoBv6i/UuWiJwkOqXM6HMtN15mp07VwSOQlfsnXXFZE/4f
CBaBAGw3VtT6vZA1qNdBm/gurQKBgQC5ag7KQIRdGX1k4aeNXvOdc/dK5yuUe73e
05zhanNa18C91MAShOa08TN8XaH5YsA5FTm3gm3zpCLoCxyOx9UqKIv4ZR70wpPU
uSjCWs5jnQ26H22p6gS/mfCdunle3RilV9951Y+PkomcQENdnymU+i0Qdf8lOLiM
GIGOC6L9/QKBgAona7kVJagncILK1hfBy5P4BKOsQGlUtu7UW4w+eCU+tidvvUlp
Vq+MYy+ptr7KFFov6Twgu/KOadnUlaa7SM9YsV41nPz8t1VfgNtmEf26LCkLsukI
zgDj1q3zB09fRnNLgWlXCSRCcVjt/ADuUQ4lUX+JXc49+LlzttZLJiR5AoGBAKYv
9oO3oiwkLa1fSKPA6JBHIe7kFr6mzr9LYsD0feJ9oYdEisfOkU67Jo+hCQ4TQgGo
Eax23oBTrOnZE8ayPFDmONbyI/Xz9TbkozDY3UaRvX0GsG9sjscBfpaRTjoF6BJD
Gc4E6gEgsfD39KmUgFvEhOHNMVy2Y0tGp9Ceg4AtAoGBAKbuBSJ9f7AJj+k1lAuA
xG/U0EsnK1LAn4MbnPSGqwryT7wDWKy9EAC7Xnt1XyLMnVaNMyYBPQ/0sVxuYW6m
lU3JXnwFUn3yGqqay8cPUaiDjL/ZtTc+D31sOz7Oc7F/ZErjFtDsHnmoFAHrg7zD
2kxBUhpnzExfeNmiSvXtdHOn
-----END PRIVATE KEY-----"

CORS_ORIGINS=["https://lc-auth-frontend.vercel.app"]
```

⚠️ **IMPORTANT**: La clé privée doit être sur UNE SEULE LIGNE dans Railway (copie tout le texte entre guillemets, sauts de ligne inclus).

### Étape 4: Déployer

```bash
railway up
```

Attends que le déploiement se termine (~2-3 min).

### Étape 5: Récupérer l'URL publique

```bash
railway domain
```

Ou dans le dashboard Railway → Settings → Generate Domain.

**Note l'URL** (exemple: `lc-auth-backend-production.up.railway.app`) pour l'utiliser dans le frontend.

---

## 2️⃣ Déployer le Frontend sur Vercel

### Étape 1: Aller dans le dossier frontend

```bash
cd "/Users/alainnataf/Dropbox/LOGICIEL COMPTA/lc-auth-frontend"
```

### Étape 2: Déployer sur Vercel

```bash
vercel
```

**Choix interactifs:**
- Set up and deploy: `Yes`
- Scope: `alain2907` (ou ton compte Vercel)
- Link to existing project: `No`
- Project name: `lc-auth-frontend`
- Directory: `.` (défaut)
- Framework: `Next.js` (auto-détecté)
- Override settings: `No`

Vercel va déployer, mais **sans les variables d'environnement** pour l'instant.

### Étape 3: Configurer les variables d'environnement

Va sur: https://vercel.com/alain2907/lc-auth-frontend/settings/environment-variables

Ajoute ces 4 variables (environnement: `Production`, `Preview`, `Development`):

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyDL09WiLzRPgKY31_1QsUxue4nuVX2o7s

NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=compta-3008.firebaseapp.com

NEXT_PUBLIC_FIREBASE_PROJECT_ID=compta-3008

NEXT_PUBLIC_CLOUD_API_URL=https://[TON-URL-RAILWAY].railway.app/api
```

⚠️ **Remplace** `[TON-URL-RAILWAY]` par l'URL notée à l'étape 1.5 (sans `https://`).

Exemple: `NEXT_PUBLIC_CLOUD_API_URL=https://lc-auth-backend-production.up.railway.app/api`

### Étape 4: Redéployer avec les variables

```bash
vercel --prod
```

---

## 3️⃣ Vérifier le déploiement

### Backend Railway

```bash
railway logs
```

Tu devrais voir:
```
✅ Firebase Admin SDK initialized
🚀 Application is running on: http://[::]:3005
```

### Frontend Vercel

Ouvre l'URL Vercel: https://lc-auth-frontend.vercel.app

Va sur `/login`, essaie de créer un compte.

### Test complet

1. **Signup**: https://lc-auth-frontend.vercel.app/signup
   - Email: `test@example.com`
   - Password: `Test123456!`
   - Click **Sign Up**

2. **Login**: Utilise les mêmes credentials

3. **Dashboard**: Tu dois voir:
   - Ton email
   - License type: `free`
   - Expires: `+30 jours`

---

## 🔧 Debugging

### Backend ne démarre pas

```bash
railway logs --tail
```

Vérifie que `FIREBASE_PRIVATE_KEY` est bien formaté (avec `\n` pour les sauts de ligne).

### Frontend erreur Firebase

Ouvre la console navigateur (F12) et vérifie que:
- `NEXT_PUBLIC_FIREBASE_API_KEY` est défini
- Pas d'erreur CORS

### CORS error

Dans Railway, vérifie que `CORS_ORIGINS` contient bien l'URL Vercel:
```bash
CORS_ORIGINS=["https://lc-auth-frontend.vercel.app"]
```

---

## 📝 URLs finales

- **Backend API**: https://[ton-projet].railway.app/api/auth/me
- **Frontend**: https://lc-auth-frontend.vercel.app
- **Login**: https://lc-auth-frontend.vercel.app/login
- **Signup**: https://lc-auth-frontend.vercel.app/signup
