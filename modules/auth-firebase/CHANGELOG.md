# Changelog

Toutes les modifications notables du module `auth-firebase` seront documentées dans ce fichier.

Le format est basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/),
et ce projet adhère au [Semantic Versioning](https://semver.org/lang/fr/).

---

## [1.0.0] - 2025-11-16

### 🎉 Initial Release - Migration Railway → Koyeb + Supabase

#### Added
- ✅ Module `AuthFirebaseModule` avec Clean Architecture
- ✅ Architecture en couches (Domain / Application / Infrastructure / Presentation)
- ✅ Interface `IAuthService` dans le domain layer
- ✅ Use case `VerifyUserUseCase` pour la logique métier
- ✅ Service `FirebaseAuthService` implémentant `IAuthService`
- ✅ Client `FirebaseAdminClient` pour Firebase Admin SDK
- ✅ Guard `FirebaseAuthGuard` pour protéger les routes
- ✅ Controller `AuthController` avec endpoint `/api/auth/me`
- ✅ Configuration centralisée via `AppConfigService`
- ✅ Injection par token avec `AUTH_SERVICE_TOKEN`
- ✅ Base de données Supabase PostgreSQL
- ✅ Tables `users` et `licenses` avec index
- ✅ Déploiement sur Koyeb (Frankfurt)
- ✅ Documentation complète (README.md, CONFIG.md, CONTRAINTES.md)

#### Infrastructure
- **Platform** : Koyeb
- **Region** : Frankfurt (fra)
- **Service** : compta-backend
- **URL** : https://actual-mariya-comptabilite-68bab61c.koyeb.app
- **Database** : Supabase PostgreSQL (eu-central-1)
- **Auth** : Firebase Authentication (compta-3008)

#### Configuration
- `NODE_ENV` = production
- `PORT` = 8000
- `DATABASE_URL` = Supabase PostgreSQL
- `ENABLE_DATABASE` = true
- `FIREBASE_PROJECT_ID` = compta-3008
- `FIREBASE_CLIENT_EMAIL` = firebase-adminsdk-fbsvc@compta-3008.iam.gserviceaccount.com
- `JWT_SECRET` = b1cEcPFaW9usdkboIINOolR6HGkWzRvNjSE7y4nSyh0=
- `JWT_EXPIRES_IN` = 1d

#### Dependencies
```json
{
  "@nestjs/common": "^10.0.0",
  "@nestjs/core": "^10.0.0",
  "@nestjs/typeorm": "^10.0.0",
  "firebase-admin": "^12.0.0",
  "typeorm": "^0.3.0",
  "pg": "^8.11.0"
}
```

#### Migrations
- **From** : Railway (marvelous-joy-production.up.railway.app)
- **To** : Koyeb (actual-mariya-comptabilite-68bab61c.koyeb.app)
- **Database From** : Railway PostgreSQL
- **Database To** : Supabase PostgreSQL (zqrktjysekruhmewygty)

#### Breaking Changes
- ❌ Railway URLs obsolètes
- ❌ Ancien module `auth-backend` deprecated
- ✅ Nouvelles URLs Koyeb à utiliser partout

---

## Format du Changelog

### Types de changements
- `Added` : Nouvelles fonctionnalités
- `Changed` : Modifications de fonctionnalités existantes
- `Deprecated` : Fonctionnalités bientôt supprimées
- `Removed` : Fonctionnalités supprimées
- `Fixed` : Corrections de bugs
- `Security` : Corrections de sécurité

### Exemple d'entrée future
```markdown
## [1.1.0] - 2025-XX-XX

### Added
- Support OAuth2 Google

### Changed
- DATABASE_URL: Optimisation du pool de connexions

### Fixed
- Bug dans la vérification des tokens expirés
```

---

**Maintenu par** : Alain Nataf
