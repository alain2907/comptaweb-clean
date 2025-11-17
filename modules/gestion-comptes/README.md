# Module Gestion Comptes

## Vue d'ensemble

Module autonome pour la gestion complète des comptes comptables (CRUD : Création, Lecture, Édition, Suppression).

**Version**: 1.0.0
**Date**: 2025-01-17
**Statut**: Production Ready

## Fonctionnalités

### 1. Création de comptes (`/comptes`)
- Formulaire de création avec validation
- Support des comptes avec TVA
- Configuration des comptes de charge et TVA associés
- Gestion du statut actif/inactif

### 2. Édition de comptes (`/comptes/[id]/edit`)
- Modification de tous les champs
- Validation des données
- Préservation de l'historique (entreprise_id non modifiable)

### 3. Suppression de comptes
- Confirmation avant suppression
- Suppression irréversible (pas de soft delete)
- Protection par message d'avertissement

## Structure des fichiers

```
modules/gestion-comptes/
├── README.md                           # Ce fichier
├── CONFIG.md                           # Configuration centralisée
├── CONTRAINTES.md                      # Règles de modification strictes
├── CHANGELOG.md                        # Historique des versions
├── .env.lock                           # Variables d'environnement figées
├── .gitignore                          # Fichiers à ne pas commiter
└── frontend/
    ├── components/
    │   └── CompteForm.tsx             # Composant formulaire réutilisable
    └── pages/
        ├── comptes.tsx                 # Page de création
        └── comptes/
            └── [id]/
                └── edit.tsx            # Page d'édition/suppression
```

## Modèle de données

### Entité Compte

```typescript
interface Compte {
  id: number;                           // ID auto-généré
  entreprise_id: number;                // ID de l'entreprise (obligatoire)
  numero_compte: string;                // Numéro du compte (max 20 chars)
  libelle: string;                      // Libellé (max 255 chars)
  actif: boolean;                       // Statut actif/inactif
  taux_tva: number | null;             // Taux de TVA en % (0-100)
  compte_charge: string | null;        // Compte de charge associé
  compte_tva: string | null;           // Compte de TVA associé
}
```

### Validation des champs

- **numero_compte**: Obligatoire, max 20 caractères
- **libelle**: Obligatoire, max 255 caractères
- **taux_tva**: Optionnel, entre 0 et 100 si défini
- **compte_charge**: Optionnel, max 20 caractères
- **compte_tva**: Optionnel, max 20 caractères
- **actif**: Boolean, défaut `true`

## API Backend

### Endpoints utilisés

```typescript
GET    /comptes?entreprise_id={id}       // Liste des comptes
GET    /comptes/search?query={q}         // Recherche de comptes
POST   /comptes                          // Création
PATCH  /comptes/:id                      // Mise à jour
DELETE /comptes/:id                      // Suppression
```

### Client API

```typescript
import { comptesApi } from '@/api/comptes';

// Récupérer tous les comptes d'une entreprise
const comptes = await comptesApi.getAll(entrepriseId);

// Rechercher des comptes
const results = await comptesApi.search(entrepriseId, 'banque');

// Créer un compte
const compte = await comptesApi.create({
  entreprise_id: 1,
  numero_compte: '512000',
  libelle: 'Banque',
  actif: true,
  taux_tva: null,
  compte_charge: null,
  compte_tva: null
});

// Modifier un compte
await comptesApi.update(compteId, {
  libelle: 'Banque Société Générale'
});

// Supprimer un compte
await comptesApi.delete(compteId);
```

## Composants

### CompteForm

Composant de formulaire réutilisable pour création et édition.

**Props**:
```typescript
interface CompteFormProps {
  entrepriseId?: number;                // Pour création
  compte?: Compte;                      // Pour édition
  onSubmit: (data: Partial<Compte>) => Promise<void>;
  onCancel: () => void;
  isLoading?: boolean;
}
```

**Sections du formulaire**:

1. **Informations du compte** (Bleu)
   - Numéro de compte
   - Libellé

2. **Configuration TVA** (Vert)
   - Taux de TVA (%)
   - Compte de charge
   - Compte de TVA

3. **Statut** (Gris)
   - Compte actif (checkbox)

**Validation**:
- Validation en temps réel
- Messages d'erreur en français
- Désactivation du formulaire pendant chargement

## Pages

### Page de création (`/comptes`)

