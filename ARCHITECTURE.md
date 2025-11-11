# Architecture - Application de Comptabilité Française

## Vue d'ensemble

Application de comptabilité française conforme au Plan Comptable Général (PCG) et au format FEC (Fichier des Écritures Comptables). Architecture **3-tiers hybride** avec backend local (SQLite) et backend cloud (PostgreSQL/Railway).

```
┌─────────────────────────────────────────────────────────┐
│              FRONTEND (Next.js - Vercel)                 │
│                  Port 3000 (dev)                         │
│  ┌───────────────────────────────────────────────────┐  │
│  │  Pages (33 pages)   │  API Clients   │  Contexts  │  │
│  │  - Saisie           │  - localApiCall │  - User    │  │
│  │  - Balance          │  - cloudApiCall │  - License │  │
│  │  - Grand Livre      │  - dualApiClient│  - Entreprise│
│  │  - Journaux         │                 │            │  │
│  └───────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                      │ HTTP/REST
        ┌─────────────┴──────────────┐
        │                            │
        ▼                            ▼
┌──────────────────┐        ┌───────────────────────┐
│  BACKEND LOCAL   │        │   BACKEND CLOUD       │
│    (NestJS)      │        │     (NestJS)          │
│   Port 3001      │        │  Railway/PostgreSQL   │
│   SQLite         │◄───────┤  WebSocket Gateway    │
│                  │  WS    │  Proxy Controller     │
│  Données Compta  │        │  Auth Firebase        │
└──────────────────┘        └───────────────────────┘
```

---

## Stack Technique

### Frontend (Vercel)
- **Framework**: Next.js 16 (React 19.2)
- **Langage**: TypeScript 5.9
- **Styling**: TailwindCSS 3.4
- **HTTP Client**: Axios 1.13
- **Authentification**: Firebase 12.5
- **Hébergement**: Vercel (production)

### Backend Local (SQLite)
- **Framework**: NestJS 11
- **ORM**: TypeORM 0.3.27
- **Base de données**: SQLite 3 (`data/comptabilite.sqlite`)
- **Validation**: class-validator, class-transformer
- **Documentation**: Swagger 11.2

### Backend Cloud (Railway)
- **Framework**: NestJS 11
- **ORM**: TypeORM 0.3.27
- **Base de données**: PostgreSQL (Railway)
- **WebSocket**: Socket.IO Client 4.8
- **Authentification**: Firebase Admin 13.6

### Packaging
- **Desktop**: Electron 28 (build avec electron-builder 24.9)
- **Concurrency**: concurrently 8.2 (dev mode)
- **Formats**: DMG/ZIP (macOS), NSIS/Portable (Windows), AppImage/DEB (Linux)

---

## Architecture Backend Local (Port 3001)

### Modules (17 modules)

