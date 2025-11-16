# Modules

Ce dossier contient tous les modules standalone du projet de comptabilité.

## Structure

```
modules/
├── auth-firebase/                    # ⭐ Module Auth Firebase (Clean Architecture)
├── auth-backend/                     # Auth Firebase legacy (deprecated)
├── auth-frontend/                    # Auth Firebase frontend
├── gestion-entreprises-backend/      # Gestion entreprises backend
├── gestion-entreprises-frontend/     # Gestion entreprises frontend
├── config-backend/                   # Configuration backend
├── config-frontend/                  # Configuration frontend
├── dashboard-entreprise/             # Dashboard entreprise
├── installer-backend/                # Installeur Mac
├── journaux/                         # Module journaux comptables
├── plan-comptable/                   # Plan comptable français
├── saisie-ecritures/                 # Saisie des écritures
└── electron/                         # Application Electron
```

## Modules existants

### 🔐 auth-firebase (NOUVEAU)
- **Type**: Authentification Firebase + Supabase
- **Architecture**: Clean Architecture (Domain-Driven Design)
- **Stack**: NestJS + Firebase Admin SDK + Supabase PostgreSQL
- **Déploiement**: Koyeb (backend cloud)
- **Status**: ✅ Déployé en production
- **URL**: https://actual-mariya-comptabilite-68bab61c.koyeb.app
- **Doc**: [modules/auth-firebase/README.md](auth-firebase/README.md)

### 🔥 auth-backend / auth-frontend (LEGACY)
- **Type**: Authentification Firebase
- **Backend**: NestJS + Firebase Admin SDK + PostgreSQL
- **Frontend**: Next.js + Firebase Client SDK
- **Déploiement**: Railway (backend) + Vercel (frontend)
- **Status**: ⚠️ Deprecated - Migré vers auth-firebase + Koyeb

## Convention

Chaque module doit être:
- **Standalone**: Peut fonctionner indépendamment
- **Déployable**: Avec son propre workflow de déploiement
- **Documenté**: Avec un README.md expliquant son usage
- **Versionné**: Dans son propre repo Git (optionnel)

## Prochains modules

- Module comptabilité (déjà intégré dans comptabilite-france/)
- Module facturation
- Module reporting
- etc.
