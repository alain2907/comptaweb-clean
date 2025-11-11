# ✅ Test Production - Validation Complète

## URLs à tester

**Frontend** : `https://lc-auth-frontend.vercel.app` (ou ton URL)
**Backend** : `https://lc-auth-backend-production-XXXXX.up.railway.app`

---

## Test 1 : Page d'accueil (10s)

1. Ouvrir l'URL Vercel dans le navigateur
2. ✅ Tu dois voir la page **Login**
3. ✅ Pas d'erreur dans la console navigateur (F12)

**Si erreur** :
- Vérifier que les variables `NEXT_PUBLIC_*` sont bien définies sur Vercel
- Redéployer : Vercel → Deployments → `...` → Redeploy

---

## Test 2 : Signup (2 min)

1. Cliquer sur **"Créer un compte"**
2. Email : `test@example.com`
3. Password : `Test1234!`
4. Cliquer **"S'inscrire"**

**Résultat attendu** :
- ✅ Redirection vers `/dashboard` (URL change)
- ✅ Message "Bienvenue 👋"
- ✅ Email affiché : `test@example.com`
- ✅ Bouton "Déconnexion" visible

**Si erreur CORS** :
```
Access to fetch ... has been blocked by CORS policy
```
→ Vérifier que l'URL Vercel **exacte** est dans `CORS_ORIGINS` Railway
→ Attendre 30s que Railway redéploie

**Si erreur 500** :
→ Railway logs → Vérifier `FIREBASE_PRIVATE_KEY`

---

## Test 3 : Vérifier Firebase (30s)

1. Aller sur https://console.firebase.google.com/project/compta-3008/authentication/users
2. ✅ Tu dois voir `test@example.com` dans la liste

---

## Test 4 : Vérifier PostgreSQL (1 min)

### Via Railway

1. Railway → Service **PostgreSQL** → **Data**
2. Tables créées :
   - ✅ `users` (1 ligne)
   - ✅ `licenses` (1 ligne)

### Via client SQL (optionnel)

```sql
-- Voir les utilisateurs
SELECT * FROM users;

-- Voir les licences
SELECT * FROM licenses;
```

**Résultat attendu** :
```
users:
id | firebase_uid | email               | created_at
1  | abc123...    | test@example.com    | 2025-11-11 ...

licenses:
id | user_id | type | valid_until        | max_entreprises | created_at
1  | 1       | free | 2025-12-11 ...     | 1               | 2025-11-11 ...
```

---

## Test 5 : Logout/Login (1 min)

1. Sur le dashboard, cliquer **"Déconnexion"**
2. ✅ Redirection vers `/login`
3. Se reconnecter : `test@example.com` / `Test1234!`
4. ✅ Redirection vers `/dashboard`
5. ✅ Données utilisateur affichées

---

## Test 6 : Logs Railway (30s)

1. Railway → Service **lc-auth-backend** → **Deployments**
2. Dernier deploy → **View Logs**

**Tu dois voir** :
```
✅ Firebase Admin SDK initialized
🚀 lc-auth-backend running on http://0.0.0.0:XXXX
📡 CORS origins: ["http://localhost:3000","https://lc-auth-frontend.vercel.app"]
📝 Création nouvel utilisateur: test@example.com
✅ Licence créée pour test@example.com (expire: ...)
```

---

## Test 7 : Endpoint API direct (optionnel)

### Obtenir un token Firebase

1. Sur le dashboard (connecté), ouvrir **DevTools** (F12)
2. Console → Exécuter :

```javascript
auth.currentUser.getIdToken().then(t => console.log(t))
```

3. Copier le token (commence par `eyJ...`)

### Tester /api/auth/me

```bash
curl -i https://lc-auth-backend-production-XXXXX.up.railway.app/api/auth/me \
  -H "Authorization: Bearer eyJhbGci..."
```

**Résultat attendu** :
```
HTTP/1.1 200 OK
...

{"user":{"id":1,"email":"test@example.com","firebase_uid":"abc123..."},"license":{"type":"free","valid_until":"2025-12-11T...","max_entreprises":1}}
```

---

## ✅ Checklist de validation

- [ ] Page login accessible
- [ ] Signup fonctionne
- [ ] Redirection dashboard après signup
- [ ] Utilisateur créé en Firebase
- [ ] Utilisateur + licence créés en PostgreSQL
- [ ] Logout/Login fonctionnent
- [ ] Pas d'erreur CORS
- [ ] Logs Railway propres
- [ ] Endpoint `/api/auth/me` répond 200

---

## 🎉 Si tous les tests passent

**Félicitations ! Le module Auth est déployé en production ! 🚀**

---

## 🐛 Si problème

### Erreur CORS

**Symptôme** : Console navigateur → `blocked by CORS policy`

**Solution** :
1. Railway → Variables → `CORS_ORIGINS`
2. Vérifier l'URL Vercel **exacte** (sans `/`)
3. Format : `["http://localhost:3000","https://lc-auth-frontend-abc123.vercel.app"]`
4. Attendre 30s (redeploy auto)

### Erreur Firebase init

**Symptôme** : Logs Railway → `Firebase init error`

**Solution** :
1. Railway → Variables → `FIREBASE_PRIVATE_KEY`
2. Vérifier qu'il contient les `\n`
3. Format : `"-----BEGIN PRIVATE KEY-----\nMII...\n-----END PRIVATE KEY-----\n"`

### Build Vercel échoue

**Symptôme** : Vercel → Deployment failed

**Solution** :
1. Vercel → Deployments → Logs
2. Vérifier que toutes les variables `NEXT_PUBLIC_*` sont définies
3. Redéployer

### Tables non créées

**Symptôme** : PostgreSQL vide

**Solution** :
1. Vérifier `DATABASE_URL` dans Railway
2. Logs Railway → Chercher erreurs connexion DB
3. Si besoin, créer manuellement (voir DEPLOYMENT-PROD.md)

---

## 📊 Monitoring recommandé

**Railway** :
- Activer alertes : Settings → Notifications

**Vercel** :
- Activer Analytics : Settings → Analytics

**Firebase** :
- Monitoring : Console → Authentication → Usage

**Sentry** (optionnel) :
- Intégrer pour tracker erreurs production

---

**Besoin d'aide ? Consulte DEPLOYMENT-PROD.md pour le troubleshooting détaillé.**
