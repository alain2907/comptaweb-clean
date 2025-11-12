# Architecture SaaS Hybride - Points Clés

## 🎯 Principe Fondamental

**Railway = Logique métier uniquement (0 données)**
**SQLite = Données comptables uniquement (toujours en local chez l'utilisateur)**

## 📊 Architecture Détaillée

### Version Web (Vercel)
```
Frontend (Vercel)
    ↓
Backend Cloud (Railway) - Logique métier uniquement
    ↓ WebSocket
Backend Local (machine utilisateur) - SQLite avec données comptables
```

### Version Desktop (Electron)
```
Frontend Local (Electron)
    ↓
Backend Local (machine utilisateur) - SQLite avec données comptables
    ↓ WebSocket
Backend Cloud (Railway) - Logique métier uniquement
```

## 🔒 Principe de Privacy-First

- **Données comptables** : JAMAIS sur Railway, TOUJOURS en local sur la machine de l'utilisateur
- **Railway** : Authentification Firebase, WebSocket, logique métier partagée
- **SQLite** : Base de données locale sur chaque machine utilisateur
- **Multi-utilisateur** : Chaque Firebase UID a son propre backend local isolé

## 🚀 Démarrage Automatique (Electron)

L'application Electron démarre **automatiquement** :
- ✅ Backend local (port 3001)
- ✅ Frontend local (port 3000)
- ✅ Connexion WebSocket à Railway

**Aucune action manuelle requise** de l'utilisateur (comptable).

## 📦 Packaging

- **Version Web** : https://compta-france.vercel.app (déjà déployée)
- **Version Desktop** : Fichier `.app` / `.exe` / `.AppImage` à distribuer

## ⚠️ Important

La page `/configurer-backend` est **uniquement pour Electron** (application desktop).
Sur la version web (Vercel), elle affiche un message "Application Desktop Requise".