```
app.module.ts (root)
├── ConfigModule (global)
├── ScheduleModule
├── TypeORM (SQLite)
│
├── EntreprisesModule
│   ├── Controller: /api/entreprises
│   ├── Entity: Entreprise
│   └── Service: CRUD entreprises
│
├── ExercicesModule
│   ├── Controller: /api/exercices
│   ├── Entity: Exercice (date_debut, date_fin, cloture)
│   └── Service: Gestion exercices comptables
│
├── ComptesModule
│   ├── Controller: /api/comptes
│   ├── Entity: Compte (numero, libelle, type)
│   └── Service: Plan comptable + balance
│
├── EcrituresModule
│   ├── Controller: /api/ecritures
│   ├── Entities: Ecriture, LigneEcriture
│   └── Service: Saisie comptable (partie double)
│
├── JournauxModule
│   ├── Controller: /api/journaux
│   ├── Entity: Journal (AC, VE, BQ, CA, OD)
│   └── Service: Types de journaux
│
├── FECModule
│   ├── Controller: /api/fec (import/export FEC)
│   └── Service: Parse/generate fichier FEC
│
├── LibelleCompteMapModule
│   ├── Entity: LibelleCompteMap
│   └── Service: Associations libellé → compte
│
├── BackupModule
│   ├── Controller: /api/backup
│   └── Service: Sauvegarde base SQLite
│
├── BalancesFournisseursModule
│   ├── Controller: /api/balances-fournisseurs
│   └── Service: Relevés fournisseurs (401xxx)
│
├── EtatsModule
│   ├── Controller: /api/etats
│   └── Service: Balance, Grand Livre, Résultat
│
├── ExportModule
│   ├── Controller: /api/export
│   └── Service: Export CSV/Excel
│
├── ScriptsModule
│   ├── Controller: /api/scripts
│   └── Service: Opérations batch
│
├── TauxTVAModule
│   ├── Controller: /api/taux-tva
│   ├── Entity: TauxTVA (20%, 10%, 5.5%, 2.1%)
│   └── Service: Détection auto taux dans libellés
│
├── FacturesModule
│   ├── Entity: FactureCounter
│   └── Service: Numérotation factures
│
├── UploadsModule
│   ├── Controller: /api/uploads
│   └── Service: Upload fichiers (multer)
│
└── WebSocketClientModule
    └── Service: Connexion WebSocket vers backend cloud
```

### Entités SQLite (9 tables)

```typescript
Entreprise {
  id: number
  nom: string
  siret?: string
  adresse?: string
  code_naf?: string
  forme_juridique?: string
  created_at: Date
}

Exercice {
  id: number
  entreprise_id: number
  date_debut: Date
  date_fin: Date
  cloture: boolean
  created_at: Date
}

Compte {
  id: number
  exercice_id: number
  numero: string         // 6 caractères (PCG)
  libelle: string
  type: 'actif' | 'passif' | 'charge' | 'produit'
  solde: number
  created_at: Date
}

Ecriture {
  id: number
  exercice_id: number
  journal_id: number
  numero_piece?: string
  date: Date
  libelle: string
  created_at: Date
}

LigneEcriture {
  id: number
  ecriture_id: number
  compte_id: number
  debit: number         // 0 ou montant
  credit: number        // 0 ou montant
  libelle?: string
}

Journal {
  id: number
  exercice_id: number
  code: string          // AC, VE, BQ, CA, OD
  libelle: string       // "Achats", "Ventes", etc.
}

TauxTVA {
  id: number
  taux: number          // 20, 10, 5.5, 2.1
  libelle: string       // "TVA 20%"
  code_compte?: string  // 44566 (déductible), 44571 (collectée)
}

LibelleCompteMap {
  id: number
  exercice_id: number
  libelle: string
  compte_numero: string
  priorite: number
}

FactureCounter {
  id: number
  exercice_id: number
  type: 'client' | 'fournisseur'
  last_number: number
  prefix?: string
}
```

---

## Architecture Backend Cloud (Railway)

### Modules (5 modules)

```
app.module.ts (root)
├── ConfigModule (global)
├── TypeORM (PostgreSQL)
│
├── AuthModule
│   ├── Controller: /api/auth
│   ├── Guard: FirebaseAuthGuard
│   └── Service: Vérification tokens Firebase
│
├── GatewayModule
│   ├── Gateway: WebSocket (Socket.IO)
│   ├── Events: connect, disconnect, register, request
│   └── Service: Gestion connexions clients
│
└── ProxyModule
    ├── Controller: /api/proxy/* (20 endpoints)
    └── Service: Relai requêtes vers backend local via WebSocket
```

### Entités PostgreSQL (2 tables)

```typescript
User {
  id: number
  firebase_uid: string   // UUID Firebase
  email: string
  displayName?: string
  created_at: Date
}

License {
  id: number
  user_id: number
  type: 'free' | 'pro' | 'enterprise'
  valid_until: Date
  max_entreprises: number
  created_at: Date
}
```

### Proxy Endpoints (20 routes)

