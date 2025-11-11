# Parcours Utilisateur - Modules

## Modules disponibles

1. **Module Auth** (auth-backend + auth-frontend)
2. **Module Gestion Entreprises** (gestion-entreprises-backend + gestion-entreprises-frontend)

## Flux de navigation entre modules

```
MODULE AUTH
│
1. Login Firebase (/login-firebase)
   │ Module: auth-frontend
   │ Authentification avec Firebase Auth
   ↓
2. Dashboard Firebase (/dashboard-firebase)
   │ Module: auth-frontend
   │ Affiche:
   │   - Informations utilisateur
   │   - Informations licence
   │   - Bouton "Gérer mes entreprises"
   ↓
   │
MODULE GESTION ENTREPRISES
│
3. Sélection Entreprise (/selection-entreprise)
   │ Module: gestion-entreprises-frontend
   │ Choix de l'entreprise et exercice comptable
   ↓
4. Modules métier (à venir)
```

## Règles d'accès

- **Obligatoire** : Authentification Firebase valide pour accéder aux modules
- **Point d'entrée unique** : `/login-firebase`
- Toutes les routes sauf `/login-firebase` sont protégées

## Implémentation de la protection

### Pages protégées
- `/selection-entreprise` : Vérifie `auth.currentUser`, redirige vers `/login-firebase` si non authentifié
- Toutes les pages de modules doivent implémenter cette vérification

### Code de protection type
```typescript
useEffect(() => {
  const user = auth.currentUser;
  if (!user) {
    router.push('/login-firebase');
  }
}, [router]);
```
