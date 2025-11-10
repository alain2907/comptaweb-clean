# 🚀 Architecture SaaS Déployée - Comptabilité France

## ✅ État du Déploiement - OPÉRATIONNEL

**Date de déploiement** : 10 novembre 2025

---

## 🏗️ Architecture Complète

```
┌─────────────────────────────────────────────────┐
│         FRONTEND VERCEL (Production)            │
│  https://frontend-c9n7ey18e-alains-projects-    │
│         9dd030b8.vercel.app                     │
│                                                  │
│  - Next.js 16.0.1                               │
│  - Mode: PROXY                                  │
│  - 36 pages statiques générées                  │
└──────────────────┬──────────────────────────────┘
                   │
                   │ HTTPS
                   │ (mode proxy: NEXT_PUBLIC_API_MODE=proxy)
                   ↓
┌─────────────────────────────────────────────────┐
│       BACKEND CLOUD RAILWAY (Production)        │
│  https://marvelous-joy-production.up.railway.app│
│                                                  │
│  - NestJS + PostgreSQL                          │
│  - ProxyController (/api/proxy/*)               │
│  - WebSocket Gateway (/client namespace)        │
│  - Gestion authentification/licences            │
└──────────────────┬──────────────────────────────┘
                   │
                   │ WebSocket bidirectionnel
                   │ (Socket.io avec fallback polling)
                   ↓
┌─────────────────────────────────────────────────┐
│        BACKEND LOCAL (Machine utilisateur)      │
│            http://localhost:3001                │
│                                                  │
│  - NestJS + TypeORM                             │
│  - SQLite (données comptables locales)          │
│  - WebSocket Client Service                     │
│  - Services métier (Entreprises, Écritures...)  │
└─────────────────────────────────────────────────┘
```

---

## 📊 Flux de Données

### Exemple : Récupérer les entreprises depuis Vercel

1. **Utilisateur** ouvre l'app Vercel : `https://frontend-c9n7ey18e-alains-projects-9dd030b8.vercel.app`

2. **Frontend** (mode proxy) appelle :
   ```
   GET https://marvelous-joy-production.up.railway.app/api/proxy/entreprises?userId=test-user-1
   ```

3. **Railway ProxyController** reçoit la requête :
   - Identifie le `userId=test-user-1`
   - Trouve le WebSocket client correspondant
   - Envoie une commande WebSocket :
   ```json
   {
     "commandId": "cmd-1699...",
     "command": "entreprises:list",
     "params": {}
   }
   ```

4. **Backend Local** reçoit la commande via WebSocket :
   - Exécute `entreprisesService.findAll()`
   - Lit les données dans SQLite
   - Retourne le résultat via WebSocket :
   ```json
   {
     "commandId": "cmd-1699...",
     "result": [
       {"id": 3, "raison_sociale": "71B PRODUCTIONS", ...},
       {"id": 2, "raison_sociale": "BLUEBIRD EVOLUTION", ...}
     ]
   }
   ```

5. **Railway ProxyController** :
   - Reçoit la réponse WebSocket
   - Retourne au frontend en HTTP :
   ```json
   [
     {"id": 3, "raison_sociale": "71B PRODUCTIONS", ...},
     {"id": 2, "raison_sociale": "BLUEBIRD EVOLUTION", ...}
   ]
   ```

6. **Frontend** affiche les données à l'utilisateur

---

## 🔧 Configuration de Production

### Frontend Vercel

**Variables d'environnement** (`.env.production`) :
```env
NEXT_PUBLIC_API_MODE=proxy
NEXT_PUBLIC_CLOUD_API_URL=https://marvelous-joy-production.up.railway.app/api
```

**Configuration Vercel** (`vercel.json`) :
```json
{
  "framework": "nextjs",
  "buildCommand": "npm run build",
  "env": {
    "NEXT_PUBLIC_API_MODE": "proxy",
    "NEXT_PUBLIC_CLOUD_API_URL": "https://marvelous-joy-production.up.railway.app/api"
  }
}
```

### Backend Cloud Railway

**Variables d'environnement** :
```env
DATABASE_URL=postgresql://...
PORT=3000
NODE_ENV=production
```

**Services déployés** :
- ✅ ProxyController (`/api/proxy/*`)
- ✅ ClientGateway (WebSocket `/client`)
- ✅ AuthController (`/api/auth/*`)
- ✅ LicensesController (`/api/licenses/*`)

### Backend Local (Machine utilisateur)

**Variables d'environnement** (`.env`) :
```env
DATABASE_PATH=./data/compta.db
CLOUD_API_URL=https://marvelous-joy-production.up.railway.app/api
USER_ID=test-user-1
MACHINE_KEY=test-machine-1
```

