# ⚙️ CONFIGURATION CENTRALISÉE - Module Auth Firebase

**Source unique de vérité pour la configuration du module**

---

## 🌍 Environnements

### Production (Koyeb)

| Variable | Valeur | Description |
|----------|--------|-------------|
| `NODE_ENV` | `production` | Environnement de production |
| `PORT` | `8000` | Port d'écoute du serveur |
| `KOYEB_URL` | `https://actual-mariya-comptabilite-68bab61c.koyeb.app` | URL publique Koyeb |
| `KOYEB_SERVICE` | `compta-backend` | Nom du service |
| `KOYEB_REGION` | `fra` (Frankfurt) | Région de déploiement |

---

## 🗄️ Base de données Supabase

### Connexion

| Variable | Valeur | Description |
|----------|--------|-------------|
| `DATABASE_URL` | `postgresql://postgres:***@db.zqrktjysekruhmewygty.supabase.co:5432/postgres` | URL de connexion PostgreSQL |
| `ENABLE_DATABASE` | `true` | Active TypeORM |

### Informations

- **Project ID** : `zqrktjysekruhmewygty`
- **Région** : `eu-central-1` (Europe)
- **Host** : `db.zqrktjysekruhmewygty.supabase.co`
- **Port** : `5432`
- **Database** : `postgres`
- **User** : `postgres`

### Tables

#### `users`
```sql
id SERIAL PRIMARY KEY
firebase_uid VARCHAR(255) UNIQUE NOT NULL
email VARCHAR(255) NOT NULL
created_at TIMESTAMP DEFAULT NOW()
updated_at TIMESTAMP DEFAULT NOW()
```

#### `licenses`
```sql
id SERIAL PRIMARY KEY
user_id INTEGER REFERENCES users(id)
type VARCHAR(50) DEFAULT 'free'
valid_until TIMESTAMPTZ
max_entreprises INTEGER DEFAULT 1
created_at TIMESTAMP DEFAULT NOW()
updated_at TIMESTAMP DEFAULT NOW()
```

---

## 🔥 Firebase Authentication

### Configuration

| Variable | Valeur | Description |
|----------|--------|-------------|
| `FIREBASE_PROJECT_ID` | `compta-3008` | ID du projet Firebase |
| `FIREBASE_CLIENT_EMAIL` | `firebase-adminsdk-fbsvc@compta-3008.iam.gserviceaccount.com` | Email du service account |
| `FIREBASE_PRIVATE_KEY` | Stocké dans secrets Koyeb | Clé privée (multi-lignes) |

### Informations

- **Console** : https://console.firebase.google.com/project/compta-3008
- **Auth Domain** : `compta-3008.firebaseapp.com`
- **Service Account** : `firebase-adminsdk-fbsvc@compta-3008.iam.gserviceaccount.com`

---

## 🔒 JWT (Optionnel)

| Variable | Valeur | Description |
|----------|--------|-------------|
| `JWT_SECRET` | `b1cEcPFaW9usdkboIINOolR6HGkWzRvNjSE7y4nSyh0=` | Secret pour signer les tokens JWT |
| `JWT_EXPIRES_IN` | `1d` | Durée de validité des tokens |

---

## 📡 URLs et Endpoints

### Backend Koyeb

| Endpoint | URL | Description |
|----------|-----|-------------|
| **Base** | `https://actual-mariya-comptabilite-68bab61c.koyeb.app` | URL racine |
| **API** | `https://actual-mariya-comptabilite-68bab61c.koyeb.app/api` | Base API |
| **Health** | `https://actual-mariya-comptabilite-68bab61c.koyeb.app/api/health` | Health check |
| **Auth Me** | `https://actual-mariya-comptabilite-68bab61c.koyeb.app/api/auth/me` | User info |

### Frontend Vercel

| Page | URL | Description |
|------|-----|-------------|
| **App** | `https://gestion3008.vercel.app` | Application principale |
| **Login** | `https://gestion3008.vercel.app/login-firebase` | Page de connexion |
| **Dashboard** | `https://gestion3008.vercel.app/dashboard-firebase` | Dashboard utilisateur |

---

## 🔧 Configuration Koyeb

