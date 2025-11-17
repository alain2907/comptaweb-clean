# Changelog - Module Première Écriture

## [1.1.0] - 2025-11-17

### Ajouté
- Support backend complet pour récupération écriture par ID
- Handler WebSocket `ecritures:get` dans `websocket-client.service.ts`
- Route Koyeb `GET /ecritures/:id` dans `proxy.controller.ts`
- Architecture complète : Vercel → Koyeb (WebSocket) → Backend local (NestJS)

### Amélioré
- Chargement automatique des relations TypeORM (journal, lignes, comptes)
- Affichage du code journal dans l'en-tête
- Affichage des numéros de compte pour chaque ligne

## [1.0.0] - 2025-11-17

### Ajouté
- Page affichage écriture ID = 1 (`/premiere-ecriture`)
- Affichage en-tête : date, pièce, libellé
- Tableau des lignes : compte, libellé, débit, crédit
- Calcul automatique des totaux débit/crédit
- Vérification équilibre avec alerte si déséquilibré
- Statistiques : nombre de lignes, état
- Navigation dans menu États → Première écriture
- Module en **lecture seule** (pas d'édition)

### Notes
- Affiche uniquement l'écriture ID = 1 (report d'exercice précédent)
- Pas de navigation vers d'autres écritures
- 34 lignes affichées pour cette écriture

## Format

Le format est basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/),
et ce projet adhère à [Semantic Versioning](https://semver.org/lang/fr/).
