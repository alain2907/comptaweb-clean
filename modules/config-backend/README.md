# Module Config Backend

Module NestJS pour la configuration automatique du backend local.

## Fonctionnalités

- **GET /api/config-backend/status** : Vérifie le statut de la configuration (userId, machineKey, mode test/production)
- **POST /api/config-backend/configure** : Configure automatiquement le backend avec le Firebase UID de l'utilisateur
- **POST /api/config-backend/restart** : Redémarre le backend

## Fichiers

- `config-backend.controller.ts` : Endpoints API REST
- `config-backend.service.ts` : Logique métier (modification du .env, redémarrage)
- `config-backend.module.ts` : Module NestJS

## Installation

1. Copier le dossier `src/` dans `backend/src/config-backend/`
2. Importer le module dans `app.module.ts` :

```typescript
import { ConfigBackendModule } from './config-backend/config-backend.module';

@Module({
  imports: [
    // ... autres modules
    ConfigBackendModule,
  ],
})
export class AppModule {}
```

## Utilisation

L'utilisateur envoie son Firebase UID via POST à `/api/config-backend/configure`.
Le service met à jour le fichier `.env` avec :
- `USER_ID=<firebase-uid>`
- `MACHINE_KEY=<generated-unique-key>`

Le backend redémarre automatiquement après 2 secondes.

## Architecture SaaS Hybride

Ce module permet l'isolation multi-utilisateur dans l'architecture SaaS Hybride :
- Chaque utilisateur a son propre backend local (SQLite)
- Chaque backend se connecte à Railway avec un userId unique
- Railway route les requêtes vers le bon backend selon le userId