**Fonctionnalités**:
- Formulaire vierge pour nouveau compte
- Entreprise pré-sélectionnée depuis contexte
- Redirection vers `/edition-comptes` après création
- Gestion des erreurs backend

**Sécurité**:
- Vérification de l'entreprise sélectionnée
- Redirection si aucune entreprise

### Page d'édition (`/comptes/[id]/edit`)

**Fonctionnalités**:
- Chargement du compte existant
- Formulaire pré-rempli
- Bouton de suppression en haut à droite
- Redirection vers `/edition-comptes` après modification

**Sécurité**:
- Vérification de l'existence du compte
- Confirmation avant suppression
- Message d'avertissement clair

## Contextes utilisés

### EntrepriseContext

```typescript
import { useEntreprise } from '@/contexts/EntrepriseContext';

const { entrepriseSelectionnee } = useEntreprise();
```

**Fournit**:
- `entrepriseSelectionnee`: Entreprise courante
- Utilisé pour filtrer les comptes par entreprise

## Workflow utilisateur

### Création d'un compte

1. Depuis `/edition-comptes`, cliquer sur "Nouveau compte"
2. Remplir le formulaire de création
3. Cliquer sur "Créer"
4. Retour automatique à `/edition-comptes`

### Modification d'un compte

1. Depuis `/edition-comptes`, cliquer sur un compte
2. Modifier les champs souhaités
3. Cliquer sur "Mettre à jour"
4. Retour automatique à `/edition-comptes`

### Suppression d'un compte

1. Depuis `/comptes/[id]/edit`, cliquer sur "Supprimer" (rouge, en haut)
2. Confirmer dans la boîte de dialogue
3. Retour automatique à `/edition-comptes`

## Design et UX

### Palette de couleurs

- **Bleu** (`bg-blue-50`): Informations principales du compte
- **Vert** (`bg-green-50`): Configuration TVA
- **Gris** (`bg-gray-50`): Statut

### Messages utilisateur

Tous les messages sont en français:
- Succès: "Compte créé avec succès !"
- Erreur: Messages backend traduits ou génériques en français
- Confirmation: "Êtes-vous sûr de vouloir supprimer..."

### États de chargement

- Spinner pendant chargement initial
- Boutons désactivés pendant soumission
- Texte des boutons change ("Enregistrement...")

## Intégration dans l'application principale

### Copie des fichiers

```bash
# Copier le composant
cp modules/gestion-comptes/frontend/components/CompteForm.tsx \
   comptabilite-france/frontend/src/components/comptes/

# Copier la page de création
cp modules/gestion-comptes/frontend/pages/comptes.tsx \
   comptabilite-france/frontend/src/pages/

# Copier la page d'édition
cp modules/gestion-comptes/frontend/pages/comptes/[id]/edit.tsx \
   comptabilite-france/frontend/src/pages/comptes/[id]/
```

### Ajustement des imports

Dans les fichiers copiés, corriger les imports relatifs:

```typescript
// Avant (dans module)
import { comptesApi } from '../../../comptabilite-france/frontend/src/api/comptes';

// Après (dans app)
import { comptesApi } from '@/api/comptes';
```

## Tests

### Tests manuels recommandés

1. **Création**:
   - Créer un compte sans TVA
   - Créer un compte avec TVA
   - Vérifier validation des champs obligatoires
   - Vérifier validation du taux TVA (0-100)

2. **Édition**:
   - Modifier le libellé
   - Changer le taux de TVA
   - Activer/désactiver un compte
   - Vérifier que `entreprise_id` n'est pas modifiable

3. **Suppression**:
   - Supprimer un compte
   - Vérifier la confirmation
   - Vérifier que le compte disparaît de la liste

4. **Navigation**:
   - Tester tous les boutons "Annuler"
   - Vérifier redirections après actions

## Maintenance

### Logs et débogage

- Erreurs loggées dans console: `console.error('Erreur lors de...', err)`
- Messages utilisateur via `alert()` (TODO: remplacer par composant Toast)

### Points d'amélioration futurs

1. Remplacer `alert()` par composant Toast
2. Ajouter pagination si > 100 comptes
3. Ajouter recherche en temps réel
4. Ajouter tri des colonnes
5. Ajouter export CSV/Excel

## Support

Pour toute question ou problème:

1. Consulter `CONFIG.md` pour configuration
2. Consulter `CONTRAINTES.md` pour règles de modification
3. Consulter `CHANGELOG.md` pour historique

## Licence

Propriétaire - Comptabilité France © 2025
