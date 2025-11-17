# Configuration du module Gestion Comptes

## Configuration centralisée

Ce fichier centralise TOUTES les configurations du module pour faciliter la maintenance.

**Version**: 1.0.0
**Date**: 2025-01-17

## Routes

### Pages frontend

```typescript
// Page de création
const ROUTE_CREATE = '/comptes';

// Page d'édition
const ROUTE_EDIT = '/comptes/[id]/edit';

// Page de liste (existante, hors module)
const ROUTE_LIST = '/edition-comptes';

// Page de sélection entreprise
const ROUTE_SELECT_ENTREPRISE = '/selection-entreprise';
```

### Redirections

```typescript
// Après création → Liste des comptes
afterCreate: '/edition-comptes'

// Après édition → Liste des comptes
afterEdit: '/edition-comptes'

// Après suppression → Liste des comptes
afterDelete: '/edition-comptes'

// Après annulation → Liste des comptes
afterCancel: '/edition-comptes'

// Si pas d'entreprise → Sélection entreprise
noEntreprise: '/selection-entreprise'
```

## API Endpoints

### Base URL

```typescript
// Mode local (développement)
const API_BASE_LOCAL = 'http://localhost:3001/api';

// Mode proxy (production)
const API_BASE_PROXY = process.env.NEXT_PUBLIC_CLOUD_API_URL + '/proxy';
```

### Endpoints backend

```typescript
const ENDPOINTS = {
  // Liste des comptes par entreprise
  list: 'GET /comptes?entreprise_id={id}',

  // Recherche de comptes
  search: 'GET /comptes/search?query={q}&entreprise_id={id}',

  // Création d'un compte
  create: 'POST /comptes',

  // Mise à jour d'un compte
  update: 'PATCH /comptes/:id',

  // Suppression d'un compte
  delete: 'DELETE /comptes/:id',

  // Fusion de comptes (avancé, hors module)
  merge: 'POST /comptes/fusionner'
};
```

## Modèle de données

### Schéma TypeScript

```typescript
interface Compte {
  id: number;
  entreprise_id: number;
  numero_compte: string;
  libelle: string;
  actif: boolean;
  taux_tva: number | null;
  compte_charge: string | null;
  compte_tva: string | null;
}
```

### Valeurs par défaut

```typescript
const DEFAULT_COMPTE: Partial<Compte> = {
  actif: true,
  taux_tva: null,
  compte_charge: null,
  compte_tva: null
};
```

### Contraintes de validation

```typescript
const VALIDATION_RULES = {
  numero_compte: {
    required: true,
    maxLength: 20,
    errorMsg: 'Le numéro de compte est obligatoire (max 20 caractères)'
  },

  libelle: {
    required: true,
    maxLength: 255,
    errorMsg: 'Le libellé est obligatoire (max 255 caractères)'
  },

  taux_tva: {
    required: false,
    min: 0,
    max: 100,
    step: 0.01,
    errorMsg: 'Le taux de TVA doit être entre 0 et 100'
  },

  compte_charge: {
    required: false,
    maxLength: 20,
    errorMsg: 'Le compte de charge ne peut pas dépasser 20 caractères'
  },

  compte_tva: {
    required: false,
    maxLength: 20,
    errorMsg: 'Le compte de TVA ne peut pas dépasser 20 caractères'
  },

  actif: {
    required: true,
    type: 'boolean',
    default: true
  }
};
```

## Design et UI

### Couleurs des sections

```typescript
const SECTION_COLORS = {
  informations: {
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    title: 'text-blue-900'
  },

  tva: {
    bg: 'bg-green-50',
    border: 'border-green-200',
    title: 'text-green-900'
  },

  statut: {
    bg: 'bg-gray-50',
    border: 'border-gray-200',
    title: 'text-gray-900'
  }
};
```

### Boutons

```typescript
const BUTTON_STYLES = {
  primary: {
    base: 'px-6 py-2 rounded-md',
    normal: 'bg-blue-600 text-white hover:bg-blue-700',
    disabled: 'bg-gray-400 text-white cursor-not-allowed'
  },

  secondary: {
    base: 'px-6 py-2 rounded-md',
    normal: 'border border-gray-300 text-gray-700 hover:bg-gray-50',
    disabled: 'border border-gray-200 text-gray-400 cursor-not-allowed'
  },

  danger: {
    base: 'px-6 py-2 rounded-md',
    normal: 'bg-red-600 text-white hover:bg-red-700',
    disabled: 'bg-gray-400 text-white cursor-not-allowed'
  }
};
```

## Messages utilisateur

### Messages de succès

```typescript
const SUCCESS_MESSAGES = {
  create: 'Compte créé avec succès !',
  update: 'Compte mis à jour avec succès !',
  delete: 'Compte supprimé avec succès'
};
```

### Messages d'erreur

