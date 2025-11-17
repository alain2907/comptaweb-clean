# 🏢 Module Gestion Entreprises

Module complet pour la gestion CRUD des entreprises dans l'application de comptabilité.

## 📋 Description

Ce module fournit une interface complète pour :
- ✅ **Créer** une nouvelle entreprise
- ✅ **Modifier** une entreprise existante
- ✅ **Supprimer** une entreprise
- ✅ **Lister** toutes les entreprises
- ✅ **Sélectionner** une entreprise pour travailler

## 🎯 Fonctionnalités

### Création d'entreprise (`/entreprises`)

Formulaire complet avec tous les champs :

**📋 Informations principales**
- Raison sociale (obligatoire)
- Forme juridique (SARL, SAS, SASU, EURL, SA, SNC, Auto-entrepreneur, EI, Association)
- SIRET (14 chiffres)
- Code NAF

**📍 Coordonnées**
- Adresse
- Code postal
- Ville
- Téléphone
- Email

**💰 Informations fiscales**
- Capital social
- Numéro TVA intracommunautaire
- Régime fiscal (Réel Normal, Réel Simplifié, Micro-entreprise, Micro-BIC, Micro-BNC)

**📝 Notes et statut**
- Notes internes
- Statut actif/inactif

### Modification d'entreprise (`/entreprises/[id]/edit`)

- Même formulaire que la création
- Pré-rempli avec les données existantes
- Bouton de suppression avec confirmation

### Suppression

- Confirmation obligatoire
- Suppression en cascade (exercices et écritures associés)
- Redirection vers `/selection-entreprise`

## 🗂️ Structure du module

```
modules/gestion-entreprises/
├── README.md                    # Ce fichier
├── CONFIG.md                    # Configuration centralisée
├── CONTRAINTES.md               # Règles de modification
├── CHANGELOG.md                 # Historique des modifications
├── .env.lock                    # Variables d'environnement verrouillées
├── .gitignore                   # Fichiers à ignorer
└── frontend/
    ├── pages/
    │   ├── entreprises.tsx      # Page création
    │   └── entreprises/
    │       └── [id]/
    │           └── edit.tsx     # Page édition
    └── components/
        └── EntrepriseForm.tsx   # Composant formulaire réutilisable
```

## 🔗 Intégration

### Frontend (Next.js)

Les fichiers du module sont **copiés** dans le frontend principal :

```
comptabilite-france/frontend/src/
├── pages/
│   ├── entreprises.tsx
│   └── entreprises/[id]/edit.tsx
└── components/
    └── entreprises/EntrepriseForm.tsx
```

### Backend (NestJS + SQLite)

Le backend est déjà intégré dans :

```
comptabilite-france/backend/src/entreprises/
├── entreprise.entity.ts         # Entity TypeORM
├── entreprises.service.ts       # Logique métier
├── entreprises.controller.ts    # API REST
└── dto/                         # Validation
```

## 📡 API Utilisée

### Endpoints

```
GET    /api/entreprises          → Liste toutes les entreprises
GET    /api/entreprises/:id      → Détails d'une entreprise
POST   /api/entreprises          → Créer une entreprise
PATCH  /api/entreprises/:id      → Modifier une entreprise
DELETE /api/entreprises/:id      → Supprimer une entreprise
```

### Client API

Le module utilise `/frontend/src/api/entreprises.ts` :

```typescript
import { entreprisesApi } from '../api/entreprises';

// Créer
const newEntreprise = await entreprisesApi.create(data);

// Modifier
const updated = await entreprisesApi.update(id, data);

// Supprimer
await entreprisesApi.delete(id);

// Récupérer une
const entreprise = await entreprisesApi.getOne(id);

// Récupérer toutes
const entreprises = await entreprisesApi.getAll();
```

## 🚀 Utilisation

### Créer une entreprise

1. Aller sur `/selection-entreprise`
2. Cliquer sur "Créer une entreprise"
3. Remplir le formulaire
4. Cliquer sur "Créer l'entreprise"
5. Redirection automatique vers `/selection-entreprise`

### Modifier une entreprise

1. Aller sur `/selection-entreprise`
2. Cliquer sur une entreprise (ou aller directement sur `/entreprises/[id]/edit`)
3. Modifier les champs souhaités
4. Cliquer sur "Modifier l'entreprise"
5. Redirection automatique vers `/selection-entreprise`

