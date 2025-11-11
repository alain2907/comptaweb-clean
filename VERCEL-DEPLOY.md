# ▲ Déploiement Vercel - Variables Prêtes à Coller

## Prérequis

Tu as déployé le backend sur Railway et obtenu l'URL :
```
https://lc-auth-backend-production-XXXXX.up.railway.app
```

---

## Étape 1 : Créer le projet (2 min)

1. **Aller sur** : https://vercel.com/new

2. **"Import Git Repository"**
   - Autoriser GitHub si demandé
   - Chercher **`alain2907/lc-auth-frontend`**
   - Cliquer **"Import"**

3. **Configuration** :
   - **Project Name** : `lc-auth-frontend` (ou laisser par défaut)
   - **Framework** : Next.js (auto-détecté)
   - **Root Directory** : `./` (laisser par défaut)

---

## Étape 2 : Configurer les variables (3 min)

**AVANT de déployer**, cliquer sur **"Environment Variables"**

### Méthode rapide : RAW Editor

1. Cliquer sur **"Add"** (ou onglet **"Environment Variables"**)
2. Si disponible, activer **"Raw Editor"** ou **"Bulk Edit"**
3. **COLLER EXACTEMENT CE BLOC** :

```
NEXT_PUBLIC_API_MODE=proxy
NEXT_PUBLIC_CLOUD_API_URL=https://lc-auth-backend-production-XXXXX.up.railway.app/api
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyDL09WiLzRPgKY31_1QsUxue4nuVX2o7s
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=compta-3008.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=compta-3008
```

4. **⚠️ MODIFIER LA LIGNE 2** :
   - Remplacer `https://lc-auth-backend-production-XXXXX.up.railway.app/api`
   - Par ton URL Railway + `/api`
   - Exemple : `https://lc-auth-backend-production-abc123.up.railway.app/api`

### Méthode manuelle (si pas de Raw Editor)

Ajouter **une par une** :

**Variable 1**
- Name: `NEXT_PUBLIC_API_MODE`
- Value: `proxy`

**Variable 2**
- Name: `NEXT_PUBLIC_CLOUD_API_URL`
- Value: `https://lc-auth-backend-production-XXXXX.up.railway.app/api`
- (Remplacer XXXXX par ton URL Railway + `/api`)

**Variable 3**
- Name: `NEXT_PUBLIC_FIREBASE_API_KEY`
- Value: `AIzaSyDL09WiLzRPgKY31_1QsUxue4nuVX2o7s`

**Variable 4**
- Name: `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- Value: `compta-3008.firebaseapp.com`

**Variable 5**
- Name: `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- Value: `compta-3008`

---

## Étape 3 : Déployer (3 min)

1. Cliquer **"Deploy"**
2. Attendre 2-3 minutes (build Next.js)
3. ✅ **"Congratulations!"** apparaît

---

## Étape 4 : Récupérer l'URL (10s)

1. Cliquer sur **"Visit"** ou copier l'URL affichée

**📝 NOTER L'URL** :
```
https://lc-auth-frontend.vercel.app
```

Ou avec hash :
```
https://lc-auth-frontend-abc123.vercel.app
```

---

## Étape 5 : Mettre à jour CORS sur Railway (2 min)

1. **Retour sur Railway** → https://railway.app
2. Projet → Service **lc-auth-backend**
3. Onglet **"Variables"**
4. Cliquer sur **`CORS_ORIGINS`**
5. **Modifier la valeur** :

```json
["http://localhost:3000","https://lc-auth-frontend.vercel.app"]
```

**⚠️ Remplacer** par ton URL Vercel exacte (sans trailing slash)

Exemple :
```json
["http://localhost:3000","https://lc-auth-frontend-abc123.vercel.app"]
```

6. **"Update"** → Railway redéploie automatiquement (~30s)

---

## ✅ Frontend déployé !

**URL Vercel** : `https://lc-auth-frontend.vercel.app`

**Prochaine étape** : Tester en production ! → Voir `TEST-PROD.md`
