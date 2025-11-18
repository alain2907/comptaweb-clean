# Module Balance Comptable

## 📚 Description

Module de calcul et affichage de la balance comptable avec filtres avancés par période, exercice, classes et plages de comptes.

## 🎯 Fonctionnalités

### Page Balance Comptable (`/balance-comptable`)

#### En-tête
- **Titre** : "Balance Comptable"
- **Entreprise** : Affichage de la raison sociale de l'entreprise active
- **Bouton retour** : Retour au dashboard

#### Filtres de Recherche

**Filtres de période** :
- Date de début (input date)
- Date de fin (input date)
- Exercice (dropdown avec liste des exercices de l'entreprise)

**Filtres de comptes** :
- Compte de début (input texte, ex: 401000)
- Compte de fin (input texte, ex: 409999)
- Classes de comptes (boutons toggle 1-7, multi-sélection)

**Options d'affichage** :
- Checkbox "Afficher comptes sans mouvement"
  - Si cochée : affiche tous les comptes du plan comptable (même solde 0)
  - Si non cochée : affiche uniquement les comptes avec mouvements

#### Statistiques

Affichage de 4 badges avec totaux :
- **Comptes** : Nombre de comptes affichés
- **Total Débit** : Somme de tous les débits
- **Total Crédit** : Somme de tous les crédits
- **Équilibre** : Différence absolue entre débit et crédit

#### Tableau de la Balance

| Numéro | Libellé | Total Débit | Total Crédit | Solde Débiteur | Solde Créditeur |
|--------|---------|-------------|--------------|----------------|-----------------|
| 401000 | Fournisseurs | 12 500,00 | 15 000,00 | - | 2 500,00 |
| 411000 | Clients | 25 000,00 | 20 000,00 | 5 000,00 | - |
| 512000 | Banque | 50 000,00 | 45 000,00 | 5 000,00 | - |
| 606000 | Achats non stockés | 8 000,00 | - | 8 000,00 | - |
| **TOTAUX** | | **95 500,00** | **80 000,00** | **18 000,00** | **2 500,00** |

**Colonnes** :
- **Numéro** : Numéro de compte (police monospace, bleu)
- **Libellé** : Description du compte
- **Total Débit** : Somme des débits du compte (aligné droite, police mono)
- **Total Crédit** : Somme des crédits du compte (aligné droite, police mono)
- **Solde Débiteur** : Solde si débit > crédit (vert, aligné droite)
- **Solde Créditeur** : Solde si crédit > débit (orange, aligné droite)
- **Ligne TOTAUX** : Ligne de synthèse en gras avec fond gris

#### Navigation vers Détail Compte

**Clic sur une ligne** :
- Redirection vers `/comptes/[numero_compte]`
- Affiche le grand-livre du compte

#### États Spéciaux

**Aucune entreprise sélectionnée** :
- Message : "⚠️ Veuillez d'abord sélectionner une entreprise"
- Bouton : "Choisir une entreprise" → Redirection vers `/selection-entreprise`

**Chargement** :
- Bouton "Calcul en cours..." désactivé pendant le calcul

**Aucun résultat** :
- Message : "Cliquez sur 'Calculer la balance' pour afficher les résultats"

## 📊 Flux de Données

### Initialisation
```
1. Récupération entreprise depuis context EntrepriseContext
2. Chargement exercices via exercicesApi.getByEntreprise(id)
3. Attente de l'utilisateur pour définir les filtres
4. Click sur "Calculer la balance"
```

### Calcul de la Balance
```
Utilisateur définit les filtres
    ↓
Click "Calculer la balance"
    ↓
balanceApi.getBalance(params)
    ↓ API GET /balance?entreprise_id=X&...
    ↓
Backend: BalanceService.calculerBalance()
    ↓ Requête SQL sur lignes_ecriture avec JOIN ecriture
    ↓ Filtrage par date/exercice/classes/plage
    ↓ Agrégation par numero_compte (SUM debit, SUM credit)
    ↓ Calcul soldes (debit - credit)
    ↓
Retour LigneBalance[]
    ↓
Affichage tableau + stats
```

### Navigation vers Détail
```
Utilisateur clique sur ligne
    ↓
router.push(/comptes/${ligne.numero_compte})
    ↓
Affichage page grand-livre du compte
```

## 🔌 API Backend Utilisée

### Balance
- **GET** `/balance?entreprise_id=:id&...` - Calculer la balance
  - Paramètres query :
    - `entreprise_id` (required, int) : ID entreprise
    - `date_debut` (optional, string) : Date ISO (YYYY-MM-DD)
    - `date_fin` (optional, string) : Date ISO (YYYY-MM-DD)
    - `exercice_id` (optional, int) : ID exercice
    - `classes` (optional, string) : Classes séparées par virgule (ex: "1,2,3")
    - `compte_debut` (optional, string) : Numéro compte début (ex: "401000")
    - `compte_fin` (optional, string) : Numéro compte fin (ex: "409999")
    - `inclure_comptes_vides` (optional, bool) : Afficher comptes sans mouvement
  - Retour : `LigneBalance[]`
  - Structure :
    ```typescript
    {
      numero_compte: string;
      libelle: string;
      total_debit: number;
      total_credit: number;
      solde_debiteur: number;
      solde_crediteur: number;
    }
    ```

### Exercices
- **GET** `/exercices/entreprise/:id` - Liste des exercices de l'entreprise
  - Retour : `Exercice[]`
  - Structure : `{ id, entreprise_id, annee, date_debut, date_fin, cloture }`

## 🎨 Composants & Styles

### Structure
```tsx
<div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
  <TopMenu />
  <div className="max-w-7xl mx-auto p-8">
    <button>← Retour au dashboard</button>
    <div className="bg-white rounded-lg shadow-lg p-8">
      <h2>Balance Comptable</h2>
      <p>Entreprise : {raison_sociale}</p>

      <!-- Filtres dates/exercice -->
      <div className="grid grid-cols-3 gap-4">
        <input type="date" />
        <input type="date" />
        <select>Exercice</select>
      </div>

      <!-- Filtres comptes -->
      <div className="grid grid-cols-3 gap-4">
        <input placeholder="Compte début" />
        <input placeholder="Compte fin" />
        <label><input type="checkbox" /> Afficher comptes sans mouvement</label>
      </div>

      <!-- Classes -->
      <div className="flex gap-2">
        {[1-7].map(classe => (
          <button className={selected ? 'bg-blue-600' : 'bg-gray-100'}>
            Classe {classe}
          </button>
        ))}
      </div>

      <!-- Bouton calcul -->
      <button>Calculer la balance</button>

      <!-- Stats -->
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-blue-50">{nb_comptes} comptes</div>
        <div className="bg-green-50">{total_debit} €</div>
        <div className="bg-orange-50">{total_credit} €</div>
        <div className="bg-purple-50">{equilibre} €</div>
      </div>

      <!-- Tableau -->
      <table>
        <thead className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
          <th>Numéro</th>
          <th>Libellé</th>
          <th>Total Débit</th>
          <th>Total Crédit</th>
          <th>Solde Débiteur</th>
          <th>Solde Créditeur</th>
        </thead>
        <tbody>
          {lignesBalance.map(ligne => (
            <tr onClick={() => router.push(`/comptes/${ligne.numero_compte}`)}>
              <td className="font-mono text-blue-600">{ligne.numero_compte}</td>
              <td>{ligne.libelle}</td>
              <td className="text-right font-mono">{ligne.total_debit}</td>
              <td className="text-right font-mono">{ligne.total_credit}</td>
              <td className="text-right font-mono text-green-700">{ligne.solde_debiteur}</td>
              <td className="text-right font-mono text-orange-700">{ligne.solde_crediteur}</td>
            </tr>
          ))}
          <!-- Ligne totaux -->
          <tr className="bg-gray-100 font-bold">
            <td colSpan="2">TOTAUX</td>
            <td>{sum_debit}</td>
            <td>{sum_credit}</td>
            <td>{sum_solde_debiteur}</td>
            <td>{sum_solde_crediteur}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</div>
```

### Classes CSS Principales
- `min-h-screen` - Hauteur minimum écran complet
- `bg-gradient-to-br from-blue-50 via-white to-blue-50` - Dégradé bleu clair
- `bg-white rounded-lg shadow-lg` - Carte blanche avec ombre
- `font-mono` - Police monospace pour numéros/montants
- `text-blue-600` - Couleur bleue pour numéros de compte
- `text-green-700` - Couleur verte pour soldes débiteurs
- `text-orange-700` - Couleur orange pour soldes créditeurs
- `hover:bg-blue-50` - Surbrillance lignes au survol
- `bg-gradient-to-r from-blue-600 to-blue-700` - Header tableau bleu foncé

## 💡 Fonctionnalités Avancées

### Calcul Dynamique

La balance est **calculée à la volée** à partir de la table `lignes_ecriture`, aucune donnée n'est stockée en base :

**Algorithme** :
1. Filtrage des écritures selon période/exercice/classes/plage
2. Agrégation par `numero_compte` :
   - `SUM(debit)` → total_debit
   - `SUM(credit)` → total_credit
3. Calcul des soldes :
   - Si `debit > credit` → solde_debiteur = debit - credit
   - Si `credit > debit` → solde_crediteur = credit - debit
4. Si `inclure_comptes_vides = true` : ajout des comptes du plan comptable sans mouvement
5. Tri par numéro de compte

### Filtres Combinables

**Exemples de combinaisons** :
```
Cas 1 : Balance complète d'un exercice
  - Exercice : 2025
  - Classes : 1,2,3,4,5,6,7
  - Inclure comptes vides : OUI

Cas 2 : Balance fournisseurs du mois
  - Date début : 2025-01-01
  - Date fin : 2025-01-31
  - Compte début : 401000
  - Compte fin : 409999
  - Inclure comptes vides : NON

Cas 3 : Balance charges Q1
  - Date début : 2025-01-01
  - Date fin : 2025-03-31
  - Classes : 6
  - Inclure comptes vides : NON
```

### Formatage des Montants

Les montants sont formatés avec :
- Séparateur de milliers : espace
- Décimales : toujours 2 chiffres
- Locale : fr-FR
- Exemple : `12500.5` → `12 500,50`

### Navigation Contextuelle

**Clic sur une ligne** → Accès direct au grand-livre du compte avec le contexte de la balance (période, filtres).

## 📁 Fichiers

### Backend
- `backend/src/balance/balance.service.ts` - Service de calcul de la balance
- `backend/src/balance/balance.controller.ts` - Contrôleur API
- `backend/src/balance/balance.module.ts` - Module NestJS

### Frontend
- `frontend/src/api/balance.ts` - Client API pour balance
- `frontend/src/pages/balance-comptable.tsx` - Page principale de la balance

### Backend Services Utilisés
- `backend/src/ecritures/ligne-ecriture.entity.ts` - Entity lignes d'écriture
- `backend/src/ecritures/ecriture.entity.ts` - Entity écritures
- `backend/src/comptes/compte.entity.ts` - Entity comptes
- `backend/src/exercices/exercice.entity.ts` - Entity exercices

## 🚀 Intégration

### Depuis le Dashboard
```tsx
<button onClick={() => router.push('/balance-comptable')}>
  📊 Balance Comptable
</button>
```

### Depuis le Menu
Ajouter dans `TopMenu.tsx` :
```tsx
<Link href="/balance-comptable">Balance</Link>
```

### Depuis la Saisie
Lien contextuel après validation d'une écriture :
```tsx
<button onClick={() => router.push('/balance-comptable')}>
  Voir l'impact sur la balance
</button>
```

## ⚠️ Points d'Attention

1. **Entreprise requise** : Une entreprise doit être sélectionnée (context)
2. **Performance** : Le calcul peut être lent sur de gros volumes (> 100k lignes)
3. **Filtres combinés** : Les filtres classes + plage comptes sont cumulatifs (AND)
4. **Comptes vides** : Si activé, peut afficher beaucoup de lignes à 0
5. **Équilibre comptable** : Total débit = Total crédit si comptabilité équilibrée
6. **Soldes exclusifs** : Une ligne a soit un solde débiteur, soit créditeur, jamais les deux

## 🔗 Pages Liées

- `/dashboard/[id]` - Dashboard entreprise (accès balance)
- `/comptes/[numero_compte]` - Grand-livre du compte (navigation depuis balance)
- `/plan-comptable` - Plan comptable (structure des comptes)
- `/selection-entreprise` - Sélection entreprise

## 📈 Évolutions Futures (TODO)

- Export Excel/CSV de la balance
- Comparaison multi-périodes (N vs N-1)
- Balance âgée (clients/fournisseurs)
- Graphiques de répartition par classe
- Impression PDF formatée
- Filtres sauvegardés (favoris)