### Supprimer une entreprise

1. Aller sur `/entreprises/[id]/edit`
2. Cliquer sur "🗑️ Supprimer"
3. Confirmer la suppression
4. Redirection automatique vers `/selection-entreprise`

## 💾 Stockage

- **Base de données** : SQLite local
- **Table** : `entreprises`
- **Localisation** :
  - Développement : `comptabilite-france/backend/data/comptabilite.sqlite`
  - Production : `~/Documents/ComptabiliteFrance/database.sqlite`

## 🎨 Design

### Couleurs et sections

- **Bleu** : Informations principales
- **Vert** : Coordonnées
- **Jaune** : Informations fiscales
- **Gris** : Notes et statut

### Composants

- Formulaire organisé en sections colorées
- Validation côté client et serveur
- Messages d'erreur clairs
- États de chargement (disabled + spinner)
- Confirmation pour suppression

## 🔒 Validation

### Côté client (React)

- Raison sociale obligatoire
- SIRET max 14 caractères
- Code postal max 5 caractères
- Email valide
- Capital social numérique

### Côté serveur (NestJS)

- DTOs avec class-validator
- Validation automatique des types
- Messages d'erreur en français

## 📝 Modèle de données

```typescript
interface Entreprise {
  id: number;
  raison_sociale: string;           // Obligatoire
  siret?: string;                   // 14 chiffres
  forme_juridique?: string;
  adresse?: string;
  code_postal?: string;             // 5 chiffres
  ville?: string;
  telephone?: string;
  email?: string;
  capital_social?: number;
  numero_tva_intra?: string;
  code_naf?: string;
  regime_fiscal?: string;
  notes?: string;
  actif: boolean;                   // true par défaut
  date_creation: Date;
  date_modification: Date;
  exercices?: Exercice[];           // Relation OneToMany
}
```

## 🔄 Workflow

```
┌─────────────────────┐
│ /selection-entreprise│
└──────────┬──────────┘
           │
           ├──► Créer ──► /entreprises ──► POST /api/entreprises ──► /selection-entreprise
           │
           ├──► Modifier ──► /entreprises/[id]/edit ──► PATCH /api/entreprises/:id ──► /selection-entreprise
           │
           └──► Supprimer ──► Confirmation ──► DELETE /api/entreprises/:id ──► /selection-entreprise
```

## 🧪 Tests manuels

### Test création

1. Aller sur `/entreprises`
2. Remplir uniquement "Raison sociale" : "Test SARL"
3. Cliquer sur "Créer l'entreprise"
4. ✅ Entreprise créée et visible dans `/selection-entreprise`

### Test modification

1. Créer une entreprise
2. Aller sur `/entreprises/[id]/edit`
3. Modifier "Ville" : "Paris"
4. Cliquer sur "Modifier l'entreprise"
5. ✅ Modification enregistrée

### Test suppression

1. Créer une entreprise de test
2. Aller sur `/entreprises/[id]/edit`
3. Cliquer sur "🗑️ Supprimer"
4. Confirmer
5. ✅ Entreprise supprimée et disparue de `/selection-entreprise`

## 🐛 Problèmes connus

Aucun problème connu actuellement.

## 📚 Documentation technique

- [CONFIG.md](./CONFIG.md) - Configuration centralisée
- [CONTRAINTES.md](./CONTRAINTES.md) - Règles de modification
- [CHANGELOG.md](./CHANGELOG.md) - Historique

## 🔐 Sécurité

- ✅ Validation côté client et serveur
- ✅ Confirmation pour suppression
- ✅ Aucune donnée sensible en clair
- ✅ Données 100% locales (SQLite)
- ✅ Pas de données dans le cloud

## 🚀 Déploiement

Le module est intégré dans le frontend principal. Après modification :

```bash
# Frontend
cd comptabilite-france/frontend
npm run build

# Backend (si modifications entities/services)
cd comptabilite-france/backend
npm run build
```

## 📄 Licence

UNLICENSED - Usage privé uniquement

---

**Dernière mise à jour** : 2025-11-16
**Auteur** : Alain Nataf
**Version** : 1.0.0