```
GET    /api/proxy/entreprises
POST   /api/proxy/entreprises
PUT    /api/proxy/entreprises/:id
DELETE /api/proxy/entreprises/:id

GET    /api/proxy/exercices
POST   /api/proxy/exercices
GET    /api/proxy/exercices/entreprise/:id

GET    /api/proxy/comptes
GET    /api/proxy/comptes/:numero
POST   /api/proxy/comptes

GET    /api/proxy/ecritures
POST   /api/proxy/ecritures
PUT    /api/proxy/ecritures/:id
DELETE /api/proxy/ecritures/:id

GET    /api/proxy/journaux
GET    /api/proxy/taux-tva
GET    /api/proxy/balance-progressive
GET    /api/proxy/mouvements-compte/:numero
GET    /api/proxy/releves-fournisseurs
GET    /api/proxy/releves-fournisseurs/:compte
```

---

## Architecture Frontend (Next.js)

### Structure des dossiers

```
frontend/src/
├── api/                    # API clients (12 fichiers)
│   ├── backup.ts           # Sauvegarde/restauration
│   ├── comptes.ts          # Plan comptable
│   ├── ecritures.ts        # Écritures comptables
│   ├── entreprises.ts      # Entreprises
│   ├── exercices.ts        # Exercices
│   ├── fec.ts              # Import/export FEC
│   ├── journaux.ts         # Journaux
│   ├── libelle-compte-maps.ts
│   ├── releves-fournisseurs.ts
│   └── taux-tva.ts
│
├── pages/                  # Pages Next.js (36 fichiers)
│   ├── index.tsx           # Accueil
│   ├── saisie.tsx          # Saisie rapide au kilomètre
│   ├── balance.tsx         # Balance comptable
│   ├── grand-livre.tsx     # Grand livre
│   ├── journaux.tsx        # Liste des journaux
│   ├── journaux/[id].tsx   # Détail journal
│   ├── comptes/[numero].tsx # Mouvements compte
│   ├── balance-progressive.tsx
│   ├── balances-fournisseurs.tsx
│   ├── balances-fournisseurs/[compte].tsx
│   ├── bilan.tsx           # Bilan comptable
│   ├── resultat.tsx        # Compte de résultat
│   ├── declaration-tva.tsx # CA3
│   ├── tva-collectee.tsx
│   ├── tva-deductible.tsx
│   ├── plan-comptable.tsx  # Plan comptable
│   ├── edition-comptes.tsx # Création/édition comptes
│   ├── fusion-comptes.tsx  # Fusion comptes
│   ├── import-fec.tsx      # Import FEC
│   ├── import-csv.tsx      # Import CSV
│   ├── analyse-csv.tsx     # Analyse CSV
│   ├── exports.tsx         # Export CSV/Excel
│   ├── backup.tsx          # Sauvegarde
│   ├── libelle-compte-maps.tsx
│   ├── liste.tsx           # Liste écritures
│   ├── login.tsx           # Authentification Firebase
│   ├── selection-entreprise.tsx
│   ├── dashboard/[id].tsx  # Dashboard entreprise
│   ├── generation-factures-auto.tsx
│   ├── generation-ecritures-csv.tsx
│   ├── generation-ecritures-clients-csv.tsx
│   └── migrate-associations.tsx
│
├── components/             # Composants réutilisables (6 fichiers)
│   ├── Layout.tsx          # Layout principal
│   ├── Navbar.tsx          # Navigation
│   ├── ProtectedRoute.tsx  # HOC authentification
│   ├── TauxTVABadge.tsx    # Badge TVA coloré
│   ├── MontantDisplay.tsx  # Affichage montant (FR)
│   └── LoadingSpinner.tsx
│
├── contexts/               # React Context (3 fichiers)
│   ├── UserContext.tsx     # État utilisateur Firebase
│   ├── LicenseContext.tsx  # État licence
│   └── EntrepriseContext.tsx # Entreprise/exercice actifs
│
├── lib/                    # Utilitaires (5 fichiers)
│   ├── dualApiClient.ts    # Client API dual (local/cloud)
│   ├── firebase.client.ts  # Config Firebase
│   ├── formatters.ts       # Formatage dates/montants
│   ├── validators.ts       # Validation données
│   └── pcg.ts              # Plan Comptable Général
│
├── hooks/                  # Hooks personnalisés (2 fichiers)
│   ├── useAutoSave.ts      # Auto-save saisie
│   └── useDebounce.ts
│
├── utils/                  # Helpers (2 fichiers)
│   ├── calculations.ts     # Calculs comptables
│   └── fecParser.ts        # Parse FEC
│
└── data/                   # Données statiques (2 fichiers)
    ├── journaux.ts         # Codes journaux
    └── tauxTva.ts          # Taux TVA
```

