# 🚂 Déploiement Railway - Variables Prêtes à Coller

## Étape 1 : Déployer le backend (3 min)

1. **Aller sur** : https://railway.app

2. **Si tu as déjà un projet Railway** (marvelous-joy) :
   - Cliquer sur le projet
   - **"+ New"** → **"GitHub Repo"**
   - Sélectionner **`alain2907/lc-auth-backend`**

   **Sinon (nouveau projet)** :
   - **"New Project"** → **"Deploy from GitHub repo"**
   - Autoriser GitHub si demandé
   - Sélectionner **`alain2907/lc-auth-backend`**

3. Railway détecte NestJS automatiquement → **"Deploy"**

---

## Étape 2 : Ajouter PostgreSQL (1 min)

**Option A : Utiliser ta DB existante** (recommandé)

1. Dans le même projet, cliquer sur ton service **PostgreSQL** existant
2. Onglet **"Variables"**
3. **Copier la valeur de `DATABASE_URL`**

**Option B : Créer une nouvelle DB**

1. Dans le projet → **"+ New"** → **"Database"** → **"Add PostgreSQL"**
2. Attendre ~1 min
3. PostgreSQL → **"Variables"** → Copier `DATABASE_URL`

---

## Étape 3 : Configurer les variables (5 min)

1. Cliquer sur le service **`lc-auth-backend`**
2. Onglet **"Variables"**
3. Cliquer **"RAW Editor"** (en haut à droite)
4. **COLLER EXACTEMENT CE BLOC** :

```bash
NODE_ENV=production
DATABASE_URL=postgresql://postgres:REMPLACER_PAR_TA_DATABASE_URL
FIREBASE_PROJECT_ID=compta-3008
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-fbsvc@compta-3008.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQCNAu3kThkSEQmu\n/YZzjnVQy7wMC8ZOmhCnEAclFB+I+IjDHtx/H9diIwn0vjda4Ny6FYqxY3SV6dfN\nJ/R0CYnaxPIX/7AjpjTDBiqHe4X7bo/baqG42ppYc91O7+3iVRH+/3CwtVh8LaDu\niGn+5gExnXWGEOU8O86C3gXaWSA9T6WjlQ2VRZHm4IqyA7Zzfm/HpcwzqXji1il0\nknt6smvDhCYjWUQ3K9FN5K/ZrYEU3YbntKn3UP1M842b9L+1Idik0ticQtn18hQ3\n6uYIgRsSnMnKpt4pABMj9KbdWuMmT5wiYvjRcsIYrmhSk5lC35cmPzRlzt9FxH04\nAQBi4Rn5AgMBAAECggEAAtivinzXbYwu/3DfhSx3v/Gw4icIXH9TJ+V/WMIDJfMV\nuFHtPlqwm2ryJpYtYgtTy/onLSVWYzf6csokRDBfb5gAprfdq3E4M5nyWKmcvtfQ\nlcEIB9t6eJ/JdJsMGKtsxtKLXjchlLYgv209Ay0g59+8vCqnT0k0xg2rHWklqQnP\ndaRkkhaJeJIQEiVnFCxRmOMz1Qlmwrazwf51cy9lbR7fHGk4plXEmYlUHQW3MSUl\n4vnTq3ef0m9qCTLKDNsBrLN6iVOl1S7mtJAZVZ2LzpFWxrpYFQJQn/501gL09uxL\njcJ5j+XjIxybjQ3axSXEiCfxXUrYevIC4CZif3FDVQKBgQDCsX+Db4DFgx7gC3Nj\nAZkSsbPhgi2oATfW5ymJ0Bg+1BCjayhhkEKTVD1reHdGUNM7MFcvCItBoyhQLEzx\nijoEmz3If91xORiStlFoBv6i/UuWiJwkOqXM6HMtN15mp07VwSOQlfsnXXFZE/4f\nCBaBAGw3VtT6vZA1qNdBm/gurQKBgQC5ag7KQIRdGX1k4aeNXvOdc/dK5yuUe73e\n05zhanNa18C91MAShOa08TN8XaH5YsA5FTm3gm3zpCLoCxyOx9UqKIv4ZR70wpPU\nuSjCWs5jnQ26H22p6gS/mfCdunle3RilV9951Y+PkomcQENdnymU+i0Qdf8lOLiM\nGIGOC6L9/QKBgAona7kVJagncILK1hfBy5P4BKOsQGlUtu7UW4w+eCU+tidvvUlp\nVq+MYy+ptr7KFFov6Twgu/KOadnUlaa7SM9YsV41nPz8t1VfgNtmEf26LCkLsukI\nzgDj1q3zB09fRnNLgWlXCSRCcVjt/ADuUQ4lUX+JXc49+LlzttZLJiR5AoGBAKYv\n9oO3oiwkLa1fSKPA6JBHIe7kFr6mzr9LYsD0feJ9oYdEisfOkU67Jo+hCQ4TQgGo\nEax23oBTrOnZE8ayPFDmONbyI/Xz9TbkozDY3UaRvX0GsG9sjscBfpaRTjoF6BJD\nGc4E6gEgsfD39KmUgFvEhOHNMVy2Y0tGp9Ceg4AtAoGBAKbuBSJ9f7AJj+k1lAuA\nxG/U0EsnK1LAn4MbnPSGqwryT7wDWKy9EAC7Xnt1XyLMnVaNMyYBPQ/0sVxuYW6m\nlU3JXnwFUn3yGqqay8cPUaiDjL/ZtTc+D31sOz7Oc7F/ZErjFtDsHnmoFAHrg7zD\n2kxBUhpnzExfeNmiSvXtdHOn\n-----END PRIVATE KEY-----\n"
CORS_ORIGINS=["http://localhost:3000"]
```

5. **Modifier `DATABASE_URL`** :
   - Remplacer `postgresql://postgres:REMPLACER_PAR_TA_DATABASE_URL`
   - Par la valeur copiée à l'étape 2

6. **"Update Variables"** → Railway redéploie automatiquement (~2 min)

---

## Étape 4 : Générer l'URL publique (30s)

1. Service **lc-auth-backend** → Onglet **"Settings"**
2. Section **"Networking"**
3. **"Generate Domain"**
4. Attendre ~10s → Une URL apparaît

**📝 NOTER L'URL** :
```
https://lc-auth-backend-production-XXXXX.up.railway.app
```

---

## Étape 5 : Vérifier les logs (1 min)

1. Onglet **"Deployments"**
2. Cliquer sur le dernier déploiement
3. **"View Logs"**

**Tu dois voir** :
```
✅ Firebase Admin SDK initialized
🚀 lc-auth-backend running on http://0.0.0.0:XXXX
📡 CORS origins: ["http://localhost:3000"]
```

**Si erreur** :
- Vérifier `FIREBASE_PRIVATE_KEY` (doit contenir les `\n`)
- Vérifier `DATABASE_URL`

---

## ✅ Backend déployé !

**URL Railway** : `https://lc-auth-backend-production-XXXXX.up.railway.app`

**Prochaine étape** : Déployer le frontend sur Vercel → Voir `VERCEL-DEPLOY.md`
