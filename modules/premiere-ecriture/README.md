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

## Dépendances Backend

Ce module nécessite :

1. **EcrituresService** (NestJS)
   - Méthode `findOne(id)` pour récupérer l'écriture avec ses relations
   - Relations chargées : `lignes`, `lignes.compte`, `journal`

2. **Koyeb Proxy Backend**
   - Route `GET /ecritures/:id` qui appelle `ecritures:get` via WebSocket
   - WebSocketClientService handler pour `ecritures:get`

3. **Vercel Frontend**
   - API client `ecrituresApi.getOne(id)` qui appelle `/api/ecritures/${id}`

## Améliorations Techniques (v1.1.0)

### Support Backend Complet
- Ajout du handler WebSocket `ecritures:get` dans `websocket-client.service.ts`
- Ajout de la route Koyeb `GET /ecritures/:id` dans `proxy.controller.ts`
- Architecture complète : Vercel → Koyeb (WebSocket) → Backend local (NestJS)

### Chargement des Relations
- Relations TypeORM chargées automatiquement : journal, lignes, comptes
- Affichage du code journal (AN, BQ, CA, etc.)
- Affichage des numéros de compte pour chaque ligne

## Version

Voir [CHANGELOG.md](./CHANGELOG.md)