### Client API Dual

Le frontend utilise **`dualApiClient.ts`** pour gérer deux modes :

```typescript
// Mode LOCAL (dev) : accès direct SQLite
localApiCall('/api/entreprises')  → http://localhost:3001/api/entreprises

// Mode PROXY (prod) : via Railway + WebSocket
localApiCall('/api/entreprises')  → https://railway.app/api/proxy/entreprises?userId=xxx
                                     → WebSocket vers backend local
```

**Variables d'environnement :**
```bash
# Frontend
NEXT_PUBLIC_API_MODE=local          # ou 'proxy'
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_CLOUD_API_URL=https://marvelous-joy-production.up.railway.app/api
```

---

## Flux de Données

### 1. Saisie Comptable (Partie Double)

```
User (saisie.tsx)
  │
  │ Saisie ligne : "Loyer 1000€ TTC (TVA 20%)"
  │
  ▼
Frontend calcule :
  - HT = 833.33€
  - TVA = 166.67€
  - TTC = 1000€
  │
  ▼
POST /api/ecritures
  {
    journal_id: 1,        // Journal AC (Achats)
    date: "2025-11-10",
    libelle: "Loyer",
    lignes: [
      { compte: "613100", debit: 833.33, credit: 0 },   // Loyers
      { compte: "445660", debit: 166.67, credit: 0 },   // TVA déductible
      { compte: "401000", debit: 0, credit: 1000 }      // Fournisseur
    ]
  }
  │
  ▼
Backend (ecritures.service.ts)
  1. Valide équilibrage (total debit = total credit)
  2. Insert Ecriture (transaction)
  3. Insert 3 x LigneEcriture
  4. Update soldes Comptes
  │
  ▼
SQLite commits transaction
```

### 2. Génération Balance

```
User (balance.tsx)
  │
  ▼
GET /api/etats/balance?exercice_id=1
  │
  ▼
Backend (etats.service.ts)
  SELECT
    c.numero,
    c.libelle,
    SUM(CASE WHEN le.debit > 0 THEN le.debit ELSE 0 END) AS total_debit,
    SUM(CASE WHEN le.credit > 0 THEN le.credit ELSE 0 END) AS total_credit,
    SUM(le.debit - le.credit) AS solde
  FROM comptes c
  LEFT JOIN lignes_ecriture le ON le.compte_id = c.id
  WHERE c.exercice_id = ?
  GROUP BY c.id
  ORDER BY c.numero
  │
  ▼
Frontend affiche tableau avec :
  - Totaux débit/crédit par compte
  - Solde débiteur/créditeur
  - Totaux généraux (vérification équilibre)
```

### 3. Mode Proxy (Production)

```
Frontend (déployé sur Vercel)
  │
  │ localApiCall('/api/ecritures')
  │
  ▼
Railway Backend Cloud
  │ POST /api/proxy/ecritures?userId=xxx
  │
  ▼
ProxyController (proxy.controller.ts)
  1. Vérifie token Firebase
  2. Récupère userId
  3. Trouve WebSocket client correspondant
  4. Envoie requête via WebSocket
  │
  ▼
Backend Local (PC utilisateur)
  │ Reçoit via WebSocket
  │
  ▼
Execute requête SQLite locale
  │
  ▼
Renvoie résultat via WebSocket
  │
  ▼
ProxyController → Frontend (Vercel)
```

