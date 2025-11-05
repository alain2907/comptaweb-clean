# Comptabilité France

Application de comptabilité française avec saisie rapide au kilomètre.

## Fonctionnalités

- 🚀 **Saisie rapide** : Enregistrement automatique dès que l'écriture est équilibrée
- 💰 **Multi-taux TVA** : Support des taux 20%, 10%, 5.5%, 2.1% avec détection intelligente
- 📊 **Plan comptable français** : Gestion complète des comptes avec auto-complétion
- 🏢 **Multi-entreprise** : Support de plusieurs entreprises et exercices comptables
- ⚡ **Workflow optimisé** : Touche Entrée pour validation depuis n'importe quel champ

## Architecture

### Backend
- NestJS
- TypeORM
- SQLite
- API REST

### Frontend
- React + TypeScript
- Vite
- TailwindCSS

## Installation

### Backend
```bash
cd backend
npm install
npm run start:dev
```

Le backend démarre sur http://localhost:3000

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Le frontend démarre sur http://localhost:5173

## Utilisation

1. Sélectionnez une entreprise
2. Choisissez le journal et le mois de saisie
3. Saisissez vos écritures :
   - Ligne 1 : Compte (401, etc.) - Le libellé se propage automatiquement
   - Ligne 2 : Compte TVA (4456xxx) - Calcul automatique
   - Ligne 3 : Compte d'achat/vente (6xx/7xx) - Calcul automatique HT
4. Dès que l'écriture est équilibrée, appuyez sur Entrée → enregistrement automatique

## Calculs automatiques

### TVA déductible (Achats)
- Détection du taux dans le libellé (5.5, 20, etc.)
- TVA = HT × taux
- HT = TTC - TVA

### Exemple
```
401 Fournisseur           200.00 (crédit)
4456 TVA 5.5%               9.52 (débit)
607 Achats marchandises   190.48 (débit)
```

## Licence

Propriétaire
