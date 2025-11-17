# Module Journaux Édition

Module d'affichage et d'édition des écritures par journal et par période.

## Description

Ce module permet de **consulter et modifier** les écritures comptables d'un journal spécifique sur une période donnée.

**État comptable avec édition inline** : Modification directe des cellules par double-clic.

## Fonctionnalités

### Page de sélection (`/journaux-edition`)
- Sélection du journal (liste déroulante des journaux actifs)
- Sélection de la période (date début / date fin)
- Raccourcis période : Mois en cours, Mois dernier, Exercice complet
- Bouton "Afficher les écritures"
- Validation : journal et période obligatoires

### Page d'affichage et d'édition (`/journaux/[code]/ecritures`)
- Affichage des écritures filtrées par journal et période via URL (`?dateDebut=AAAA-MM-JJ&dateFin=AAAA-MM-JJ`)
- Colonnes : N° | Date | Pièce | Compte | Libellé écriture | Débit | Crédit
- **Édition inline** : Double-clic sur n'importe quelle cellule pour modifier
  - N° : Lecture seule
  - Date : Éditeur de date
  - Pièce : Texte éditable
  - Compte : Numéro de compte éditable
  - Libellé écriture : Texte éditable
  - Débit/Crédit : Nombres éditables
  - Validation : Entrée pour sauvegarder, Échap pour annuler, blur pour sauvegarder
- Totaux par mois (Débit / Crédit)
- Total général du journal
- Détection des écritures non équilibrées
- Alertes visuelles si déséquilibre (fond rouge)

## Structure

```
modules/journaux-edition/
├── README.md
├── CHANGELOG.md
└── frontend/
    └── pages/
        ├── journaux-edition.tsx          (sélection journal + période)
        └── journaux-edition/
            └── [id].tsx                   (ancien - déprécié)
```

**Note** : La page `[id].tsx` est obsolète et n'est plus utilisée. L'affichage utilise `/journaux/[code]/ecritures`.

## Accès

**Menu** : États → Édition des journaux

**URL principale** : `/journaux-edition`

**Flow** :
1. `/journaux-edition` → Sélection journal + période
2. Clic "Afficher" → Redirection vers `/journaux/[code]/ecritures?dateDebut=X&dateFin=Y`

## Fonctionnement

### Page de sélection

1. Chargement des journaux actifs via `journauxApi.findByEntreprise(entrepriseId)`
2. Initialisation des dates avec l'exercice en cours
3. Utilisateur sélectionne un journal et une période
4. Validation des champs
5. Redirection vers `/journaux/{code}/ecritures?dateDebut={debut}&dateFin={fin}`

### Page d'affichage avec édition inline

La page `/journaux/[code]/ecritures` :
- Lit les paramètres URL : `code` (code journal), `dateDebut`, `dateFin`
- Filtre les écritures par journal et période via `ecrituresApi.getAll(entrepriseId, exerciceId, journalId, dateDebut, dateFin)`
- Groupe les écritures par mois
- Affiche les totaux et détecte les déséquilibres
- Édition inline avec composant `EditableCell` :
  - Double-clic pour activer l'édition
  - Entrée ou blur pour sauvegarder
  - Échap pour annuler
  - Sauvegarde automatique via API (`ecrituresApi.update()` ou `lignesApi.update()`)

## API utilisée

- `journauxApi.findByEntreprise(id)` : Liste des journaux actifs
- `ecrituresApi.getAll(entrepriseId, exerciceId, journalId, dateDebut, dateFin)` : Écritures filtrées par journal et période
- `ecrituresApi.update(id, data)` : Mise à jour d'une écriture (date, pièce, libellé)
- `lignesApi.update(id, data)` : Mise à jour d'une ligne d'écriture (compte, débit, crédit)

## Dépendances Backend

Ce module nécessite :

1. **JournauxService** (NestJS)
   - Méthode `findByEntreprise(entrepriseId)` pour lister les journaux

2. **EcrituresService** (NestJS)
   - Méthode `findAll()` avec filtres journal + dates

3. **Koyeb Proxy Backend**
   - Route `GET /journaux?entrepriseId=X`
   - Route `GET /ecritures?entrepriseId=X&exerciceId=Y&journalId=Z&dateDebut=D1&dateFin=D2`

4. **Vercel Frontend**
   - API client `journauxApi.findByEntreprise(id)`
   - API client `ecrituresApi.getAll()` avec paramètres de filtrage

## Fonctionnalités

- ✅ Consultation des écritures par journal et période
- ✅ Filtrage par journal et période via URL (`?dateDebut=X&dateFin=Y`)
- ✅ Modification inline des écritures (double-clic sur cellule)
- ✅ Modification des champs : Date, Pièce, Compte, Libellé, Débit, Crédit
- ✅ Sauvegarde automatique à chaque modification
- ✅ Totaux par mois et total général
- ✅ Détection des écritures déséquilibrées
- ✅ Seuls les journaux actifs sont affichés dans le sélecteur
- ❌ Pas de création d'écritures (utiliser la saisie rapide)
- ❌ Pas de suppression d'écritures

## Version

Voir [CHANGELOG.md](./CHANGELOG.md)
