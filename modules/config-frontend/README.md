# Module Config Frontend

Page Next.js pour la configuration automatique du backend local en 1 clic.

## Fonctionnalités

- Affiche automatiquement le Firebase UID de l'utilisateur connecté
- Affiche le statut actuel du backend (mode test ou configuré)
- Bouton "🚀 Configurer le Backend en 1 clic"
- Messages de succès/erreur
- Vérification automatique du statut après configuration

## Fichiers

- `configurer-backend.tsx` : Page Next.js complète avec UI

## Installation

1. Copier `src/configurer-backend.tsx` dans `frontend/src/pages/`
2. Ajouter un lien dans le dashboard :

```typescript
<button onClick={() => router.push('/configurer-backend')}>
  Configurer mon backend
</button>
```

## Utilisation

1. L'utilisateur clique sur "Configurer mon backend" depuis le dashboard
2. La page affiche son Firebase UID
3. Il clique sur "🚀 Configurer le Backend en 1 clic"
4. Le frontend envoie l'UID au backend via POST `/api/config-backend/configure`
5. Le backend met à jour son `.env` et redémarre
6. Le backend se reconnecte à Railway avec l'UID unique
7. L'utilisateur a maintenant son propre environnement isolé

## Design

Interface avec gradient violet, style moderne et responsive.
Messages de feedback clairs pour l'utilisateur.
