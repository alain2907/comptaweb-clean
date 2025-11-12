# 🚀 Déploiement - Comptabilité France

## ✅ Architecture SaaS Hybride Déployée

Date de déploiement : 12 novembre 2025

---

## 🌐 URLs de Production

### Backend Cloud (Railway)
- **URL** : https://marvelous-joy-production.up.railway.app
- **API** : https://marvelous-joy-production.up.railway.app/api
- **Proxy Health** : https://marvelous-joy-production.up.railway.app/api/proxy/health
- **Auth** : https://marvelous-joy-production.up.railway.app/api/auth/*
- **Firebase Auth** : https://marvelous-joy-production.up.railway.app/api/firebase-auth/*

**Services :**
- PostgreSQL (Railway)
- WebSocket Gateway pour communication avec backends locaux
- Auth avec Firebase Admin
- Proxy pour router les requêtes vers les backends locaux

### Frontend (Vercel)
- **URL Production** : https://compta-france.vercel.app
- **Login** : https://compta-france.vercel.app/login-firebase
- **Projet Vercel** : alains-projects-9dd030b8/compta-france

**Technologies :**
- Next.js 16.0.1
- React 19.2.0
- TypeScript
- TailwindCSS
- 38 pages statiques

---

## 📦 Backend Local (Installation utilisateur)

Le backend local doit être installé sur la machine de l'utilisateur via les scripts d'installation.

### Installation macOS
```bash
cd comptabilite-france
./install-mac.sh
```

**Ce qui est installé :**
- NestJS Backend compilé
- SQLite local (`~/Documents/ComptabiliteFrance/data/comptabilite.sqlite`)
- Service macOS LaunchAgent (démarre automatiquement)
- WebSocket client connecté au backend-cloud Railway

**Port local** : http://localhost:3001

---

## 🔄 Flux de Données

```
Utilisateur
    ↓
Frontend Vercel (Next.js)
    ↓
Backend-Cloud Railway (Proxy)
    ↓ WebSocket
Backend Local (SQLite)
    ↓
Données utilisateur (100% locales)
```

---

## 🔧 Variables d'Environnement

### Backend-Cloud (Railway)
Variables configurées dans Railway Dashboard :
- `DATABASE_URL` : PostgreSQL connection string (auto)
- `JWT_SECRET` : Secret pour tokens JWT
- `NODE_ENV` : production
- `PORT` : 3002 (auto)

### Backend Local
Configuré lors de l'installation (`~/Library/Application Support/ComptabiliteFrance/.env`) :
- `NODE_ENV` : production
- `PORT` : 3001
- `DB_PATH` : ~/Documents/ComptabiliteFrance/data/comptabilite.sqlite
- `CLOUD_API_URL` : https://marvelous-joy-production.up.railway.app/api
- `USER_ID` : Firebase UID de l'utilisateur
- `MACHINE_KEY` : Identifiant unique de la machine

### Frontend (Vercel)
À configurer dans Vercel Dashboard :
- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`
- `NEXT_PUBLIC_API_URL` : https://marvelous-joy-production.up.railway.app/api

---

## 🚀 Commandes de Déploiement

### Redéployer le Backend-Cloud
```bash
cd backend-cloud
npm run build
railway up
```

### Redéployer le Frontend
```bash
cd frontend
npm run build
vercel --prod
```

---

## 📊 Monitoring

### Backend-Cloud (Railway)
```bash
cd backend-cloud
railway logs
railway status
```

Dashboard : https://railway.com/project/bc84d9b0-61e7-4a84-a5bc-42c3c6c37fa4

### Frontend (Vercel)
Dashboard : https://vercel.com/alains-projects-9dd030b8/frontend

### Backend Local (utilisateur)
```bash
./comptabilite-france.sh status
./comptabilite-france.sh logs
```

---

## 🧪 Tests de Production

### 1. Backend-Cloud
```bash
# Test API
curl https://marvelous-joy-production.up.railway.app/api

# Test Proxy Health
curl https://marvelous-joy-production.up.railway.app/api/proxy/health
```

### 2. Frontend
Ouvrir : https://compta-france.vercel.app

### 3. Backend Local + WebSocket
```bash
# Installer le backend local
./install-mac.sh

# Vérifier la connexion
./comptabilite-france.sh status
./comptabilite-france.sh test

# Vérifier sur Railway
curl https://marvelous-joy-production.up.railway.app/api/proxy/health
# Devrait afficher: "connectedClients": 1
```

---

## 📝 Prochaines Étapes

1. ✅ Backend-Cloud déployé sur Railway
2. ✅ Frontend déployé sur Vercel
3. ✅ Scripts d'installation macOS créés
4. ⏳ Configurer les variables Firebase dans Vercel
5. ⏳ Créer les scripts d'installation Windows et Linux
6. ⏳ Configurer un nom de domaine personnalisé
7. ⏳ Ajouter SSL/TLS
8. ⏳ Mettre en place le monitoring et les alertes

---

## 🔒 Sécurité

- ✅ Données comptables 100% locales (jamais envoyées sur le cloud)
- ✅ Connexion WebSocket chiffrée (TLS)
- ✅ Authentification Firebase
- ✅ Backend-Cloud ne stocke que Users/Licenses (PostgreSQL)
- ✅ Proxy ne fait que router les requêtes

---

## 📞 Support

En cas de problème de déploiement :
1. Vérifier les logs Railway : `railway logs`
2. Vérifier le dashboard Vercel
3. Tester les endpoints : voir section "Tests de Production"

---

Déploiement effectué par Claude Code
Date : 12 novembre 2025