```typescript
const ERROR_MESSAGES = {
  create: 'Erreur lors de la création du compte',
  update: 'Erreur lors de la mise à jour du compte',
  delete: 'Erreur lors de la suppression du compte',
  load: 'Erreur lors du chargement du compte',
  notFound: 'Compte non trouvé',
  noEntreprise: 'Aucune entreprise sélectionnée'
};
```

### Messages de confirmation

```typescript
const CONFIRM_MESSAGES = {
  delete: (numeroCompte: string, libelle: string) =>
    `Êtes-vous sûr de vouloir supprimer le compte "${numeroCompte} - ${libelle}" ?\n\nCette action est irréversible.`
};
```

### Messages d'état

```typescript
const STATUS_MESSAGES = {
  loading: {
    page: 'Chargement du compte...',
    submit: 'Enregistrement...'
  },

  buttonLabels: {
    create: 'Créer',
    update: 'Mettre à jour',
    delete: 'Supprimer',
    cancel: 'Annuler'
  }
};
```

## Formulaire

### Sections du formulaire

```typescript
const FORM_SECTIONS = {
  informations: {
    title: 'Informations du compte',
    order: 1,
    fields: ['numero_compte', 'libelle']
  },

  tva: {
    title: 'Configuration TVA',
    order: 2,
    fields: ['taux_tva', 'compte_charge', 'compte_tva']
  },

  statut: {
    title: 'Statut',
    order: 3,
    fields: ['actif']
  }
};
```

### Labels des champs

```typescript
const FIELD_LABELS = {
  numero_compte: 'Numéro de compte',
  libelle: 'Libellé',
  taux_tva: 'Taux de TVA (%)',
  compte_charge: 'Compte de charge',
  compte_tva: 'Compte de TVA',
  actif: 'Compte actif'
};
```

### Placeholders

```typescript
const FIELD_PLACEHOLDERS = {
  numero_compte: '512000',
  libelle: 'Banque',
  taux_tva: '20',
  compte_charge: '601000',
  compte_tva: '445660'
};
```

## Performance

### Limites

```typescript
const LIMITS = {
  // Nombre max de comptes affichés par page (si pagination)
  itemsPerPage: 50,

  // Timeout pour les requêtes API (ms)
  apiTimeout: 30000,

  // Délai pour débounce de recherche (ms)
  searchDebounce: 300
};
```

### Cache

```typescript
const CACHE_CONFIG = {
  // Durée de validité du cache (ms)
  ttl: 5 * 60 * 1000, // 5 minutes

  // Clés de cache
  keys: {
    comptes: (entrepriseId: number) => `comptes_${entrepriseId}`,
    compte: (id: number) => `compte_${id}`
  }
};
```

## Sécurité

### Permissions

```typescript
const PERMISSIONS = {
  // Toutes les opérations nécessitent une entreprise sélectionnée
  requireEntreprise: true,

  // Toutes les opérations nécessitent une authentification Firebase
  requireAuth: true,

  // Champs non modifiables en édition
  readOnlyFields: ['id', 'entreprise_id']
};
```

## Dépendances

### Packages npm

```json
{
  "react": "^18.0.0",
  "next": "^13.0.0",
  "typescript": "^5.0.0"
}
```

### API clients

```typescript
const API_CLIENTS = {
  comptes: '@/api/comptes',
  entreprises: '@/api/entreprises'
};
```

### Contextes

```typescript
const CONTEXTS = {
  entreprise: '@/contexts/EntrepriseContext'
};
```

## Variables d'environnement

### Requises

```bash
# Mode API (local | proxy)
NEXT_PUBLIC_API_MODE=proxy

# URL de l'API cloud (Koyeb)
NEXT_PUBLIC_CLOUD_API_URL=https://actual-mariya-comptabilite-68bab61c.koyeb.app/api
```

### Optionnelles

```bash
# Debug mode
DEBUG_MODE=false

# Activer logs détaillés
VERBOSE_LOGS=false
```

## Déploiement

### Build

```bash
# Build Next.js
npm run build

# Vérifier types TypeScript
npm run type-check
```

### Variables Vercel

```bash
# Configurer sur Vercel
vercel env add NEXT_PUBLIC_API_MODE production
vercel env add NEXT_PUBLIC_CLOUD_API_URL production
```

## Maintenance

### Points de modification fréquents

1. **Ajouter un champ**:
   - Modifier `Compte` interface
   - Ajouter dans `FORM_SECTIONS`
   - Ajouter dans `FIELD_LABELS`
   - Ajouter validation dans `VALIDATION_RULES`
   - Ajouter dans `CompteForm.tsx`

2. **Changer une route**:
   - Modifier dans section `Routes` ci-dessus
   - Mettre à jour dans tous les `router.push()`

3. **Changer un message**:
   - Modifier dans sections `Messages` ci-dessus
   - Messages centralisés pour i18n futur

### Changelog

Toute modification de configuration DOIT être documentée dans `CHANGELOG.md`.

## Support

Pour questions sur la configuration:
1. Vérifier ce fichier `CONFIG.md`
2. Consulter `CONTRAINTES.md` pour règles
3. Consulter `CHANGELOG.md` pour historique