**Services actifs** :
- ✅ WebSocket Client (connecté à Railway)
- ✅ Tous les services métier (Entreprises, Écritures, Comptes...)
- ✅ SQLite locale

---

## ✅ Tests de Validation

### 1. Health Check Railway
```bash
curl https://marvelous-joy-production.up.railway.app/api/proxy/health
```
**Résultat** :
```json
{
  "ok": true,
  "wsConnected": true,
  "connectedClients": 1,
  "clients": [
    {
      "userId": "test-user-1",
      "machineKey": "test-machine-1",
      "connectedAt": "2025-11-10T10:02:25.401Z"
    }
  ]
}
```

### 2. Récupération des Entreprises via Proxy
```bash
curl "https://marvelous-joy-production.up.railway.app/api/proxy/entreprises?userId=test-user-1"
```
**Résultat** :
```json
[
  {
    "id": 3,
    "raison_sociale": "71B PRODUCTIONS",
    "forme_juridique": "SASU",
    "actif": true,
    "exercices": [...]
  },
  {
    "id": 2,
    "raison_sociale": "BLUEBIRD EVOLUTION",
    "actif": true,
    "exercices": [...]
  }
]
```

### 3. Vérification du Site Vercel
```bash
curl https://frontend-c9n7ey18e-alains-projects-9dd030b8.vercel.app
```
**Résultat** : ✅ Page HTML retournée avec succès

---

## 📝 URLs de Production

| Service | URL | Statut |
|---------|-----|--------|
| **Frontend Vercel** | https://frontend-c9n7ey18e-alains-projects-9dd030b8.vercel.app | ✅ Actif |
| **Backend Railway** | https://marvelous-joy-production.up.railway.app | ✅ Actif |
| **Backend Local** | http://localhost:3001 | ✅ Actif (doit tourner sur le PC) |

---

## 🔐 Sécurité et Prochaines Étapes

### ⚠️ État Actuel (MVP Test)
- **Authentification** : Désactivée sur ProxyController (pour tests)
- **userId** : Hardcodé `test-user-1` (pour tests)
- **machineKey** : Hardcodé `test-machine-1` (pour tests)

### 🎯 Prochaines Améliorations

#### Phase 3 : Sécurité
1. [ ] Activer JWT sur ProxyController
2. [ ] Implémenter système userId réel (Firebase Auth)
3. [ ] Générer machineKey unique par installation
4. [ ] Encryption des communications WebSocket
5. [ ] Rate limiting sur les endpoints proxy

#### Phase 4 : Fonctionnalités Avancées
1. [ ] Multi-utilisateurs simultanés
2. [ ] Sync offline/online
3. [ ] Backup automatique cloud
4. [ ] Monitoring et alertes
5. [ ] Analytics d'utilisation

---

## 🚨 Prérequis pour Utiliser l'Application

### Pour que l'application Vercel fonctionne :

1. **Le backend local DOIT être démarré** sur la machine :
   ```bash
   cd comptabilite-france/backend
   npm run start:dev
   ```

2. **Vérifier la connexion WebSocket** :
   - Regarder les logs du backend local
   - Doit afficher : `✅ Connecté au serveur Railway`

3. **Vérifier Railway** :
   ```bash
   curl https://marvelous-joy-production.up.railway.app/api/proxy/health
   ```
   - Doit retourner : `"wsConnected": true`

### En cas de problème :

- **503 Service Unavailable** → Backend local non démarré ou non connecté
- **Timeout** → Vérifier la connexion internet
- **401 Unauthorized** → JWT activé mais non configuré (désactivé pour l'instant)

---

## 📚 Documentation Associée

- [GUIDE-DEPLOIEMENT-VERCEL.md](./GUIDE-DEPLOIEMENT-VERCEL.md) - Guide complet de déploiement
- [ARCHITECTURE-WEBSOCKET.md](./ARCHITECTURE-WEBSOCKET.md) - Architecture WebSocket détaillée
- [API-PROXY-ENDPOINTS.md](./API-PROXY-ENDPOINTS.md) - Documentation des endpoints proxy
- [DEPLOIEMENT-STATUS.md](./DEPLOIEMENT-STATUS.md) - Statut détaillé du déploiement

---

## 🎉 Conclusion

**L'architecture SaaS hybride est opérationnelle!**

- ✅ Frontend accessible mondialement via Vercel
- ✅ Backend cloud Railway pour la logique métier
- ✅ Données SQLite restent en local (privacy-first)
- ✅ Communication temps réel via WebSocket
- ✅ Architecture scalable et sécurisable

**Date de mise en production** : 10 novembre 2025
**Version** : 1.0.0-MVP
