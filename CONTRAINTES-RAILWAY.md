# 🔒 Contraintes Railway - LOGICIEL COMPTA

**⚠️ RÈGLES STRICTES À RESPECTER PAR CLAUDE CODE**

---

## 🎯 Principe Fondamental

**Railway est strictement dans l'infrastructure.**

Toute violation de ces règles casse l'architecture et rend les modules interdépendants.

---

## ✅ Règle 1 : Isolation de la Configuration

### ✅ AUTORISÉ

**Un seul module a le droit de lire `process.env` et les variables Railway :**

- `infra/config/` - AppConfigService
- `infra/railway/` - RailwayEnvService

### ❌ INTERDIT

**Tous les autres services métier et application :**

- ❌ `process.env.DATABASE_URL`
- ❌ `process.env.RAILWAY_ENVIRONMENT_NAME`
- ❌ `process.env.PORT`
- ❌ Toute référence directe à `process.env` hors infra

### ✅ Comment faire

**Si tu as besoin d'une info de config :**

1. Ajouter la propriété dans `AppConfigService`
2. Injecter `AppConfigService` dans ton service
3. Utiliser la méthode dédiée

**Exemple :**

```typescript
// ❌ INTERDIT
const port = process.env.PORT || 3000;

// ✅ AUTORISÉ
constructor(private configService: AppConfigService) {}

const port = this.configService.getPort();
```

---

## ✅ Règle 2 : Pas d'URL Railway en Dur

### ❌ INTERDIT

**Dans le code métier :**

```typescript
// ❌ INTERDIT
const url = 'https://marvelous-joy-production.up.railway.app/api';
const url = 'https://comptabilite-france-backend-production.up.railway.app';
```

### ✅ AUTORISÉ

**Les URLs d'API entre services doivent être centralisées :**

- Dans `RailwayEnvService` ou `AppConfigService`
- Via des clients HTTP dédiés (ex: `LicenceApiClient`, `AuthApiClient`)

**Exemple :**

```typescript
// infra/railway/railway-env.service.ts
@Injectable()
export class RailwayEnvService {
  getAuthApiUrl(): string {
    return process.env.AUTH_API_URL || 'http://localhost:3005';
  }

  getLicenceApiUrl(): string {
    return process.env.LICENCE_API_URL || 'http://localhost:3006';
  }
}

// infra/clients/licence-api.client.ts
@Injectable()
export class LicenceApiClient {
  constructor(
    private railwayEnv: RailwayEnvService,
    private http: HttpService,
  ) {}

  async getUserLicence(userId: string) {
    const url = this.railwayEnv.getLicenceApiUrl();
    return this.http.get(`${url}/licences/${userId}`);
  }
}

// domain/services/user.service.ts
@Injectable()
export class UserService {
  constructor(
    private licenceClient: LicenceApiClient, // ✅ Interface, pas d'URL
  ) {}

  async checkUserAccess(userId: string) {
    const licence = await this.licenceClient.getUserLicence(userId);
    // logique métier...
  }
}
```

---

## ✅ Règle 3 : Domaine et Application = Interfaces

### ✅ AUTORISÉ

**Le domaine et l'application utilisent uniquement :**

- Interfaces / Ports (ex: `ILicenceRepository`, `IAuthService`)
- Clients abstraits (ex: `LicenceApiClient`)
- DTOs / Value Objects

### ❌ INTERDIT

**Jamais d'accès direct aux :**

- URLs
- Variables d'environnement
- Détails d'implémentation Railway

**Exemple :**

```typescript
// ❌ INTERDIT - Service métier avec URL en dur
@Injectable()
export class EntrepriseService {
  async create(data) {
    const response = await fetch('https://railway.app/api/entreprises', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }
}

// ✅ AUTORISÉ - Service métier avec client
@Injectable()
export class EntrepriseService {
  constructor(
    private entrepriseRepo: IEntrepriseRepository, // Interface
  ) {}

  async create(data: CreateEntrepriseDto) {
    return this.entrepriseRepo.create(data);
  }
}

// infra/repositories/entreprise-api.repository.ts
@Injectable()
export class EntrepriseApiRepository implements IEntrepriseRepository {
  constructor(
    private railwayEnv: RailwayEnvService,
    private http: HttpService,
  ) {}

  async create(data: CreateEntrepriseDto) {
    const url = this.railwayEnv.getComptaApiUrl();
    return this.http.post(`${url}/entreprises`, data);
  }
}
```

---

## ✅ Règle 4 : Cron / Functions Railway = Entrypoints Minces

### ✅ AUTORISÉ

**Un cron ou worker Railway doit contenir uniquement :**

1. Bootstrap NestJS
2. Appel d'un use case existant
3. Gestion des erreurs de base

### ❌ INTERDIT

**La logique métier ne doit PAS être dans le fichier cron :**

- ❌ Requêtes SQL directes
- ❌ Calculs métier
- ❌ Transformations de données
- ❌ Accès direct à `process.env`

