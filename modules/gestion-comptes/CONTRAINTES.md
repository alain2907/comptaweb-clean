# Contraintes du module Gestion Comptes

## RÈGLES STRICTES À RESPECTER

Ce document liste les contraintes ABSOLUES du module. Toute modification DOIT respecter ces règles.

**Version**: 1.0.0
**Date**: 2025-01-17
**Statut**: PROTÉGÉ

---

## ⚠️ RÈGLE 1 : Intégrité des données

### 1.1 Champs obligatoires NON MODIFIABLES

Ces champs NE DOIVENT JAMAIS être rendus optionnels:

```typescript
interface CompteRequired {
  numero_compte: string;    // OBLIGATOIRE
  libelle: string;          // OBLIGATOIRE
  entreprise_id: number;    // OBLIGATOIRE
}
```

**Raison**: Ces champs sont essentiels pour l'intégrité comptable.

### 1.2 Champs optionnels NON MODIFIABLES

Ces champs DOIVENT rester optionnels (nullable):

```typescript
interface CompteOptional {
  taux_tva: number | null;        // Optionnel
  compte_charge: string | null;   // Optionnel
  compte_tva: string | null;      // Optionnel
}
```

**Raison**: Tous les comptes n'ont pas de TVA associée.

### 1.3 Valeurs par défaut PROTÉGÉES

```typescript
const PROTECTED_DEFAULTS = {
  actif: true  // TOUJOURS true par défaut
};
```

**Raison**: Un compte créé doit être actif par défaut.

---

## ⚠️ RÈGLE 2 : Validation des données

### 2.1 Limites de longueur NON NÉGOCIABLES

```typescript
const MAX_LENGTHS = {
  numero_compte: 20,      // NE PAS AUGMENTER
  libelle: 255,           // NE PAS AUGMENTER
  compte_charge: 20,      // NE PAS AUGMENTER
  compte_tva: 20          // NE PAS AUGMENTER
};
```

**Raison**: Correspond au schéma de la base de données SQLite.

### 2.2 Plage du taux de TVA

```typescript
const TVA_CONSTRAINTS = {
  min: 0,
  max: 100,
  step: 0.01
};
```

**Raison**: Un taux de TVA est toujours entre 0% et 100%.

### 2.3 Validation côté client OBLIGATOIRE

- TOUJOURS valider avant soumission
- TOUJOURS afficher les erreurs en français
- TOUJOURS désactiver le bouton pendant validation

**Raison**: Éviter les allers-retours inutiles avec le backend.

---

## ⚠️ RÈGLE 3 : Sécurité

### 3.1 Authentification OBLIGATOIRE

```typescript
// TOUJOURS vérifier l'authentification Firebase
if (!isAuthenticated) {
  // Bloquer l'accès
}
```

**Raison**: Les données comptables sont sensibles.

### 3.2 Entreprise sélectionnée OBLIGATOIRE

```typescript
// TOUJOURS vérifier qu'une entreprise est sélectionnée
if (!entrepriseSelectionnee) {
  router.push('/selection-entreprise');
  return;
}
```

**Raison**: Un compte appartient TOUJOURS à une entreprise.

### 3.3 Champs NON MODIFIABLES en édition

```typescript
const READ_ONLY_FIELDS = [
  'id',              // JAMAIS modifiable
  'entreprise_id'    // JAMAIS modifiable
];
```

**Raison**: Préserver l'intégrité référentielle.

---

## ⚠️ RÈGLE 4 : Expérience utilisateur

### 4.1 Confirmations OBLIGATOIRES

```typescript
// TOUJOURS demander confirmation pour suppression
if (!confirm('Êtes-vous sûr...')) {
  return;
}
```

**Raison**: Suppression irréversible, éviter les erreurs.

### 4.2 Messages en FRANÇAIS UNIQUEMENT

- Tous les messages utilisateur en français
- Pas de messages techniques en anglais
- Messages clairs et explicites

**Raison**: Application française pour utilisateurs francophones.

### 4.3 États de chargement OBLIGATOIRES

```typescript
// TOUJOURS afficher l'état de chargement
setIsLoading(true);
try {
  // ...
} finally {
  setIsLoading(false);
}
```

**Raison**: Feedback visuel indispensable.

---

## ⚠️ RÈGLE 5 : Navigation

### 5.1 Redirections PROTÉGÉES

```typescript
const PROTECTED_REDIRECTS = {
  afterCreate: '/edition-comptes',     // NE PAS CHANGER
  afterEdit: '/edition-comptes',       // NE PAS CHANGER
  afterDelete: '/edition-comptes',     // NE PAS CHANGER
  afterCancel: '/edition-comptes'      // NE PAS CHANGER
};
```

**Raison**: Cohérence de navigation dans l'application.

### 5.2 URL des pages PROTÉGÉES

```typescript
const PROTECTED_ROUTES = {
  create: '/comptes',                  // NE PAS CHANGER
  edit: '/comptes/[id]/edit'          // NE PAS CHANGER
};
```

**Raison**: Routes attendues par l'application principale.

---

## ⚠️ RÈGLE 6 : API Backend

### 6.1 Endpoints NON MODIFIABLES

```typescript
const PROTECTED_ENDPOINTS = {
  list: 'GET /comptes',
  create: 'POST /comptes',
  update: 'PATCH /comptes/:id',
  delete: 'DELETE /comptes/:id'
};
```

