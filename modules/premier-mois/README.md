# Module Premier Mois

Module de consultation et gestion des écritures du premier mois de l'exercice comptable.

## Description

Ce module permet de :
- Visualiser toutes les écritures du premier mois de l'exercice en cours
- Éditer les écritures existantes
- Supprimer les écritures

**Limitation** : Le module affiche UNIQUEMENT les écritures du premier mois (calculé automatiquement à partir de la date de début de l'exercice).

## Structure

```
modules/premier-mois/
├── README.md                        # Ce fichier
├── CHANGELOG.md                     # Historique des versions
├── .gitignore                       # Fichiers à ignorer
└── frontend/
    └── pages/
        ├── premier-mois.tsx         # Page liste des écritures
        └── edit/
            └── [id].tsx             # Redirection vers édition
```

## Pages

### `/premier-mois` - Liste des écritures

Affiche toutes les écritures du premier mois de l'exercice avec :
- Date, journal, pièce, libellé
- Total débit/crédit par écriture
- Vérification d'équilibre (highlight rouge si déséquilibré)
- Actions : éditer, supprimer

**Calcul du premier mois** :
- Date début : `exercice.date_debut`
- Date fin : Dernier jour du même mois (ex: si début = 01/01/2025, fin = 31/01/2025)

### `/premier-mois/edit/[id]` - Édition

Redirige vers la page de saisie rapide avec l'écriture pré-chargée pour édition.

## Accès

**Menu** : États → Premier mois (en haut)

## Fonctionnalités

### Consultation
- Filtrage automatique sur le premier mois
- Affichage tableau avec totaux
- Vérification équilibre débit/crédit

### Édition
- Bouton ✏️ sur chaque ligne
- Redirection vers saisie-ecriture-rapide en mode édition

### Suppression
- Bouton 🗑️ sur chaque ligne
- Confirmation avant suppression
- Rechargement automatique de la liste

## Limitations

- **Pas de création** : Les écritures ne peuvent être créées que via la saisie rapide classique
- **Premier mois uniquement** : Ne permet pas de voir les autres mois
- **58 écritures max** : Conçu pour une volumétrie limitée (pas de pagination)

## Dépendances

### APIs
- `ecrituresApi.getAll(entrepriseId, exerciceId, journalId, dateDebut, dateFin)` : Récupération des écritures filtrées par date
- `ecrituresApi.delete(id)` : Suppression

### Backend
- `EcrituresService.findAll()` : Filtrage SQL avec paramètres dateDebut/dateFin
- Koyeb proxy : Route `GET /proxy/ecritures` avec support des paramètres de date

### Contextes
- `EntrepriseContext` : Récupération entreprise et exercice en cours

### Composants
- `TopMenu` : Menu de navigation

## Améliorations techniques

### Filtrage SQL (v1.1.0)
- Filtrage côté serveur au lieu de client-side
- Utilisation des paramètres `dateDebut` et `dateFin` pour filtrer en SQL
- Contourne la limite de 100 écritures en ne chargeant que celles du premier mois
- Tri chronologique (ASC) : du 01 au 31 du mois

### Affichage
- Code journal (AN, BQ, CA, etc.) au lieu de l'ID numérique
- Ordre chronologique croissant (plus ancien en haut)
- Highlight rouge pour les écritures non équilibrées

## Version

Voir [CHANGELOG.md](./CHANGELOG.md)
