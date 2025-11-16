# 🔐 Module Auth Firebase

**Authentification Firebase pour le backend cloud (Koyeb)**

---

## 📋 Vue d'ensemble

Ce module gère l'authentification des utilisateurs via **Firebase Authentication** et stocke les données utilisateurs dans **Supabase PostgreSQL**.

**Architecture** : Clean Architecture (Domain-Driven Design)

**Déployé sur** : Koyeb - https://actual-mariya-comptabilite-68bab61c.koyeb.app

---

## 🏗️ Architecture

```
auth-firebase/
├── auth-firebase.module.ts          # Module NestJS principal
├── domain/
│   └── ports/
│       └── auth.port.ts             # Interface IAuthService + types
├── application/
│   └── use-cases/
│       └── verify-user.use-case.ts  # Logique métier : vérifier un utilisateur
├── infra/
│   ├── clients/
│   │   └── firebase-admin.client.ts # Client Firebase Admin SDK
│   ├── services/
│   │   └── firebase-auth.service.ts # Implémentation de IAuthService
│   └── config/
│       └── app-config.service.ts    # Configuration centralisée
├── presentation/
│   ├── controllers/
│   │   └── auth.controller.ts       # Routes API REST
│   └── guards/
│       └── firebase-auth.guard.ts   # Guard NestJS pour protéger les routes
└── supabase-schema.sql              # Schéma base de données
```

---

## 🔄 Flux d'authentification

```
┌──────────────┐
│   Frontend   │
│   (Vercel)   │
└──────┬───────┘
       │ 1. Login Firebase
       │    (email/password)
       ↓
┌──────────────┐
│   Firebase   │
│     Auth     │
└──────┬───────┘
       │ 2. Token JWT
       ↓
┌──────────────┐
│   Frontend   │
└──────┬───────┘
       │ 3. API Call
       │    Authorization: Bearer <token>
       ↓
┌──────────────────────────────────┐
│  Backend Koyeb                   │
│                                  │
│  ┌────────────────────────────┐ │
│  │ FirebaseAuthGuard          │ │ 4. Vérifie le token
│  └────────────┬───────────────┘ │
│               ↓                  │
│  ┌────────────────────────────┐ │
│  │ FirebaseAuthService        │ │ 5. Décode le token
│  └────────────┬───────────────┘ │
│               ↓                  │
│  ┌────────────────────────────┐ │
│  │ VerifyUserUseCase          │ │ 6. Récupère user info
│  └────────────┬───────────────┘ │
└───────────────┼──────────────────┘
                ↓
       ┌────────────────┐
       │   Supabase     │ 7. Stocke/récupère user
       │   PostgreSQL   │
       └────────────────┘
```

---

## 🗄️ Base de données Supabase

### Tables

#### `users`
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  firebase_uid VARCHAR(255) UNIQUE NOT NULL,
  email VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### `licenses`
```sql
CREATE TABLE licenses (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  type VARCHAR(50) DEFAULT 'free',        -- 'free', 'premium', 'enterprise'
  valid_until TIMESTAMPTZ,
  max_entreprises INTEGER DEFAULT 1,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

---

## 🔧 Configuration

### Variables d'environnement Koyeb

```bash
# Firebase
FIREBASE_PROJECT_ID=compta-3008
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-fbsvc@compta-3008.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"

# Supabase
DATABASE_URL=postgresql://postgres:***@db.zqrktjysekruhmewygty.supabase.co:5432/postgres
ENABLE_DATABASE=true

# JWT (optionnel)
JWT_SECRET=***
JWT_EXPIRES_IN=1d

# Serveur
NODE_ENV=production
PORT=8000
```

---

## 📡 API Endpoints

### `GET /api/auth/me`
**Description** : Récupère les informations de l'utilisateur connecté

**Headers** :
```
Authorization: Bearer <firebase_token>
```

**Response** :
```json
{
  "user": {
    "uid": "firebase_uid_123",
    "email": "user@example.com"
  }
}
```

---

## 🛡️ Guard Firebase

### Utilisation dans les controllers

```typescript
import { Controller, Get, UseGuards } from '@nestjs/common';
import { FirebaseAuthGuard } from './presentation/guards/firebase-auth.guard';

@Controller('protected')
export class ProtectedController {
  @UseGuards(FirebaseAuthGuard)
  @Get()
  getProtectedData() {
    return { message: 'Accès autorisé' };
  }
}
```

---

## 🧪 Tests

### Test manuel avec curl

```bash
# 1. Récupérer un token Firebase depuis le frontend
TOKEN="eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9..."

# 2. Tester l'endpoint protégé
curl -X GET https://actual-mariya-comptabilite-68bab61c.koyeb.app/api/auth/me \
  -H "Authorization: Bearer $TOKEN"
```

---

## 📦 Dépendances

```json
{
  "@nestjs/common": "^10.0.0",
  "@nestjs/core": "^10.0.0",
  "firebase-admin": "^12.0.0",
  "typeorm": "^0.3.0",
  "pg": "^8.11.0"
}
```

---

## 🔒 Sécurité

### ✅ Bonnes pratiques implémentées

1. **Isolation de la configuration** : Seul `AppConfigService` lit `process.env`
2. **Tokens d'injection** : Utilise `AUTH_SERVICE_TOKEN` au lieu d'injecter directement `IAuthService`
3. **Validation des tokens** : Vérifie l'authenticité auprès de Firebase
4. **Index de performance** : Index sur `firebase_uid` et `email`
5. **Clean Architecture** : Séparation claire des couches (domain/application/infra/presentation)

### ⚠️ Points d'attention

- Ne jamais exposer `FIREBASE_PRIVATE_KEY` côté client
- Les tokens Firebase expirent après 1h par défaut
- Utiliser HTTPS uniquement en production

---

## 🚀 Déploiement

### Étapes

1. **Push vers GitHub** :
   ```bash
   cd backend-cloud
   git push origin main
   ```

2. **Koyeb redéploie automatiquement**

3. **Vérifier le health check** :
   ```bash
   curl https://actual-mariya-comptabilite-68bab61c.koyeb.app/api/health
   ```

---

## 📚 Ressources

- [Firebase Admin SDK](https://firebase.google.com/docs/admin/setup)
- [NestJS Guards](https://docs.nestjs.com/guards)
- [Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [Supabase Docs](https://supabase.com/docs)

---

## 📝 Historique

- **2025-11-16** : Migration Railway → Koyeb + Supabase
- **2025-11-15** : Création du module auth-firebase avec Clean Architecture
- **2025-11-14** : Premières contraintes architecturales définies

---

## 👥 Maintenance

**Auteur** : Alain Nataf
**Repo GitHub** : https://github.com/alain2907/compta-backend-koyeb
**Déployé sur** : Koyeb (https://actual-mariya-comptabilite-68bab61c.koyeb.app)