**Raison**: Correspond au backend NestJS existant.

### 6.2 Structure des requêtes PROTÉGÉE

```typescript
// Création - TOUJOURS envoyer entreprise_id
{
  entreprise_id: number,
  numero_compte: string,
  libelle: string,
  // ...
}

// Mise à jour - JAMAIS envoyer id ou entreprise_id
{
  // id: number,              // INTERDIT
  // entreprise_id: number,   // INTERDIT
  numero_compte?: string,
  libelle?: string,
  // ...
}
```

**Raison**: Contrat d'API avec le backend.

---

## ⚠️ RÈGLE 7 : Design

### 7.1 Couleurs des sections PROTÉGÉES

```typescript
const PROTECTED_COLORS = {
  informations: 'blue',    // NE PAS CHANGER
  tva: 'green',           // NE PAS CHANGER
  statut: 'gray'          // NE PAS CHANGER
};
```

**Raison**: Cohérence visuelle avec module entreprises.

### 7.2 Layout du formulaire PROTÉGÉ

- Section 1: Informations du compte (2 colonnes)
- Section 2: Configuration TVA (3 colonnes)
- Section 3: Statut (1 colonne)
- Boutons: Annuler (gauche) + Action (droite)

**Raison**: UX cohérente avec le reste de l'application.

---

## ⚠️ RÈGLE 8 : Performance

### 8.1 Chargement OPTIMISÉ

```typescript
// TOUJOURS charger les comptes par entreprise
await comptesApi.getAll(entrepriseId);

// JAMAIS charger tous les comptes
// await comptesApi.getAll(); // INTERDIT
```

**Raison**: Performances avec grandes bases de données.

### 8.2 Pas de re-fetch inutile

```typescript
// Charger UNE SEULE FOIS au montage
useEffect(() => {
  loadCompte();
}, [id, entrepriseSelectionnee]);

// PAS de re-fetch à chaque render
```

**Raison**: Économie de bande passante.

---

## ⚠️ RÈGLE 9 : Gestion des erreurs

### 9.1 Try-catch OBLIGATOIRE

```typescript
// TOUJOURS wrapper les appels API
try {
  await comptesApi.create(data);
} catch (err) {
  // Gérer l'erreur
}
```

**Raison**: Éviter les crashes silencieux.

### 9.2 Messages d'erreur UTILISATEUR

```typescript
// TOUJOURS traduire les erreurs backend
const errorMsg = err.response?.data?.message || 'Erreur générique';
alert(Array.isArray(errorMsg) ? errorMsg.join('\n') : errorMsg);
```

**Raison**: Messages compréhensibles pour l'utilisateur.

---

## ⚠️ RÈGLE 10 : Documentation

### 10.1 Modifications DOCUMENTÉES

Toute modification DOIT être documentée dans:
1. `CHANGELOG.md` - Historique des changements
2. `CONFIG.md` - Configuration mise à jour
3. Ce fichier si nouvelle contrainte

**Raison**: Traçabilité et maintenance.

### 10.2 Commentaires CODE

```typescript
// TOUJOURS commenter les sections du formulaire
// Section 1: Informations du compte

// TOUJOURS commenter les validations complexes
// Vérifier que le taux est entre 0 et 100
```

**Raison**: Compréhension rapide du code.

---

## 🚫 INTERDICTIONS ABSOLUES

### 1. NE JAMAIS modifier la structure de Compte sans mettre à jour le backend
### 2. NE JAMAIS supprimer la validation côté client
### 3. NE JAMAIS afficher des messages techniques à l'utilisateur
### 4. NE JAMAIS permettre la modification de `entreprise_id` en édition
### 5. NE JAMAIS supprimer sans confirmation
### 6. NE JAMAIS utiliser `any` type sans justification
### 7. NE JAMAIS hardcoder des URLs complètes (utiliser routing Next.js)
### 8. NE JAMAIS exposer des IDs ou clés sensibles dans l'URL
### 9. NE JAMAIS faire de requête API sans gestion d'erreur
### 10. NE JAMAIS déployer sans tester la création, édition, suppression

---

## ✅ CHECKLIST de modification

Avant toute modification du module:

- [ ] La modification respecte TOUTES les règles ci-dessus
- [ ] Les tests manuels passent (création, édition, suppression)
- [ ] La documentation est mise à jour (README, CONFIG, CHANGELOG)
- [ ] Les imports sont corrects
- [ ] Les messages sont en français
- [ ] La validation fonctionne
- [ ] Les états de chargement sont affichés
- [ ] Les erreurs sont gérées
- [ ] Les redirections fonctionnent
- [ ] Le design est cohérent

---

## 📞 En cas de doute

Si vous devez modifier quelque chose qui viole ces contraintes:

1. **NE PAS MODIFIER** sans validation
2. Documenter la raison de la modification
3. Vérifier l'impact sur le backend
4. Tester exhaustivement
5. Mettre à jour TOUTE la documentation

---

## 🔒 Protection du module

Ce module est PROTÉGÉ par:

- `.env.lock` - Variables d'environnement figées
- `.gitignore` - Fichiers à ne pas commiter
- Cette documentation - Règles strictes

**RESPECTER CES CONTRAINTES = MODULE STABLE ET MAINTENABLE**

---

**Dernière mise à jour**: 2025-01-17
**Responsable**: Équipe Comptabilité France
