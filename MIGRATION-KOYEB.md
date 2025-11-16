# 🚀 Migration Railway → Koyeb + Supabase

**Date** : 15 novembre 2025
**Raison** : Architecture 100% gratuite + performante + pas de sleep

---

## 🎯 Nouvelle Architecture

```
Frontend Vercel (Next.js)
    ↓ HTTPS
Koyeb (Backend NestJS) ← 🆕 Remplace Railway
    ↓ PostgreSQL
Supabase (Base de données) ← 🆕 Pour auth Firebase users/licenses
    ↓ WebSocket
Backend Local (SQLite) ← Inchangé (données comptables)
```

---

## ✅ Étape 1 : Créer le projet Supabase

1. Aller sur https://supabase.com
2. Sign up (gratuit)
3. **New project** :
   - Name : `comptabilite-france`
   - Database Password : (générer un mot de passe fort)
   - Region : **Europe (Frankfurt)** ou proche
4. Attendre 2 minutes (création du projet)
5. **Copier l'URL de connexion** :
   - Settings → Database → Connection String → URI
   - Format : `postgresql://postgres:[PASSWORD]@db.[PROJECT].supabase.co:5432/postgres`

---

## ✅ Étape 2 : Créer les tables sur Supabase

Dans Supabase → SQL Editor :

```sql
-- Table users (Firebase Auth)
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  firebase_uid VARCHAR(255) UNIQUE NOT NULL,
  email VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Table licenses
CREATE TABLE licenses (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  type VARCHAR(50) DEFAULT 'free',
  valid_until TIMESTAMPTZ,
  max_entreprises INTEGER DEFAULT 1,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Index pour performance
CREATE INDEX idx_users_firebase_uid ON users(firebase_uid);
CREATE INDEX idx_licenses_user_id ON licenses(user_id);
```

---

## ✅ Étape 3 : Adapter le backend pour Koyeb

### Fichiers créés :

- ✅ `Dockerfile` - Build optimisé pour Koyeb
- ✅ `.dockerignore` - Exclure node_modules

### Modifications nécessaires :

**1. Mettre à jour `src/infra/config/app-config.service.ts`** :

```typescript
getPort(): number {
  return parseInt(process.env.PORT || '8000', 10); // Koyeb utilise PORT=8000
}

getDatabaseUrl(): string | undefined {
  return process.env.DATABASE_URL; // URL Supabase
}
```

**2. Mettre à jour `src/app.module.ts`** :

```typescript
TypeOrmModule.forRootAsync({
  useFactory: () => ({
    type: 'postgres' as const,
    url: process.env.DATABASE_URL, // Supabase
    entities: [User, License],
    synchronize: false, // ⚠️ false en prod
    ssl: { rejectUnauthorized: false }, // Supabase nécessite SSL
  }),
}),
```

---

## ✅ Étape 4 : Déployer sur Koyeb

### 4.1 Push sur GitHub

```bash
cd comptabilite-france/backend-cloud
git add Dockerfile .dockerignore
git commit -m "Add: Dockerfile pour déploiement Koyeb"
git push origin main
```

### 4.2 Créer le service sur Koyeb

1. Aller sur https://koyeb.com
2. Sign up (gratuit avec GitHub)
3. **Create App** :
   - **Name** : `comptabilite-france-backend`
   - **Deploy method** : GitHub
   - **Repository** : `alain2907/comptabilite-france`
   - **Branch** : `main`
   - **Build** :
     - Builder : **Docker**
     - Dockerfile path : `comptabilite-france/backend-cloud/Dockerfile`
     - Context : `comptabilite-france/backend-cloud`
   - **Ports** : `8000` (HTTP)
   - **Environment variables** :
     ```
     NODE_ENV=production
     DATABASE_URL=postgresql://postgres:[PASSWORD]@db.[PROJECT].supabase.co:5432/postgres
     ENABLE_DATABASE=true
     FIREBASE_PROJECT_ID=compta-3008
     FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@compta-3008.iam.gserviceaccount.com
     FIREBASE_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n
     CORS_ORIGINS=["https://compta-france.vercel.app"]
     ```
4. **Deploy**
5. Attendre 2-3 minutes
6. **Copier l'URL générée** : `https://comptabilite-france-backend-[HASH].koyeb.app`

