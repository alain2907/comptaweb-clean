# Changelog - Module Premier Mois

## [1.0.0] - 2025-11-17

### Ajouté
- Page liste des écritures du premier mois (`/premier-mois`)
- Calcul automatique du premier mois à partir de la date de début d'exercice
- Filtrage des écritures sur la période calculée
- Affichage tableau avec colonnes : Date, Journal, Pièce, Libellé, Débit, Crédit, Actions
- Vérification équilibre débit/crédit avec highlight rouge
- Action édition (redirection vers saisie rapide)
- Action suppression avec confirmation
- Navigation dans menu États → Premier mois
- Page redirection pour édition (`/premier-mois/edit/[id]`)

### Notes
- Module en lecture/édition/suppression uniquement (pas de création)
- Limité au premier mois de l'exercice
- Conçu pour ~58 écritures (pas de pagination)

## Format

Le format est basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/),
et ce projet adhère à [Semantic Versioning](https://semver.org/lang/fr/).
