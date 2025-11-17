# Changelog - Module Gestion Journaux

Toutes les modifications notables de ce module seront documentées dans ce fichier.

Le format est basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/),
et ce projet adhère au [Semantic Versioning](https://semver.org/lang/fr/).

---

## [1.0.0] - 2025-11-17

### Ajouté

#### Composants
- **JournalForm.tsx** - Composant de formulaire réutilisable
  - 2 sections colorées (Informations bleu, Statut gris)
  - Validation en temps réel
  - Code converti automatiquement en majuscules
  - Toggle actif/inactif
  - Support états de chargement
  - Messages en français

#### Pages
- **/journaux** - Page de création
  - Formulaire vierge
  - Entreprise pré-sélectionnée via EntrepriseContext
  - Validation avant soumission
  - Redirection vers `/journaux-list` après création
  - Gestion des erreurs backend

- **/journaux-list** - Page de liste
  - Table responsive avec Code, Libellé, Statut, Actions
  - Badge vert (actif) / gris (inactif)
  - Bouton "+ Nouveau journal"
  - Bouton "Éditer" par ligne
  - Compteur total de journaux

- **/journaux/edit/[id]** - Page d'édition/suppression
  - Chargement du journal existant
  - Formulaire pré-rempli
  - Bouton suppression avec confirmation
  - Redirection après actions
  - Spinner de chargement
  - Gestion journaux inexistants

#### Documentation
- **README.md** - Guide complet d'utilisation
  - Vue d'ensemble
  - Structure fichiers
  - Modèle de données
  - API backend
  - Composants et pages
  - Workflow utilisateur
  - Design et UX
  - Intégration
  - Tests recommandés

- **CHANGELOG.md** - Ce fichier

### Technique

#### Routes créées
- `GET /journaux` → Page création
- `GET /journaux-list` → Page liste
- `GET /journaux/edit/[id]` → Page édition

#### API utilisée
- `journauxApi.findByEntreprise(entrepriseId)` - Liste
- `journauxApi.create(journal)` - Création
- `journauxApi.update(id, data)` - Mise à jour
- `journauxApi.delete(id)` - Suppression

#### Validation
- Code obligatoire (max 10 caractères)
- Libellé obligatoire
- Conversion majuscules automatique
- Messages d'erreur en français

### Intégration

#### Fichiers copiés dans l'app principale
```
frontend/src/
├── components/journaux/JournalForm.tsx
├── pages/journaux.tsx
├── pages/journaux-list.tsx
└── pages/journaux/edit/[id].tsx
```

#### Dépendances
- EntrepriseContext (entreprise sélectionnée)
- journauxApi (client API existant)
- Journal interface (types existants)
- Next.js router
- Tailwind CSS

### Sécurité
- Validation côté client
- Confirmation avant suppression
- Gestion des erreurs réseau
- Pas de données sensibles exposées

### UX
- Design cohérent avec modules entreprises/comptes
- Sections colorées (bleu, gris)
- Feedback visuel (spinners, badges)
- Messages utilisateur en français
- Navigation fluide entre pages

---

## Notes de version

### v1.0.0 - Release initiale

Premier module complet de gestion des journaux comptables.

**Fonctionnalités** : Création, édition, suppression, liste
**Design** : 2 sections colorées, responsive
**Documentation** : Complète (README, CHANGELOG)

**Tested** : ⏳ En attente de tests utilisateur

---

**Auteur** : Claude Code
**Date** : 2025-11-17
