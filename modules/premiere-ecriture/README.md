# Module Première Écriture

Module d'affichage de la première écriture (ID = 1) en lecture seule.

## Description

Ce module permet uniquement de **visualiser** l'écriture avec l'ID = 1 (report d'exercice précédent).

**Aucune modification possible** : Lecture seule uniquement.

## Fonctionnalités

- Affichage de l'en-tête (date, pièce, libellé)
- Affichage du tableau des lignes (compte, libellé, débit, crédit)
- Calcul et affichage des totaux
- Vérification équilibre débit/crédit
- Statistiques (nombre de lignes, état équilibré)

## Structure

```
modules/premiere-ecriture/
├── README.md
├── CHANGELOG.md
└── frontend/
    └── pages/
        └── premiere-ecriture.tsx
```

## Accès

**Menu** : États → Première écriture

**URL** : `/premiere-ecriture`

## Limitations

- ✅ Affichage uniquement
- ❌ Pas d'édition
- ❌ Pas de suppression
- ❌ Pas de navigation vers d'autres écritures

## API utilisée

- `ecrituresApi.getOne(1)` : Récupération de l'écriture ID = 1

## Version

Voir [CHANGELOG.md](./CHANGELOG.md)