### Build Settings

| Setting | Value |
|---------|-------|
| **Builder** | Dockerfile |
| **Dockerfile path** | `Dockerfile` |
| **Build context** | `.` |
| **Port** | `8000` |
| **Instance** | Nano (free) |
| **Region** | Frankfurt (fra) |

### Environment Variables (9 variables)

```bash
NODE_ENV=production
PORT=8000
DATABASE_URL=postgresql://postgres:***@db.zqrktjysekruhmewygty.supabase.co:5432/postgres
ENABLE_DATABASE=true
JWT_SECRET=***
JWT_EXPIRES_IN=1d
FIREBASE_PROJECT_ID=compta-3008
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-fbsvc@compta-3008.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

---

## 🔄 Processus de modification

### ⚠️ IMPORTANT : Modifier une configuration

**Si tu dois modifier une variable d'environnement :**

1. **Mettre à jour `.env.lock`** avec la nouvelle valeur
2. **Documenter dans `CHANGELOG.md`** :
   ```markdown
   ## [Version] - Date
   ### Changed
   - DATABASE_URL: Changé de X vers Y (raison: migration Supabase)
   ```
3. **Mettre à jour Koyeb** :
   - Aller sur https://app.koyeb.com
   - Settings → Environment Variables
   - Modifier la variable
   - Save → Redeploy
4. **Mettre à jour ce fichier `CONFIG.md`**
5. **Tester** : `curl https://actual-mariya-comptabilite-68bab61c.koyeb.app/api/health`

### ⚠️ Ajouter une nouvelle variable

1. **Ajouter dans `infra/config/app-config.service.ts`** :
   ```typescript
   getNewConfig(): string {
     return process.env.NEW_CONFIG || 'default';
   }
   ```
2. **Ajouter dans `.env.lock`**
3. **Ajouter dans Koyeb** (Environment Variables)
4. **Documenter ici dans `CONFIG.md`**
5. **Ajouter dans `CHANGELOG.md`**

---

## 🧪 Tests

### Health Check

```bash
curl https://actual-mariya-comptabilite-68bab61c.koyeb.app/api/health
```

**Réponse attendue** :
```json
{
  "status": "ok",
  "timestamp": "2025-11-16T10:46:15.688Z",
  "service": "Backend Cloud - WebSocket Gateway",
  "mode": "gateway-only"
}
```

### Test Auth

```bash
TOKEN="eyJhbGciOiJSUzI1..."

curl -X GET https://actual-mariya-comptabilite-68bab61c.koyeb.app/api/auth/me \
  -H "Authorization: Bearer $TOKEN"
```

---

## 📊 Monitoring

### Koyeb Dashboard

- **Metrics** : https://app.koyeb.com/services/compta-backend/metrics
- **Logs** : https://app.koyeb.com/services/compta-backend/console
- **Status** : https://app.koyeb.com/services/compta-backend

### Supabase Dashboard

- **Database** : https://supabase.com/dashboard/project/zqrktjysekruhmewygty/editor
- **SQL Editor** : https://supabase.com/dashboard/project/zqrktjysekruhmewygty/sql
- **Logs** : https://supabase.com/dashboard/project/zqrktjysekruhmewygty/logs

---

## 🔐 Sécurité

### Secrets à ne JAMAIS committer

- ❌ `FIREBASE_PRIVATE_KEY` (clé privée complète)
- ❌ `DATABASE_URL` avec mot de passe
- ❌ `JWT_SECRET`

### Où stocker les secrets

- ✅ Koyeb Environment Variables (chiffrées)
- ✅ `.env.lock` (avec `***` pour masquer)
- ✅ Gestionnaire de mots de passe (1Password, etc.)

---

## 📝 Historique des modifications

| Date | Variable | Ancienne valeur | Nouvelle valeur | Raison |
|------|----------|-----------------|-----------------|--------|
| 2025-11-16 | Toutes | Railway | Koyeb | Migration Railway → Koyeb |
| 2025-11-16 | DATABASE_URL | PostgreSQL Railway | Supabase | Migration base de données |

---

**Dernière mise à jour** : 2025-11-16
**Auteur** : Alain Nataf
