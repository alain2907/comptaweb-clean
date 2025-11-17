# Changelog - Module Journaux Édition

## [1.0.0] - 2025-11-17

### Ajouté
- Page édition journal `/journaux-edition/[id]`
- Formulaire pré-rempli avec données du journal existant
- Édition code, libellé, statut actif/inactif
- Validation formulaire (code 2-10 caractères, libellé requis)
- Conversion automatique du code en MAJUSCULES
- Message de succès après sauvegarde
- Redirection automatique vers `/journaux` après 1.5s
- Bouton "Retour à la liste"
- Gestion d'erreurs avec affichage

### Notes
- Module séparé pour édition uniquement (pas de création)
- Utilise `journauxApi.getById(id)` et `journauxApi.update(id, data)`
- Nécessite entreprise sélectionnée (context `useEntreprise`)

## Format

Le format est basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/),
et ce projet adhère à [Semantic Versioning](https://semver.org/lang/fr/).
