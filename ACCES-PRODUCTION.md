# 🌐 Accès à l'Application en Production

## 📍 URLs de Production

### URL Principale (Recommandée)
**https://frontend-2ekmdbq24-alains-projects-9dd030b8.vercel.app**

Cette URL fonctionne directement sans restrictions.

### URL Alias (Peut avoir des restrictions SSO)
**https://gestion.vercel.app**

⚠️ **Attention** : Si vous voyez une page de login Vercel (`vercel.com/login?next=...`), c'est que la protection Vercel Deployment Protection est activée.

---

## 🔓 Désactiver la Protection Vercel (si nécessaire)

Si `gestion.vercel.app` redirige vers une page de login Vercel :

### Via Dashboard Vercel

1. Allez sur https://vercel.com/dashboard
2. Sélectionnez le projet **"frontend"**
3. Cliquez sur **Settings** (dans le menu de gauche)
4. Allez dans **Deployment Protection**
5. Désactivez :
   - ❌ "Vercel Authentication"
   - ❌ "Password Protection"
6. Sauvegardez les changements

---

## ✅ Vérification de l'Application

### 1. Test de Connexion Backend

Vérifiez que le backend local est connecté à Railway :

```bash
curl https://marvelous-joy-production.up.railway.app/api/proxy/health
```

**Résultat attendu** :
```json
{
  "ok": true,
  "wsConnected": true,
  "connectedClients": 1
}
```

### 2. Test des Données SQLite

Vérifiez que les entreprises sont accessibles :

```bash
curl "https://marvelous-joy-production.up.railway.app/api/proxy/entreprises?userId=test-user-1"
```

**Résultat attendu** : Liste des entreprises (71B PRODUCTIONS, BLUEBIRD EVOLUTION)

### 3. Test Frontend

Ouvrez dans votre navigateur :
- https://frontend-2ekmdbq24-alains-projects-9dd030b8.vercel.app
- Vous devriez voir la page de login de votre application
- Après login, vous devriez voir vos données SQLite

---

## 🏗️ Architecture en Production

```
Frontend (Vercel)
  https://gestion.vercel.app
         ↓
    Mode PROXY activé
    (NEXT_PUBLIC_API_MODE=proxy)
         ↓
Backend Cloud (Railway)
  https://marvelous-joy-production.up.railway.app
         ↓
    WebSocket bidirectionnel
         ↓
Backend Local (Votre PC)
  http://localhost:3001
         ↓
    SQLite Database
  ./data/compta.db
```

---

## ⚠️ Prérequis IMPORTANTS

### Le Backend Local DOIT être démarré

Pour que l'application fonctionne depuis Vercel, **le backend local doit tourner sur votre machine** :

```bash
cd /Users/alainnataf/Dropbox/LOGICIEL\ COMPTA/comptabilite-france/backend
npm run start:dev
```

**Vérifier dans les logs** :
```
✅ Connecté au serveur Railway
```

### Variables d'Environnement Backend Local

Fichier : `backend/.env`

```env
CLOUD_API_URL=https://marvelous-joy-production.up.railway.app/api
USER_ID=test-user-1
MACHINE_KEY=test-machine-1
```

---

## 🐛 Dépannage

### Problème : "Aucun dossier disponible"

**Cause** : Le backend local n'est pas connecté à Railway

**Solution** :
1. Vérifier que le backend local tourne
2. Vérifier les logs : doit afficher "✅ Connecté au serveur Railway"
3. Vérifier Railway : `curl https://marvelous-joy-production.up.railway.app/api/proxy/health`
4. Si `connectedClients: 0`, redémarrer le backend local

### Problème : Erreur CORS

**Cause** : L'application essaie d'accéder à `localhost:3001` au lieu de Railway

**Solution** :
1. Vider le cache navigateur (Ctrl+Shift+R ou Cmd+Shift+R)
2. Vérifier en mode navigation privée
3. Vérifier que le déploiement Vercel est le dernier (voir commit hash)

### Problème : Redirection vers vercel.com/login

**Cause** : Protection Vercel Deployment Protection activée

**Solution** :
1. Utiliser l'URL directe : https://frontend-2ekmdbq24-alains-projects-9dd030b8.vercel.app
2. Ou désactiver la protection dans les settings Vercel (voir ci-dessus)

### Problème : Timeout / 503 Service Unavailable

**Cause** : Le backend local ne répond pas ou n'est pas connecté

**Solution** :
1. Redémarrer le backend local
2. Vérifier que le port 3001 n'est pas utilisé par une autre application
3. Vérifier la connexion internet (WebSocket nécessite une connexion stable)

---

## 📊 Monitoring

### Logs Backend Local

```bash
cd /Users/alainnataf/Dropbox/LOGICIEL\ COMPTA/comptabilite-france/backend
npm run start:dev
```

**Chercher dans les logs** :
- `✅ Connecté au serveur Railway` → Backend connecté ✅
- `❌ Erreur de connexion` → Problème de connexion ❌

### Logs Railway

```bash
cd /Users/alainnataf/Dropbox/LOGICIEL\ COMPTA/comptabilite-france/backend-cloud
railway logs
```

**Chercher dans les logs** :
- `Client connected` → Client WebSocket connecté ✅
- `Client disconnected` → Client déconnecté ❌

### Logs Vercel

Via dashboard : https://vercel.com/alains-projects-9dd030b8/frontend → Deployments → Logs

---

## 🎯 URLs Utiles

| Service | URL |
|---------|-----|
| **Frontend Production** | https://frontend-2ekmdbq24-alains-projects-9dd030b8.vercel.app |
| **Frontend Alias** | https://gestion.vercel.app |
| **Backend Railway** | https://marvelous-joy-production.up.railway.app |
| **Health Check Proxy** | https://marvelous-joy-production.up.railway.app/api/proxy/health |
| **Dashboard Vercel** | https://vercel.com/dashboard |
| **Dashboard Railway** | https://railway.app |

---

**Date de mise à jour** : 10 novembre 2025
