# 🔒 Module Auth Firebase

**Architecture Clean conforme aux contraintes Railway**

---

## 📁 Structure

```
src/
├── auth-firebase.module.ts           # Module principal
│
├── infra/                             # Infrastructure (SEUL accès à process.env)
│   ├── config/
│   │   ├── app-config.service.ts     # ✅ Lecture process.env centralisée
│   │   └── app-config.module.ts
│   │
│   ├── clients/
│   │   └── firebase-admin.client.ts  # ✅ Client Firebase Admin
│   │
│   └── services/
│       └── firebase-auth.service.ts  # ✅ Implémentation IAuthService
│
├── domain/                            # Domain (logique métier pure)
│   └── ports/
│       └── auth.port.ts              # ✅ Interface IAuthService
│
├── application/                       # Application (use cases)
│   └── use-cases/
│       └── verify-user.use-case.ts   # ✅ Use case de vérification
│
└── presentation/                      # Presentation (HTTP)
    ├── controllers/
    │   └── auth.controller.ts        # ✅ Contrôleur REST
    └── guards/
        └── firebase-auth.guard.ts    # ✅ Guard d'authentification
```

---

## ✅ Contraintes Railway Respectées

### 1. ✅ Configuration centralisée

**SEUL `AppConfigService` lit `process.env`** :

```typescript
// infra/config/app-config.service.ts
@Injectable()
export class AppConfigService {
  getFirebaseProjectId(): string {
    return process.env.FIREBASE_PROJECT_ID || '';
  }
}
```

**Tous les autres services utilisent `AppConfigService`** :

```typescript
// infra/clients/firebase-admin.client.ts
constructor(private config: AppConfigService) {} // ✅ Pas de process.env

async onModuleInit() {
  const projectId = this.config.getFirebaseProjectId(); // ✅
}
```

### 2. ✅ Pas d'URL Firebase en dur

Aucune URL Firebase n'est hardcodée dans le code métier.

### 3. ✅ Domain utilise des interfaces

Le domain définit `IAuthService` (port) :

```typescript
// domain/ports/auth.port.ts
export interface IAuthService {
  verifyToken(token: string): Promise<DecodedToken>;
  getUserInfo(uid: string): Promise<UserInfo>;
}
```

L'infrastructure l'implémente :

```typescript
// infra/services/firebase-auth.service.ts
@Injectable()
export class FirebaseAuthService implements IAuthService {
  // Implémentation concrète
}
```

Les use cases utilisent l'interface :

```typescript
// application/use-cases/verify-user.use-case.ts
constructor(private authService: IAuthService) {} // ✅ Interface, pas impl
```

### 4. ✅ Logique métier dans application/

Les contrôleurs sont minces et appellent des use cases :

```typescript
// presentation/controllers/auth.controller.ts
@Get('me')
async getCurrentUser(@Req() req: any) {
  return this.verifyUserUseCase.execute(token); // ✅ Délègue au use case
}
```

---

## 🔌 Intégration dans app.module.ts

```typescript
import { AuthFirebaseModule } from './auth-firebase.module';

@Module({
  imports: [
    AppConfigModule, // ✅ Config globale
    AuthFirebaseModule, // ✅ Module auth
    // ... autres modules
  ],
})
export class AppModule {}
```

---

## 📡 Endpoints

### GET /api/auth/me

Récupérer les infos de l'utilisateur connecté

**Headers** :
```
Authorization: Bearer <firebase_token>
```

**Response** :
```json
{
  "user": {
    "uid": "abc123",
    "email": "user@example.com",
    "displayName": "John Doe",
    "emailVerified": true
  }
}
```

### POST /api/auth/verify-token

Vérifier un token Firebase

**Body** :
```json
{
  "token": "eyJhbGciOiJSUzI1..."
}
```

**Response** :
```json
{
  "valid": true,
  "user": {
    "uid": "abc123",
    "email": "user@example.com"
  }
}
```

---

## 🛡️ Utilisation du Guard

Protéger une route avec `@UseGuards(FirebaseAuthGuard)` :

```typescript
import { FirebaseAuthGuard } from './presentation/guards/firebase-auth.guard';

@Controller('api/protected')
export class ProtectedController {
  @UseGuards(FirebaseAuthGuard) // ✅ Protège la route
  @Get()
  async getProtectedData(@Req() req: any) {
    const { uid, email } = req.user; // ✅ User injecté par le guard
    return { message: `Hello ${email}` };
  }
}
```

---

## 🔧 Variables d'environnement

**Sur Railway Dashboard, configurer** :

```bash
# Firebase Admin SDK
FIREBASE_PROJECT_ID=compta-3008
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@compta-3008.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY=-----BEGIN PRIVATE KEY-----\nMIIEvQ...\n-----END PRIVATE KEY-----\n

# Optionnel (si auth avec DB)
ENABLE_DATABASE=false
```

**⚠️ Important** :
- `FIREBASE_PRIVATE_KEY` doit contenir les `\n` littéraux
- Ces variables sont lues UNIQUEMENT par `AppConfigService`

---

## ✅ Tests

### Test manuel avec curl

```bash
# 1. Obtenir un token Firebase (via frontend ou Firebase Console)
TOKEN="eyJhbGciOiJSUzI1..."

# 2. Tester /api/auth/me
curl https://comptabilite-france-backend-production.up.railway.app/api/auth/me \
  -H "Authorization: Bearer $TOKEN"

# 3. Tester /api/auth/verify-token
curl https://comptabilite-france-backend-production.up.railway.app/api/auth/verify-token \
  -X POST \
  -H "Content-Type: application/json" \
  -d "{\"token\":\"$TOKEN\"}"
```

---

## 🚨 Points de vigilance

### ✅ FAIRE

- Utiliser `AppConfigService` pour toute config
- Injecter `IAuthService` (interface) dans les use cases
- Mettre la logique métier dans `application/use-cases`
- Garder les contrôleurs minces

### ❌ NE PAS FAIRE

- ❌ `process.env` hors de `AppConfigService`
- ❌ URL Firebase en dur dans le code
- ❌ Logique métier dans les contrôleurs
- ❌ Dépendance directe à `firebase-admin` dans le domain

---

## 📚 Ressources

- [Contraintes Railway](../../CONTRAINTES-RAILWAY.md)
- [Config Master](../../CONFIG-MASTER.md)
- [Firebase Admin SDK](https://firebase.google.com/docs/admin/setup)

---

**Dernière mise à jour** : 15 novembre 2025 22:45
