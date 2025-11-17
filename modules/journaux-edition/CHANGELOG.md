# Changelog - Module Journaux Édition

## [3.0.0] - 2025-11-17

### Édition inline des écritures
- **Nouvelle fonctionnalité** : Modification inline de toutes les cellules
- Double-clic sur n'importe quelle cellule pour éditer
- Composant `EditableCell` avec validation Entrée/Échap/blur
- Sauvegarde automatique via API backend
- Champs éditables : Date, Pièce, Compte, Libellé écriture, Débit, Crédit

### Filtrage par URL
- **Fix critique** : Lecture des paramètres `?dateDebut=X&dateFin=Y` depuis l'URL
- Correction du bug affichant le mauvais mois (avril au lieu de janvier)
- Filtrage SQL côté backend basé sur les dates URL

### Ajusté
- Colonnes réorganisées : N° | Date | Pièce | Compte | Libellé écriture | Débit | Crédit
- Suppression de la colonne "Libellé compte"
- Suppression du `rowSpan` : toutes les données affichées sur chaque ligne
- Chaque ligne d'écriture affiche son N°, Date, Pièce, Compte et Libellé

## [2.0.0] - 2025-11-17

### Changement majeur
- **Nouveau concept** : Module devient un état comptable au lieu d'un module d'édition de paramètres
- Page `/journaux-edition` : Sélection journal + période
- Affichage écritures via `/journaux/[code]/ecritures`

### Ajouté
- Page de sélection `/journaux-edition` avec :
  - Liste déroulante des journaux actifs
  - Sélection période (date début / date fin)
  - Raccourcis période (Mois en cours, Mois dernier, Exercice complet)
  - Validation des champs
  - Redirection vers page d'affichage
- Menu **États → Édition des journaux** pointe vers `/journaux-edition`
- Documentation complète du flow de sélection

### Déprécié
- Page `/journaux-edition/[id]` (ancien module d'édition de paramètres - non utilisée)

## [1.0.0] - 2025-11-17 (obsolète)

### Ajouté
- Page édition journal `/journaux-edition/[id]` (déprécié en v2.0.0)
- Formulaire pré-rempli avec données du journal existant
- Édition code, libellé, statut actif/inactif

### Notes
- Version initiale basée sur édition de paramètres (concept abandonné)

## Format

Le format est basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/),
et ce projet adhère à [Semantic Versioning](https://semver.org/lang/fr/).