**Exemple :**

```typescript
// ❌ INTERDIT - Logique métier dans le cron
// cron/sync-licences.ts
async function syncLicences() {
  const apiUrl = process.env.LICENCE_API_URL;
  const response = await fetch(`${apiUrl}/licences`);
  const licences = await response.json();

  for (const licence of licences) {
    if (licence.valid_until < new Date()) {
      // logique métier dans le cron ❌
      await db.update('users', { active: false }, { id: licence.userId });
    }
  }
}

// ✅ AUTORISÉ - Entrypoint mince
// cron/sync-licences.ts
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const syncService = app.get(SyncLicencesUseCase);

  try {
    await syncService.execute();
    console.log('✅ Sync completed');
  } catch (error) {
    console.error('❌ Sync failed:', error);
    process.exit(1);
  }

  await app.close();
}

// application/use-cases/sync-licences.use-case.ts
@Injectable()
export class SyncLicencesUseCase {
  constructor(
    private licenceClient: LicenceApiClient,
    private userRepo: IUserRepository,
  ) {}

  async execute() {
    const licences = await this.licenceClient.getAll();

    for (const licence of licences) {
      if (this.isExpired(licence)) {
        await this.userRepo.deactivate(licence.userId);
      }
    }
  }

  private isExpired(licence: Licence): boolean {
    // logique métier dans le use case ✅
    return licence.validUntil < new Date();
  }
}
```

---

## ✅ Règle 5 : Process d'Ajout de Nouvelle Fonctionnalité

**Si tu ajoutes une nouvelle fonctionnalité dépendante de la config ou de Railway :**

### Étape 1 : Étendre l'infrastructure

```typescript
// infra/config/app-config.service.ts
@Injectable()
export class AppConfigService {
  // Ajouter la nouvelle config ici
  getNewFeatureApiUrl(): string {
    return process.env.NEW_FEATURE_API_URL || 'http://localhost:3007';
  }
}
```

### Étape 2 : Créer le client (si besoin)

```typescript
// infra/clients/new-feature-api.client.ts
@Injectable()
export class NewFeatureApiClient {
  constructor(
    private config: AppConfigService,
    private http: HttpService,
  ) {}

  async doSomething() {
    const url = this.config.getNewFeatureApiUrl();
    return this.http.get(`${url}/something`);
  }
}
```

### Étape 3 : Consommer dans le métier

```typescript
// domain/services/my-service.ts
@Injectable()
export class MyService {
  constructor(
    private newFeatureClient: NewFeatureApiClient, // ✅ Client, pas d'URL
  ) {}

  async myBusinessLogic() {
    const result = await this.newFeatureClient.doSomething();
    // logique métier...
  }
}
```

---

## 📁 Structure Recommandée

```
src/
├── domain/              # Logique métier pure (0 dépendance externe)
│   ├── entities/
│   ├── services/
│   └── ports/          # Interfaces (IRepository, IApiClient, etc.)
│
├── application/         # Use cases / orchestration
│   └── use-cases/
│
├── infra/              # SEUL endroit pour process.env et Railway
│   ├── config/
│   │   ├── app-config.service.ts      # ✅ Lecture process.env
│   │   └── app-config.module.ts
│   │
│   ├── railway/
│   │   ├── railway-env.service.ts     # ✅ Variables Railway
│   │   └── railway-env.module.ts
│   │
│   ├── clients/                        # ✅ Clients HTTP centralisés
│   │   ├── auth-api.client.ts
│   │   ├── licence-api.client.ts
│   │   └── compta-api.client.ts
│   │
│   └── repositories/                   # Implémentations des ports
│       └── entreprise-api.repository.ts
│
├── presentation/        # Controllers / Gateways
│   ├── http/
│   └── websocket/
│
└── cron/               # Entrypoints minces uniquement
    └── sync-licences.ts
```

---

## ⚠️ Checklist de Validation

Avant de valider du code, vérifier :

- [ ] Aucun `process.env` hors de `infra/config` ou `infra/railway`
- [ ] Aucune URL Railway en dur dans le code métier
- [ ] Les services métier utilisent des interfaces/clients, pas des URLs
- [ ] Les crons/workers sont des entrypoints minces (< 20 lignes)
- [ ] La logique métier est dans `domain/` ou `application/`
- [ ] Les nouvelles configs passent par `AppConfigService`
- [ ] Les nouveaux clients API sont dans `infra/clients/`

---

## 🚨 Si Claude Code Viole Ces Règles

**STOP IMMÉDIATEMENT et refactorer.**

Ne jamais accepter de code qui :
- Accède à `process.env` hors infra
- Contient des URLs en dur
- Met de la logique métier dans un cron
- Court-circuite les abstractions

**Ces règles garantissent que chaque module reste blindé et indépendant.**

---

**Dernière mise à jour** : 15 novembre 2025 22:30
