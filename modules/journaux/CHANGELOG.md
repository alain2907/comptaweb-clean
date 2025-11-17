# Changelog - Module Journaux

## [1.0.0] - 2025-11-17

### Ajouté
- Page liste journaux `/journaux`
- Tableau des journaux (code, libellé, statut, date création)
- Affichage badge Actif/Inactif
- Bouton "Nouveau journal" vers `/journaux/nouveau`
- Page création journal `/journaux/nouveau`
- Formulaire création avec code, libellé, statut actif
- Validation code (2-10 caractères) et libellé requis
- Conversion automatique code en MAJUSCULES
- Suppression journal avec confirmation
- Gestion d'erreurs et messages de succès
- Navigation menu Paramètres → Journaux

### Notes
- Module pour liste et création uniquement
- Édition disponible via module séparé journaux-edition
- Nécessite entreprise sélectionnée (context useEntreprise)
- Données 100% locales via WebSocket

## Format

Le format est basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/),
et ce projet adhère à [Semantic Versioning](https://semver.org/lang/fr/).
