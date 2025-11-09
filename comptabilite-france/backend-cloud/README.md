# Backend Cloud - Authentification & Licences

Backend cloud pour gérer l'authentification et les licences de l'application SaaS Comptabilité France.

## 🎯 Rôle

Ce backend gère :
- ✅ Authentification des utilisateurs (signup/login)
- ✅ Gestion des licences (trial, active, expired, cancelled)
- ✅ Vérification des licences pour les backends locaux
- ✅ Monitoring des installations actives (healthcheck)
- ✅ Plans d'abonnement (Free, Basic, Pro)

## 🏗️ Architecture

```
Backend Cloud (PostgreSQL)
    ↓
Entités :
- User : Utilisateurs avec email/password
- License : Licences liées aux users avec statut/expiration
    ↓
API REST exposée sur port 3002
```

## 📦 Installation

### Prérequis
- Node.js >= 18
- PostgreSQL >= 13 (local ou cloud)

### Installation des dépendances
```bash
npm install
```

### Configuration

Le fichier `.env` existe déjà à la racine de `backend-cloud/`.
Modifier si nécessaire :

```env
DATABASE_URL=postgresql://user:password@localhost:5432/comptabilite_cloud
JWT_SECRET=your-super-secret-jwt-key
PORT=3002
```

## 🚀 Démarrage

```bash
npm run start:dev
```

Backend disponible sur http://localhost:3002

## 📊 Base de Données

### PostgreSQL local (dev)
```bash
# macOS avec Homebrew
brew install postgresql
brew services start postgresql
createdb comptabilite_cloud
```

### PostgreSQL cloud (prod recommandé)
- **Supabase** : https://supabase.com
- **Neon** : https://neon.tech
- **Railway** : https://railway.app

## 🔐 Entités créées

✅ **User** (id, email, password, firstName, lastName, createdAt...)
✅ **License** (id, userId, status, plan, expiresAt, machineKey...)

## 📈 Prochaines étapes

Voir [TODOLIST-SAAS.md](../TODOLIST-SAAS.md) pour la suite du développement.