---

## ✅ Étape 5 : Mettre à jour le frontend Vercel

### 5.1 Mettre à jour les URLs

**Fichier** : `comptabilite-france/frontend/vercel.json`

```json
{
  "env": {
    "NEXT_PUBLIC_API_MODE": "proxy",
    "NEXT_PUBLIC_CLOUD_API_URL": "https://comptabilite-france-backend-[HASH].koyeb.app/api"
  }
}
```

**Fichier** : `comptabilite-france/frontend/.env.production`

```bash
NEXT_PUBLIC_CLOUD_API_URL=https://comptabilite-france-backend-[HASH].koyeb.app/api
```

### 5.2 Push sur GitHub

```bash
cd comptabilite-france/frontend
git add vercel.json .env.production
git commit -m "Update: URL backend Koyeb"
git push origin main
```

→ Vercel redéploie automatiquement

---

## ✅ Étape 6 : Mettre à jour le backend local

**Fichier** : `comptabilite-france/backend/.env`

```bash
CLOUD_API_URL=https://comptabilite-france-backend-[HASH].koyeb.app/api
```

Redémarrer le backend local (si LaunchAgent) :

```bash
launchctl unload ~/Library/LaunchAgents/com.comptabilite.france.backend.plist
launchctl load ~/Library/LaunchAgents/com.comptabilite.france.backend.plist
```

---

## ✅ Étape 7 : Mettre à jour la documentation

**Fichiers à mettre à jour** :

1. `CONFIG-MASTER.md` :
   - Ligne 15 : `https://comptabilite-france-backend-[HASH].koyeb.app`
   - Ligne 11 : Remplacer "Railway" par "Koyeb"

2. `A rappeler à chaque fois.md` :
   - Ligne 14 : Nouvelle URL Koyeb
   - Ligne 74 : CLOUD_API_URL avec Koyeb

3. `CONTRAINTES-RAILWAY.md` → Renommer en `CONTRAINTES-KOYEB.md`

---

## ✅ Tests de validation

### Test 1 : Backend Koyeb accessible

```bash
curl https://comptabilite-france-backend-[HASH].koyeb.app/api
# Doit retourner: Hello World!
```

### Test 2 : WebSocket Gateway fonctionne

```bash
curl https://comptabilite-france-backend-[HASH].koyeb.app/api/proxy/health
# Doit retourner: {"ok":true,"wsConnected":false,...}
```

### Test 3 : Auth Firebase fonctionne

```bash
curl https://comptabilite-france-backend-[HASH].koyeb.app/api/auth/me \
  -H "Authorization: Bearer [FIREBASE_TOKEN]"
# Doit retourner les infos user ou 401
```

### Test 4 : Frontend Vercel peut appeler Koyeb

Ouvrir https://compta-france.vercel.app
→ Login Firebase
→ Dashboard doit charger les entreprises

---

## 🗑️ Nettoyage Railway

Une fois que Koyeb fonctionne :

1. Aller sur https://railway.app/dashboard
2. Supprimer le projet `comptabilite-france-backend`
3. (Optionnel) Garder `lc-auth-backend` si vous voulez le migrer plus tard

---

## 📊 Comparaison

| Critère | Railway | Koyeb + Supabase |
|---------|---------|------------------|
| **Prix** | Gratuit limité → Payant | 100% gratuit |
| **Sleep** | Oui (500h/mois) | Non |
| **Performance** | Moyenne | Excellente |
| **PostgreSQL** | Inclus | Supabase (gratuit) |
| **Déploiement** | GitHub auto | GitHub auto |
| **Domaine HTTPS** | Oui | Oui |
| **Support** | Moyen | Bon |

---

## ✅ Checklist finale

- [ ] Projet Supabase créé
- [ ] Tables `users` et `licenses` créées
- [ ] Dockerfile créé
- [ ] Service Koyeb déployé
- [ ] Variables d'env configurées sur Koyeb
- [ ] URL Koyeb récupérée
- [ ] Frontend Vercel mis à jour
- [ ] Backend local mis à jour
- [ ] Documentation mise à jour
- [ ] Tests de validation OK
- [ ] Railway supprimé

---

**Migration estimée** : 30 minutes
**Statut** : En cours
**Dernière mise à jour** : 15 novembre 2025 22:50
