# Module Balance

Module d'affichage de la balance comptable avec filtres avancés.

## Description

Ce module permet de **consulter** la balance comptable avec totaux débit/crédit et soldes débiteur/créditeur par compte.

**État comptable en lecture seule** : Consultation uniquement, aucune modification.

## Fonctionnalités

### Page Balance (`/balance`)
- Affichage de tous les comptes ayant des mouvements
- Colonnes : Compte | Libellé | Débit | Crédit | Solde Débiteur | Solde Créditeur
- **Filtres** :
  - Période (date début / date fin)
  - Classe de comptes (1-7)
  - Plage de comptes (du compte X au compte Y)
- **Totaux** :
  - Total général débit/crédit
  - Total soldes débiteur/créditeur
  - Vérification équilibre
- **Actions** :
  - Export CSV avec totaux
  - Clic sur un compte → Grand livre du compte (`/comptes/[numero]`)
- **Interface** :
  - Page pleine avec TopMenu
  - Design cohérent avec l'application
  - Responsive

## Structure

```
modules/balance/
├── .module-balance.lock
├── README.md
├── CHANGELOG.md
└── pages/
    └── balance.tsx
```

## Accès

**Menu** :
- Comptes → Balance…
- États → Balance

**URL** : `/balance`

## Fonctionnement

### Chargement des données

1. Vérification de l'entreprise active (redirection si absente)
2. Chargement du plan comptable via `comptesApi.getAll(entrepriseId)`
3. Initialisation des dates avec l'exercice en cours
4. Chargement des écritures via `ecrituresApi.getAll(entrepriseId, exerciceId)`
5. Calcul des totaux par compte (filtrage par période)

### Calcul de la balance

```typescript
// Pour chaque écriture dans la période
ecritures.filter(e => dateDebut <= e.date <= dateFin)
  .forEach(ecriture => {
    ecriture.lignes.forEach(ligne => {
      totauxParCompte[ligne.numero_compte].debit += ligne.debit
      totauxParCompte[ligne.numero_compte].credit += ligne.credit
    })
  })

// Calcul du solde
solde = debit - credit
soldeDebiteur = solde > 0 ? solde : 0
soldeCrediteur = solde < 0 ? abs(solde) : 0
```

### Filtres

**Période** : Filtre côté frontend sur `ecriture.date_ecriture`

**Classe de comptes** :
- Filtre sur le premier chiffre du numéro de compte
- Auto-remplissage de la plage (ex: classe 4 → 4 à 49999999)

**Plage de comptes** : Filtre sur `numero_compte >= debut && numero_compte <= fin`

### Export CSV

Format :
```csv
Compte,Libellé,Débit,Crédit,Solde Débiteur,Solde Créditeur
401000,Fournisseurs,1500.00,2000.00,0.00,500.00
...
TOTAUX,,15000.00,15000.00,5000.00,5000.00
```

Nom du fichier : `balance_[Raison_Sociale]_AAAAMMJJ_HHMMSS.csv`

## API utilisée

- `comptesApi.getAll(entrepriseId)` : Liste complète du plan comptable
- `ecrituresApi.getAll(entrepriseId, exerciceId)` : Toutes les écritures de l'exercice

## Dépendances Backend

Ce module nécessite :

1. **ComptesService** (NestJS)
   - Méthode `findAll(entrepriseId)` pour récupérer le plan comptable

2. **EcrituresService** (NestJS)
   - Méthode `findAll(entrepriseId, exerciceId)` pour récupérer les écritures avec leurs lignes

3. **Koyeb Proxy Backend**
   - Route `GET /comptes?entrepriseId=X`
   - Route `GET /ecritures?entrepriseId=X&exerciceId=Y`

4. **Vercel Frontend**
   - API client `comptesApi.getAll(id)`
   - API client `ecrituresApi.getAll(entrepriseId, exerciceId)`
   - Utilitaire `exportToCsv()` pour export CSV

## Différences avec BalanceWindow

| Critère | BalanceWindow (fenêtre) | Balance (module) |
|---------|-------------------------|------------------|
| Affichage | Fenêtre popup | Page pleine |
| Navigation | WindowContext | Router Next.js |
| TopMenu | ❌ Non | ✅ Oui |
| Grand livre | Fenêtre popup | Navigation `/comptes/[numero]` |
| Responsive | Limité | Complet |
| URL directe | ❌ Non | ✅ Oui (`/balance`) |

## Fonctionnalités

- ✅ Consultation de la balance par période
- ✅ Filtrage par classe de comptes (1-7)
- ✅ Filtrage par plage de comptes
- ✅ Export CSV avec totaux
- ✅ Totaux généraux débit/crédit
- ✅ Vérification équilibre
- ✅ Navigation vers grand livre (clic sur compte)
- ✅ Interface responsive
- ❌ Pas de modification (lecture seule)
- ❌ Pas de graphiques

## Version

Voir [CHANGELOG.md](./CHANGELOG.md)
