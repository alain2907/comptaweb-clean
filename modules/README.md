# Modules

Ce dossier contient tous les modules standalone du projet de comptabilité.

## Structure

```
modules/
├── auth-backend/         # Module d'authentification Firebase (NestJS + Railway)
├── auth-frontend/        # Module d'authentification Firebase (Next.js + Vercel)
└── [futurs modules]/     # Autres modules à venir
```

## Modules existants

### 🔥 auth-backend / auth-frontend
- **Type**: Authentification Firebase
- **Backend**: NestJS + Firebase Admin SDK + PostgreSQL
- **Frontend**: Next.js + Firebase Client SDK
- **Déploiement**: Railway (backend) + Vercel (frontend)
- **Status**: ✅ Déployé en production
- **URLs**:
  - Backend: https://marvelous-joy-production.up.railway.app/api/firebase-auth/me
  - Frontend: https://compta-france.vercel.app/login-firebase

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
