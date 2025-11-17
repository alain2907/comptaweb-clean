# Module Journaux Édition

Module d'édition d'un journal comptable existant.

## Description

Ce module permet uniquement de **modifier** un journal comptable existant (code, libellé, statut actif/inactif).

**Aucune création** : Pour créer un nouveau journal, utiliser `/journaux/nouveau`.

## Fonctionnalités

- Chargement du journal par ID
- Édition du code du journal (2-10 caractères, MAJUSCULES)
- Édition du libellé (1-100 caractères)
- Activation/désactivation du journal
- Validation et sauvegarde
- Retour automatique vers `/journaux` après succès

## Structure

```
modules/journaux-edition/
├── README.md
├── CHANGELOG.md
└── frontend/
    └── pages/
        └── journaux-edition/
            └── [id].tsx
```

## Accès

**Menu** : Non listé (accès direct uniquement)

**URL** : `/journaux-edition/[id]`

**Exemple** : `/journaux-edition/3` pour éditer le journal avec l'ID 3

## Fonctionnement

1. Récupération du journal via `journauxApi.getById(id)`
2. Pré-remplissage du formulaire
3. Modification des champs par l'utilisateur
4. Validation et envoi via `journauxApi.update(id, data)`
5. Message de succès
6. Redirection vers `/journaux` après 1.5 secondes

## Différences avec /journaux/[id]

- **journaux-edition/[id]** : Édition uniquement (ce module)
- **journaux/nouveau** : Création uniquement
- **journaux/[id]** : Ancien module mixte (création + édition) - déprécié

## API utilisée

- `journauxApi.getById(id)` : Récupération du journal
- `journauxApi.update(id, data)` : Mise à jour du journal

## Dépendances Backend

Ce module nécessite :

1. **JournauxService** (NestJS)
   - Méthode `findOne(id)` pour récupérer le journal
   - Méthode `update(id, data)` pour modifier le journal

2. **Koyeb Proxy Backend**
   - Route `GET /journaux/:id` qui appelle `journaux:get` via WebSocket
   - Route `PUT /journaux/:id` qui appelle `journaux:update` via WebSocket

3. **Vercel Frontend**
   - API client `journauxApi.getById(id)` qui appelle `/api/journaux/${id}`
   - API client `journauxApi.update(id, data)` qui appelle `/api/journaux/${id}` (PUT)

## Validation

- **Code** : 2-10 caractères obligatoires, converti en MAJUSCULES
- **Libellé** : 1-100 caractères obligatoires
- **Code unique** : Un même code ne peut exister qu'une fois par entreprise (validé côté backend)

## Limitations

- ✅ Édition uniquement
- ❌ Pas de création
- ❌ Pas de suppression (disponible dans `/journaux`)

## Version

Voir [CHANGELOG.md](./CHANGELOG.md)
