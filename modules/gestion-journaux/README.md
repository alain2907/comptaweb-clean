# Module Gestion Journaux

Module complet de gestion des journaux comptables pour l'application Comptabilité France.

## 📋 Vue d'ensemble

Ce module permet de créer, éditer et supprimer des journaux comptables dans le respect des normes comptables françaises. Il fournit une interface utilisateur complète et intuitive pour gérer les journaux AC (Achats), VE (Ventes), BQ (Banque), CA (Caisse), OD (Opérations Diverses), etc.

### Fonctionnalités principales

- ✅ **Création de journaux** avec validation en temps réel
- ✅ **Édition de journaux** existants
- ✅ **Suppression de journaux** avec confirmation
- ✅ **Liste des journaux** par entreprise
- ✅ **Activation/Désactivation** de journaux
- ✅ **Validation des codes** (format et unicité)
- ✅ **Design responsive** et accessible

## 🗂️ Structure des fichiers

```
modules/gestion-journaux/
├── frontend/
│   ├── components/
│   │   └── JournalForm.tsx          # Formulaire réutilisable CRUD
│   └── pages/
│       ├── journaux.tsx              # Page de création
│       └── edit/
│           └── [id].tsx              # Page d'édition/suppression
├── README.md                         # Ce fichier
├── CONFIG.md                         # Configuration détaillée
├── CONTRAINTES.md                    # Règles strictes
├── CHANGELOG.md                      # Historique des versions
├── .env.lock                         # Variables d'environnement
└── .gitignore                        # Fichiers à ignorer

Fichiers intégrés dans l'app principale:
comptabilite-france/frontend/src/
├── components/journaux/
│   └── JournalForm.tsx
├── pages/
│   ├── journaux.tsx
│   ├── journaux-list.tsx             # Page de liste
│   └── journaux/
│       └── edit/
│           └── [id].tsx
└── api/
    └── journaux.ts                   # Client API (existant)
```

## 📊 Modèle de données

### Interface Journal

```typescript
export interface Journal {
  id?: number;                    // ID auto-généré
  entreprise_id: number;          // FK vers Entreprise
  code: string;                   // Code court (2-3 lettres)
  libelle: string;                // Nom complet du journal
  actif: boolean;                 // true = actif, false = archivé
  date_creation: string;          // Date ISO 8601
}
```

### Codes de journaux courants

| Code | Libellé | Usage |
|------|---------|-------|
| AC | Achats | Factures fournisseurs |
| VE | Ventes | Factures clients |
| BQ | Banque | Mouvements bancaires |
| CA | Caisse | Espèces |
| OD | Opérations Diverses | Écritures diverses |

## 🔌 API Backend

Le module utilise l'API journaux existante :

```typescript
journauxApi.findByEntreprise(entrepriseId: number): Promise<Journal[]>
journauxApi.getById(id: number): Promise<Journal>
journauxApi.create(journal: Omit<Journal, 'id' | 'date_creation'>): Promise<Journal>
journauxApi.update(id: number, journal: Partial<Journal>): Promise<Journal>
journauxApi.delete(id: number): Promise<void>
```

**Routes backend** :
- `GET /api/journaux?entreprise_id={id}` - Liste des journaux
- `GET /api/journaux/:id` - Détails d'un journal
- `POST /api/journaux` - Créer un journal
- `PATCH /api/journaux/:id` - Mettre à jour un journal
- `DELETE /api/journaux/:id` - Supprimer un journal

## 🧩 Composants

### JournalForm

Composant de formulaire réutilisable pour création et édition.

**Props** :
```typescript
interface JournalFormProps {
  entrepriseId: number;           // ID de l'entreprise
  journal?: Journal;              // Journal à éditer (optionnel)
  onSubmit: (data: Partial<Journal>) => Promise<void>;
  onCancel: () => void;
  isLoading?: boolean;            // État de chargement
}
```

**Sections du formulaire** :
1. **Informations du journal** (Bleu) :
   - Code du journal (2-10 caractères, majuscules)
   - Libellé

2. **Statut** (Gris) :
   - Toggle actif/inactif

**Validation** :
- ✅ Code obligatoire
- ✅ Code max 10 caractères
- ✅ Libellé obligatoire
- ✅ Conversion automatique en majuscules