---

## Fonctionnalités Principales

### Saisie Comptable
- **Saisie rapide au kilomètre** : Enter depuis n'importe quel champ
- **Auto-save** : Sauvegarde automatique toutes les 3s (useAutoSave hook)
- **Détection intelligente TVA** : Parse libellés ("TVA 20%", "tva20", etc.)
- **Calcul automatique HT/TVA/TTC** : Formule comptable conforme
- **Partie double** : Validation équilibrage débit = crédit
- **Multi-journaux** : AC (Achats), VE (Ventes), BQ (Banque), CA (Caisse), OD (Opérations diverses)

### États Comptables
- **Balance** : Soldes débiteurs/créditeurs par compte
- **Balance progressive** : Évolution soldes par période
- **Grand Livre** : Mouvements détaillés par compte avec solde progressif
- **Bilan** : Actif/Passif
- **Compte de Résultat** : Charges/Produits
- **Relevés Fournisseurs** : Comptes 401xxx avec lettrage

### TVA
- **Multi-taux** : 20%, 10%, 5.5%, 2.1%
- **TVA collectée** : Compte 44571
- **TVA déductible** : Compte 44566
- **CA3** : Déclaration TVA générée automatiquement

### Import/Export
- **Import FEC** : Parse fichier FEC (pipe-separated)
- **Import CSV** : Import écritures depuis CSV
- **Export CSV/Excel** : Toutes les données
- **Analyse CSV** : Preview avant import

### Plan Comptable
- **PCG intégré** : Classes 1-7
- **Création/édition comptes**
- **Fusion comptes** : Transfert écritures
- **Associations libellé → compte** : Auto-complétion intelligente

### Gestion
- **Multi-entreprise** : Plusieurs dossiers comptables
- **Multi-exercice** : Exercices par année fiscale
- **Clôture exercice** : Verrouillage écritures
- **Backup/Restore** : Sauvegarde base SQLite
- **Factures auto** : Numérotation automatique

---

## Configuration

### Variables d'environnement

#### Backend Local (.env)
```bash
DB_PATH=data/comptabilite.sqlite
PORT=3001
NODE_ENV=development
```

#### Backend Cloud (Railway)
```bash
DATABASE_URL=postgresql://user:pass@host:5432/db
NODE_ENV=production
FIREBASE_PROJECT_ID=xxx
FIREBASE_PRIVATE_KEY=xxx
FIREBASE_CLIENT_EMAIL=xxx
```

#### Frontend (.env.local)
```bash
NEXT_PUBLIC_API_MODE=local                    # ou 'proxy'
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_CLOUD_API_URL=https://marvelous-joy-production.up.railway.app/api
NEXT_PUBLIC_FIREBASE_API_KEY=xxx
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=xxx
NEXT_PUBLIC_FIREBASE_PROJECT_ID=xxx
```

---

## Déploiement

### Développement Local

```bash
# Install all dependencies
npm run install-all

# Run in dev mode (3 processes)
npm run dev
  → Backend local (port 3001)
  → Frontend Next.js (port 3000)
  → Electron wrapper
```

### Production Desktop

```bash
# Build backend
cd backend && npm run build

# Build frontend
cd frontend && npm run build

# Package Electron
npm run package:mac     # → dist-electron/*.dmg
npm run package:win     # → dist-electron/*.exe
npm run package:linux   # → dist-electron/*.AppImage
```

### Production Cloud

```bash
# Backend Cloud (Railway)
cd backend-cloud
railway up

# Frontend (Vercel)
cd frontend
npm run build
vercel deploy --prod
# Variables d'environnement Vercel :
# NEXT_PUBLIC_API_MODE=proxy
# NEXT_PUBLIC_CLOUD_API_URL=https://marvelous-joy-production.up.railway.app/api
```

