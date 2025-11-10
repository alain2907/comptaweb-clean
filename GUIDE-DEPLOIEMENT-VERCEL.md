# 🚀 Guide de Déploiement Vercel

## Configuration Frontend pour Vercel

### ✅ Fichiers créés

1. **`.env.production`** - Configuration pour la production Vercel
   - `NEXT_PUBLIC_API_MODE=proxy` - Active le mode proxy
   - `NEXT_PUBLIC_CLOUD_API_URL=https://marvelous-joy-production.up.railway.app/api`

2. **`vercel.json`** - Configuration Vercel
   - Framework: Next.js
   - Variables d'environnement automatiques

3. **`dualApiClient.ts` modifié** - Support du mode proxy
   - Détecte automatiquement le mode (`local` ou `proxy`)
   - En mode proxy: route vers `/api/proxy/*` sur Railway
   - Ajoute automatiquement `userId` aux requêtes

---

## 📋 Étapes de déploiement

### Option 1 : Via l'interface web Vercel (Recommandé)

1. **Aller sur [vercel.com](https://vercel.com)**
2. **Se connecter** avec GitHub
3. **Importer le projet** :
   - Cliquer sur "New Project"
   - Sélectionner le repository GitHub
   - Choisir le dossier `/frontend`
4. **Configuration automatique** :
   - Vercel détecte Next.js automatiquement
   - Les variables d'environnement sont lues depuis `.env.production`
5. **Déployer** :
   - Cliquer sur "Deploy"
   - Attendre ~2 minutes

### Option 2 : Via CLI Vercel

```bash
# Installer Vercel CLI
npm install -g vercel

# Se connecter
vercel login

# Déployer depuis le dossier frontend
cd frontend
vercel --prod
```

---

## 🔍 Test local en mode proxy

Avant de déployer, tester localement que le mode proxy fonctionne :

```bash
# Dans le terminal frontend
cd frontend

# Créer .env.local pour forcer le mode proxy localement
echo "NEXT_PUBLIC_API_MODE=proxy" > .env.local
echo "NEXT_PUBLIC_CLOUD_API_URL=https://marvelous-joy-production.up.railway.app/api" >> .env.local

# Redémarrer le serveur
npm run dev
```

Ouvrir http://localhost:3000 et vérifier que :
- Les entreprises s'affichent
- Les requêtes passent par Railway (vérifier dans l'onglet Network)
- L'URL des requêtes contient `/proxy/` et `userId=test-user-1`

---

## ✅ Vérifications post-déploiement

### 1. Vérifier les logs Vercel
- Aller dans le dashboard Vercel
- Onglet "Deployments" → Cliquer sur le déploiement
- Vérifier qu'il n'y a pas d'erreurs de build

### 2. Tester l'application
- Ouvrir l'URL Vercel (ex: `https://votre-app.vercel.app`)
- Ouvrir la console navigateur (F12)
- Vérifier les requêtes réseau :
  ```
  https://marvelous-joy-production.up.railway.app/api/proxy/entreprises?userId=test-user-1
  ```

### 3. Vérifier le backend local
- Le backend local doit être **démarré** sur la machine
- Vérifier dans les logs : `✅ Connecté au serveur Railway`
- Les requêtes depuis Vercel doivent apparaître dans les logs

---

## 🏗️ Architecture finale

```
┌─────────────────────┐
│  Frontend Vercel    │
│  votre-app.vercel.app│
└──────────┬──────────┘
           │ HTTPS (mode proxy)
           ↓
┌─────────────────────────────┐
│  Railway Backend Cloud      │
│  ProxyController            │
│  /api/proxy/*               │
└──────────┬──────────────────┘
           │ WebSocket ↕
           ↓
┌─────────────────────────────┐
│  Backend Local (PC)         │
│  WebSocket Client           │
│  SQLite Database            │
└─────────────────────────────┘
```

---

## 🔧 Variables d'environnement Vercel

À configurer dans le dashboard Vercel (Settings → Environment Variables) :

| Variable | Valeur | Description |
|----------|--------|-------------|
| `NEXT_PUBLIC_API_MODE` | `proxy` | Active le mode proxy |
| `NEXT_PUBLIC_CLOUD_API_URL` | `https://marvelous-joy-production.up.railway.app/api` | URL Railway |

> **Note** : Ces variables sont déjà dans `.env.production`, mais vous pouvez les surcharger dans Vercel si nécessaire.

---

## 🐛 Dépannage

### Problème : Les requêtes ne passent pas par Railway
**Solution** : Vérifier dans la console navigateur que `NEXT_PUBLIC_API_MODE=proxy` est bien défini.

### Problème : Erreur 503 Service Unavailable
**Solution** : Le backend local n'est pas connecté à Railway. Vérifier :
1. Le backend local tourne (`npm run start:dev`)
2. Les logs montrent `✅ Connecté au serveur Railway`
3. Railway affiche `1 client connecté`

### Problème : Les données ne s'affichent pas
**Solution** : Vérifier le userId dans les logs Railway. Doit être `test-user-1`.

---

## 📊 Monitoring

### Logs Railway
```bash
cd backend-cloud
railway logs
```

### Logs Backend Local
```bash
cd backend
npm run start:dev
# Logs en direct dans le terminal
```

### Logs Vercel
- Dashboard Vercel → Deployments → View Logs
- Ou via CLI : `vercel logs`

---

## 🚀 Commande rapide de déploiement

```bash
# 1. Commit les changements
cd /Users/alainnataf/Dropbox/LOGICIEL\ COMPTA/comptabilite-france
git add .
git commit -m "Configuration Vercel avec mode proxy"
git push

# 2. Déployer sur Vercel
cd frontend
vercel --prod
```

---

**Prochaine étape** : Tester localement en mode proxy, puis déployer sur Vercel! 🎉