## 📄 Pages

### 1. `/journaux` - Création

Page de création d'un nouveau journal.

**Fonctionnalités** :
- Formulaire vierge
- Entreprise pré-sélectionnée
- Validation avant soumission
- Redirection vers `/journaux-list` après création

**Navigation** :
- Depuis `/journaux-list` via bouton "+ Nouveau journal"

### 2. `/journaux-list` - Liste

Page de liste de tous les journaux de l'entreprise.

**Fonctionnalités** :
- Table avec colonnes : Code, Libellé, Statut, Actions
- Badge vert/gris pour actif/inactif
- Bouton "Éditer" par ligne
- Bouton "+ Nouveau journal"

### 3. `/journaux/edit/[id]` - Édition/Suppression

Page d'édition et suppression d'un journal existant.

**Fonctionnalités** :
- Formulaire pré-rempli
- Bouton de suppression avec confirmation
- Redirection vers `/journaux-list` après action
- Gestion des journaux inexistants

## 🎨 Design et UX

### Palette de couleurs

- **Section Informations** : Bleu (`bg-blue-50`, `border-blue-200`)
- **Section Statut** : Gris (`bg-gray-50`, `border-gray-200`)
- **Boutons primaires** : Bleu (`bg-blue-600`)
- **Bouton suppression** : Rouge (`bg-red-600`)

### Workflow utilisateur

```
Liste journaux (/journaux-list)
    │
    ├─→ [+ Nouveau journal] → Création (/journaux)
    │                              │
    │                              └─→ [Créer] → Retour liste
    │
    └─→ [✏️ Éditer] → Édition (/journaux/edit/[id])
                           │
                           ├─→ [Mettre à jour] → Retour liste
                           ├─→ [Supprimer] → Retour liste
                           └─→ [Annuler] → Retour liste
```

## 🔗 Intégration dans l'app principale

### Étapes d'intégration

1. ✅ Copier `JournalForm.tsx` dans `frontend/src/components/journaux/`
2. ✅ Copier `journaux.tsx` dans `frontend/src/pages/`
3. ✅ Copier `journaux-list.tsx` dans `frontend/src/pages/`
4. ✅ Copier `edit/[id].tsx` dans `frontend/src/pages/journaux/edit/`
5. ✅ Vérifier les imports (chemins relatifs)
6. ✅ Ajouter lien navigation vers `/journaux-list` dans TopMenu

### Dépendances requises

- `useEntreprise` context (entreprise sélectionnée)
- `journauxApi` (client API)
- `Journal` interface (types)
- Next.js router
- Tailwind CSS

## ✅ Tests recommandés

Avant de déployer, tester :

1. **Création** :
   - ✅ Créer un journal avec code "AC"
   - ✅ Vérifier validation du code vide
   - ✅ Vérifier validation du libellé vide
   - ✅ Vérifier redirection après création

2. **Édition** :
   - ✅ Modifier le libellé d'un journal
   - ✅ Désactiver un journal (toggle)
   - ✅ Vérifier persistence en DB

3. **Suppression** :
   - ✅ Supprimer un journal non utilisé
   - ✅ Vérifier message de confirmation
   - ✅ Vérifier redirection après suppression

4. **Liste** :
   - ✅ Afficher tous les journaux
   - ✅ Filtrer actifs/inactifs (badges)
   - ✅ Navigation vers édition

## 📚 Documentation complémentaire

- **CONFIG.md** : Configuration détaillée (variables, routes, props)
- **CONTRAINTES.md** : Règles strictes à respecter
- **CHANGELOG.md** : Historique des modifications
- **.env.lock** : Variables d'environnement documentées

## 🔒 Protection et sécurité

- ✅ Fichier `.env.lock` pour documenter les variables
- ✅ Fichier `.gitignore` pour exclure les secrets
- ✅ Validation côté client ET serveur
- ✅ Pas de données sensibles exposées
- ✅ Confirmation avant suppression

## 📝 Licence

Propriétaire - Comptabilité France © 2025

---

**Version** : 1.0.0
**Dernière mise à jour** : 2025-11-17
**Auteur** : Claude Code
**Contact** : Voir CHANGELOG.md pour l'historique
