# 🔒 Configuration Master - Architecture Blindée

**Date de création** : 15 novembre 2025
**Objectif** : Configuration centralisée et isolée par module

---

## 🎯 Architecture

```
Frontend Vercel → Railway (WebSocket Proxy) → Backend Local (SQLite)
```

---

## 📦 MODULE 1 : Backend Railway (WebSocket Proxy)

**Dossier** : `comptabilite-france/backend-cloud/`
**Déployé sur** : Railway
**URL Production** : `https://comptabilite-france-backend-production.up.railway.app`
**Projet Railway** : `comptabilite-france-backend`
**ID Projet** : `13eda484-d8c5-44b6-96d8-7bd56085ef6e`

### Rôle
- Gateway WebSocket pour connecter les backends locaux
- Proxy HTTP → WebSocket pour router les requêtes
- Auth Firebase (users/licenses) - OPTIONNEL

### Variables d'environnement Railway
```bash
NODE_ENV=production
ENABLE_DATABASE=false  # Mode Gateway pur (pas de PostgreSQL)
CORS_ORIGINS=["https://compta-france.vercel.app"]
```

### Dépendances
- ❌ Aucune base de données
- ✅ Socket.IO pour WebSocket
- ✅ Firebase Admin (optionnel si ENABLE_DATABASE=true)

### Fichiers de config
- `.env` : LOCAL uniquement (ignoré en production)
- `railway.toml` : Config Railway
- `nixpacks.toml` : Force Node 20

### ⚠️ NE JAMAIS TOUCHER
- `src/gateway/client.gateway.ts` - Gateway WebSocket
- `src/proxy/proxy.controller.ts` - Proxy HTTP

---

## 📦 MODULE 2 : Backend Local (SQLite)

**Dossier** : `comptabilite-france/backend/`
**Tourne sur** : Machine utilisateur (macOS LaunchAgent)
**Port** : `3001`
**Base SQLite** : `./data/comptabilite.sqlite` (relatif au dossier backend)

### Rôle
- Se connecte à Railway via WebSocket
- Exécute les commandes sur SQLite local
- Renvoie les résultats via WebSocket

### Variables d'environnement (.env)
```bash
# Database
DB_PATH=./data/comptabilite.sqlite

# Server
PORT=3001

# WebSocket - Connexion au serveur Railway
CLOUD_API_URL=https://comptabilite-france-backend-production.up.railway.app/api
USER_ID=test-user-1
MACHINE_KEY=test-machine-1
```

### Dépendances
- ✅ SQLite local
- ✅ Socket.IO client
- ✅ TypeORM (pour SQLite uniquement)

### Fichiers de config
- `.env` : Configuration locale

### ⚠️ NE JAMAIS TOUCHER
- `src/websocket-client/websocket-client.service.ts` - Client WebSocket

---

## 📦 MODULE 3 : Frontend Vercel

**Dossier** : `comptabilite-france/frontend/`
**Déployé sur** : Vercel
**URL Production** : `https://compta-france.vercel.app`
**Projet Vercel** : `alains-projects-9dd030b8/compta-france`

### Rôle
- Interface utilisateur Next.js
- Envoie requêtes à Railway via mode proxy
- Authentification Firebase client

### Variables d'environnement Vercel
```bash
NEXT_PUBLIC_API_MODE=proxy
NEXT_PUBLIC_CLOUD_API_URL=https://comptabilite-france-backend-production.up.railway.app/api
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyDLo9WiL2rZPgKY3l_1QsUxue4nuVX2o7s
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=compta-3008.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=compta-3008
```

### Dépendances
- ✅ Railway (pour les requêtes API)
- ✅ Firebase Auth (authentification utilisateur)

### Fichiers de config
- `vercel.json` : Variables Vercel (SOURCE DE VÉRITÉ)
- `.env.production` : DOIT être identique à vercel.json
- `.env.local` : Dev local uniquement

### ⚠️ NE JAMAIS TOUCHER
- `src/lib/dualApiClient.ts` - Client API dual (local/cloud)

---

## 🔧 Processus de modification

### Si vous devez changer l'URL Railway

1. **Mettre à jour MODULE 1 (Backend Railway)**
   - Redéployer sur Railway
   - Noter la nouvelle URL

2. **Mettre à jour MODULE 2 (Backend Local)**
   - Éditer `comptabilite-france/backend/.env`
   - Ligne `CLOUD_API_URL=...`
   - Redémarrer le backend local

3. **Mettre à jour MODULE 3 (Frontend)**
   - Éditer `comptabilite-france/frontend/vercel.json`
   - Ligne `NEXT_PUBLIC_CLOUD_API_URL`
   - Éditer `comptabilite-france/frontend/.env.production` (identique)
   - Push sur GitHub → Vercel redéploie auto

4. **Mettre à jour ce fichier (CONFIG-MASTER.md)**
   - Ligne 15 : URL Production
   - Ligne 40 : CLOUD_API_URL
   - Ligne 77 : NEXT_PUBLIC_CLOUD_API_URL

### Si vous devez changer l'URL Vercel

1. **Mettre à jour MODULE 1 (Backend Railway)**
   - Variables Railway : `CORS_ORIGINS`

2. **Mettre à jour ce fichier (CONFIG-MASTER.md)**
   - Ligne 67 : URL Production
   - Ligne 26 : CORS_ORIGINS

---

## ✅ Checklist de santé

### Backend Railway
```bash
curl https://comptabilite-france-backend-production.up.railway.app/api
# Doit retourner: Hello World!

curl https://comptabilite-france-backend-production.up.railway.app/api/proxy/health
# Doit retourner: {"ok":true,"wsConnected":true|false,...}
```

### Backend Local
```bash
curl http://localhost:3001/api
# Doit retourner: Hello World!

tail -f ~/Library/Logs/ComptabiliteFrance/backend.log
# Doit afficher: ✅ Connecté au serveur Railway
```

### Frontend Vercel
```bash
curl https://compta-france.vercel.app
# Doit retourner: HTML de la page

# Tester dans navigateur:
# https://compta-france.vercel.app/login-firebase
```

---

## 🚨 En cas de problème

1. **Toujours vérifier CONFIG-MASTER.md en premier**
2. **Ne JAMAIS modifier un module sans mettre à jour les 3 autres**
3. **Toujours tester avec les commandes de la Checklist**
4. **En cas de doute : NE RIEN TOUCHER**

---

**Dernière mise à jour** : 15 novembre 2025 22:15
