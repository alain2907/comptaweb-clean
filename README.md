# Comptabilité France

Application de comptabilité française moderne avec saisie rapide au kilomètre.

## Fonctionnalités principales

- ⚡ **Saisie rapide au kilomètre** avec auto-save
- 💰 **Support multi-taux TVA** (20%, 10%, 5.5%, 2.1%)
- 🧠 **Détection intelligente du taux de TVA** dans les libellés
- ➗ **Calcul automatique HT/TVA/TTC** avec formule comptable
- 📊 **Plan comptable français** intégré
- 🏢 **Multi-entreprise** et **multi-exercice**
- ⌨️ **Workflow optimisé** : Enter depuis n'importe quel champ
- 📖 **Journaux comptables** : AC, VE, BQ, CA, OD
- ⚖️ **Balance comptable** avec totaux débit/crédit/solde
- 📚 **Grand livre** avec solde progressif par compte
- 📥 **Import FEC** (Fichier des Écritures Comptables)

## Architecture technique

### Backend
- **NestJS** - Framework Node.js progressif
- **TypeORM** - ORM pour gestion base de données
- **SQLite** - Base de données légère et performante
- **Express** - Serveur HTTP

### Frontend
- **React 18** - Bibliothèque UI moderne
- **TypeScript** - Typage statique
- **Vite** - Build tool ultra-rapide
- **TailwindCSS** - Framework CSS utility-first
- **Axios** - Client HTTP

## Installation

### Prérequis
- Node.js >= 18
- npm ou yarn

### Backend
```bash
cd comptabilite-france/backend
npm install
npm run start:dev
```

Le backend sera disponible sur `http://localhost:3001`

### Frontend
```bash
cd comptabilite-france/frontend
npm install
npm run dev
```

Le frontend sera disponible sur `http://localhost:5173`

## Utilisation

### Saisie d'écritures
1. Sélectionnez une entreprise
2. Remplissez les champs : Date, Compte, N° Pièce, Libellé
3. Saisissez les montants (Débit ou Crédit)
4. La TVA est détectée automatiquement depuis les libellés
5. Appuyez sur Enter ou Tab pour ajouter une ligne
6. L'écriture est sauvegardée automatiquement quand elle est équilibrée

### Import FEC
1. Allez dans le menu "Import FEC"
2. Sélectionnez votre fichier FEC (format texte tabulé)
3. Cliquez sur "Importer le fichier FEC"
4. Les écritures seront importées avec création automatique des journaux et comptes

### Consultation
- **Liste écritures** : Toutes les écritures avec recherche et filtres
- **Journaux** : Consultation des mouvements par journal
- **Balance** : Vue agrégée par compte avec soldes
- **Grand Livre** : Détail des mouvements avec solde progressif

## Structure du projet

```
.
├── comptabilite-france/
│   ├── backend/
│   │   ├── src/
│   │   │   ├── app.module.ts
│   │   │   ├── main.ts
│   │   │   ├── entreprises/
│   │   │   ├── ecritures/
│   │   │   ├── comptes/
│   │   │   ├── journaux/
│   │   │   ├── exercices/
│   │   │   └── fec/
│   │   └── package.json
│   └── frontend/
│       ├── src/
│       │   ├── App.tsx
│       │   ├── api/
│       │   └── data/
│       └── package.json
└── README.md
```

## Licence

MIT

---

🤖 Développé avec [Claude Code](https://claude.com/claude-code)
