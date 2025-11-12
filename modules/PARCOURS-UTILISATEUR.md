# Parcours Utilisateur - Modules

## Modules disponibles

1. **Module Auth** (auth-backend + auth-frontend)
2. **Module Gestion Entreprises** (gestion-entreprises-backend + gestion-entreprises-frontend)
3. **Module Config Backend** (config-backend + config-frontend)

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
   │   - Bouton "Configurer mon backend" ← NOUVEAU
   ↓
   │
   ├─→ MODULE CONFIG BACKEND (optionnel, première utilisation)
   │   │
   │   3a. Configuration Backend (/configurer-backend)
   │      │ Module: config-frontend
   │      │ Configuration automatique en 1 clic:
   │      │   - Affiche le Firebase UID de l'utilisateur
   │      │   - Vérifie le statut du backend (test/configuré)
   │      │   - Bouton "Configurer en 1 clic"
   │      │   - Met à jour USER_ID dans .env
   │      │   - Redémarre le backend automatiquement
   │      ↓
   │      Retour au Dashboard
   │
   ↓
MODULE GESTION ENTREPRISES
│
4. Sélection Entreprise (/selection-entreprise)
   │ Module: gestion-entreprises-frontend
   │ Choix de l'entreprise et exercice comptable
   ↓
5. Modules métier (à venir)
```

## Règles d'accès

- **Obligatoire** : Authentification Firebase valide pour accéder aux modules
- **Point d'entrée unique** : `/login-firebase`
- Toutes les routes sauf `/login-firebase` sont protégées

## Architecture SaaS Hybride - Isolation Multi-Utilisateur

### Principe
Chaque utilisateur dispose de :
- Son propre backend local (SQLite sur son PC)
- Un `USER_ID` unique (son Firebase UID)
- Une connexion isolée vers Railway

### Fonctionnement
1. L'utilisateur configure son backend via `/configurer-backend`
2. Le backend met à jour son `.env` avec le Firebase UID
3. Le backend se connecte à Railway avec cet UID unique
4. Railway route les requêtes vers le bon backend selon le `userId`
5. **Isolation garantie** : Chaque utilisateur n'accède qu'à ses propres données

### Première utilisation
- Au premier login, l'utilisateur voit un bouton "Configurer mon backend"
- Configuration en 1 clic, automatique
- Pas besoin de manipulation technique

## Implémentation de la protection

### Pages protégées
- `/dashboard-firebase` : Vérifie l'authentification Firebase
- `/configurer-backend` : Vérifie l'authentification Firebase
- `/selection-entreprise` : Accès direct aux données (simplifié)
- Toutes les pages de modules doivent implémenter la vérification d'authentification

### Code de protection type
```typescript
useEffect(() => {
  const unsubscribe = auth.onAuthStateChanged((user) => {
    if (!user) {
      router.push('/login-firebase');
    }
  });
  return () => unsubscribe();
}, [router]);
```
