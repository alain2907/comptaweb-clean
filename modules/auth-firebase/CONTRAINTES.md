# 🔒 CONTRAINTES ARCHITECTURALES - Module Auth Firebase

**⚠️ RÈGLES STRICTES À RESPECTER PAR CLAUDE CODE**

Ces contraintes garantissent la stabilité et la maintenabilité du module `auth-firebase`.

---

## ✅ Règle 1 : Isolation de la Configuration

**Un seul service a le droit de lire `process.env` :**
- `infra/config/app-config.service.ts` - **UNIQUEMENT**

**Tous les autres services métier et application :**
- ❌ INTERDIT : `process.env.DATABASE_URL`
- ❌ INTERDIT : `process.env.FIREBASE_PROJECT_ID`
- ✅ AUTORISÉ : `this.config.getDatabaseUrl()`
- ✅ AUTORISÉ : `this.config.getFirebaseProjectId()`

### ✅ Bon exemple
```typescript
@Injectable()
export class FirebaseAuthService {
  constructor(
    private config: AppConfigService, // ✅
    private firebaseClient: FirebaseAdminClient
  ) {}
}
```

### ❌ Mauvais exemple
```typescript
@Injectable()
export class FirebaseAuthService {
  constructor() {
    const projectId = process.env.FIREBASE_PROJECT_ID; // ❌ INTERDIT
  }
}
```

---

## ✅ Règle 2 : Pas d'URLs hardcodées

**Tous les services doivent passer par AppConfigService pour les URLs.**

### ✅ Bon exemple
```typescript
const apiUrl = this.config.getKoyebUrl(); // ✅
```

### ❌ Mauvais exemple
```typescript
const apiUrl = 'https://actual-mariya-comptabilite-68bab61c.koyeb.app'; // ❌
```

---

## ✅ Règle 3 : Domain utilise UNIQUEMENT des interfaces

**La couche Domain ne doit jamais importer de dépendances externes.**

### ✅ Bon exemple (domain/ports/auth.port.ts)
```typescript
export interface IAuthService {
  verifyToken(token: string): Promise<DecodedToken>;
  getUserInfo(uid: string): Promise<UserInfo>;
}

export const AUTH_SERVICE_TOKEN = 'IAuthService';
```

### ❌ Mauvais exemple
```typescript
import { FirebaseAuthService } from '../../infra/services/firebase-auth.service'; // ❌
```

---

## ✅ Règle 4 : Injection par Token

**Utiliser des tokens pour l'injection de dépendances avec les interfaces.**

### ✅ Bon exemple
```typescript
@Injectable()
export class VerifyUserUseCase {
  constructor(
    @Inject(AUTH_SERVICE_TOKEN) private authService: IAuthService // ✅
  ) {}
}
```

### ❌ Mauvais exemple
```typescript
@Injectable()
export class VerifyUserUseCase {
  constructor(private authService: IAuthService) {} // ❌ TypeScript error
}
```

---

## ✅ Règle 5 : Import type pour les interfaces

**Toujours utiliser `import type` pour les interfaces utilisées dans les signatures.**

### ✅ Bon exemple
```typescript
import type { IAuthService } from '../../domain/ports/auth.port';
import { AUTH_SERVICE_TOKEN } from '../../domain/ports/auth.port';
```

### ❌ Mauvais exemple
```typescript
import { IAuthService, AUTH_SERVICE_TOKEN } from '../../domain/ports/auth.port'; // ❌
```

---

## ✅ Règle 6 : Structure des dossiers stricte

```
auth-firebase/
├── domain/              # ✅ Interfaces pures, pas de dépendances externes
├── application/         # ✅ Use cases, logique métier
├── infra/              # ✅ Firebase, Supabase, Config
│   ├── clients/        # ✅ Clients externes (Firebase)
│   ├── services/       # ✅ Implémentations des ports
│   └── config/         # ✅ SEUL endroit pour process.env
└── presentation/       # ✅ Controllers, Guards
```

**❌ INTERDIT :**
- Créer des dossiers `utils/` ou `helpers/` fourre-tout
- Mettre de la logique métier dans les controllers
- Mélanger infrastructure et domain

---

## ✅ Règle 7 : Controllers minimalistes

**Les controllers doivent être des entry points fins, pas de logique métier.**

### ✅ Bon exemple
```typescript
@Controller('api/auth')
export class AuthController {
  constructor(private verifyUserUseCase: VerifyUserUseCase) {}

  @UseGuards(FirebaseAuthGuard)
  @Get('me')
  async getCurrentUser(@Req() req: any) {
    return this.verifyUserUseCase.execute(req.user.uid);
  }
}
```

### ❌ Mauvais exemple
```typescript
@Controller('api/auth')
export class AuthController {
  @Get('me')
  async getCurrentUser(@Req() req: any) {
    // ❌ Logique métier dans le controller
    const decoded = await admin.auth().verifyIdToken(req.token);
    const user = await db.users.findOne({ uid: decoded.uid });
    // ...
  }
}
```

---

## ✅ Règle 8 : Tests obligatoires

**Avant de modifier le module, s'assurer que les tests passent.**

```bash
npm run test
npm run build
```

**Si les tests échouent :**
1. ❌ NE PAS ignorer les erreurs
2. ❌ NE PAS commenter le code qui pose problème
3. ✅ Corriger le problème à la source

---

## ✅ Règle 9 : Documentation obligatoire

**Toute modification doit être documentée :**

1. Mettre à jour `CHANGELOG.md`
2. Mettre à jour `README.md` si nécessaire
3. Mettre à jour `.env.lock` si ajout de variables

---

## ✅ Règle 10 : Déploiement contrôlé

**Workflow de déploiement :**

1. ✅ Modifier le code localement
2. ✅ `npm run build` pour vérifier la compilation
3. ✅ Commit avec message descriptif
4. ✅ Push vers GitHub
5. ✅ Koyeb redéploie automatiquement
6. ✅ Vérifier le health check

**❌ INTERDIT :**
- Push direct en production sans build local
- Modifier les variables Koyeb sans mettre à jour `.env.lock`
- Déployer sans tester en local

---

## 🚨 En cas de violation

**Si Claude Code viole une de ces règles :**

1. Arrêter immédiatement le travail
2. Demander confirmation à l'utilisateur
3. Documenter la raison de la violation
4. Proposer une alternative conforme

---

## 📚 Références

- [Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [NestJS Best Practices](https://docs.nestjs.com/techniques/configuration)
- [SOLID Principles](https://en.wikipedia.org/wiki/SOLID)

---

**Date de création** : 2025-11-16
**Dernière mise à jour** : 2025-11-16
**Auteur** : Alain Nataf