---

## Patterns Architecturaux

### 1. Dual Backend Pattern
- **Backend Local** : Données sensibles (comptabilité SQLite)
- **Backend Cloud** : Authentification + Proxy WebSocket
- **Avantages** : Données locales (RGPD), accès distant possible

### 2. Repository Pattern (TypeORM)
- Entities → Services → Controllers
- Injection de dépendances (NestJS)

### 3. Context + Hooks (React)
- `EntrepriseContext` : État global entreprise/exercice
- `UserContext` : État authentification Firebase
- `useAutoSave` : Debounced persistence

### 4. API Client Abstraction
- `dualApiClient.ts` : Switch transparent local/proxy
- `localApiCall()` / `cloudApiCall()` : Endpoints distincts

### 5. Validation en Cascade
- Frontend : TypeScript + React Hook Form
- Backend : class-validator decorators
- Base : Contraintes SQLite (UNIQUE, FOREIGN KEY)

---

## Sécurité

### Authentification
- **Firebase Auth** : JWT tokens
- **FirebaseAuthGuard** : Middleware NestJS
- **ProtectedRoute** : HOC React

### Données
- **SQLite local** : Pas d'accès réseau direct
- **WebSocket sécurisé** : userId + token validation
- **Proxy filtré** : Whitelist endpoints (20 routes)

### RGPD
- **Données locales** : SQLite sur PC utilisateur
- **Pas de sync auto** : Mode proxy opt-in
- **Backup manuel** : Contrôle utilisateur

---

## Performance

### Frontend
- **Code splitting** : Next.js automatic
- **Memoization** : React.memo pour listes longues
- **Debounce** : useDebounce(300ms) pour recherche
- **Virtual scrolling** : Pas encore implémenté (TODO)

### Backend
- **Indexes SQLite** : Sur `numero` (comptes), `date` (écritures)
- **Eager loading** : TypeORM relations avec `{ relations: ['journal', 'lignes'] }`
- **Batch inserts** : Import FEC par lots de 100

### Optimisations Possibles
- [ ] Virtual scrolling (grande liste écritures)
- [ ] Service Worker (offline mode)
- [ ] Pagination côté serveur (> 1000 lignes)
- [ ] Indexation full-text (recherche libellés)

---

## Tests

### Backend
```bash
cd backend
npm test              # Jest unit tests
npm run test:e2e      # End-to-end tests
```

### Frontend
```bash
cd frontend
npm run lint          # ESLint
npm run build         # Type check
```

---

## Roadmap

### Version actuelle (1.0)
- ✅ Saisie comptable partie double
- ✅ Balance + Grand Livre
- ✅ Import/Export FEC
- ✅ Multi-taux TVA
- ✅ Mode proxy WebSocket

### Version 1.1 (TODO)
- [ ] Lettrage automatique (rapprochement bancaire)
- [ ] Factur-X (PDF + XML embarqué)
- [ ] Export Sage/QuickBooks
- [ ] Gestion immobilisations (amortissements)
- [ ] Budgets prévisionnels

### Version 2.0 (Future)
- [ ] Multi-utilisateurs (collaborative)
- [ ] Mobile app (React Native)
- [ ] IA : Auto-catégorisation écritures
- [ ] Tableau de bord analytique (graphiques)

---

## Licences

- **Code source** : PROPRIETARY (fermé)
- **Dépendances** : Voir `package.json` (MIT/Apache 2.0)
- **Electron** : MIT
- **NestJS** : MIT
- **Next.js** : MIT

---

## Support

**Contact** : [support@comptabilite-france.fr]
**Documentation** : [docs.comptabilite-france.fr]
**Repository** : [github.com/comptabilite-france/app] (privé)

---

**Dernière mise à jour** : 2025-11-11
**Version** : 1.0.0
**Auteurs** : Alain Nataf & Claude (Anthropic)
