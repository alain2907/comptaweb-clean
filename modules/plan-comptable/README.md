# Module Plan Comptable

## 📚 Description

Module de gestion et consultation du plan comptable de l'entreprise avec édition en ligne des paramètres TVA.

## 🎯 Fonctionnalités

### Page Plan Comptable (`/plan-comptable`)

#### En-tête
- **Titre** : "Plan Comptable"
- **Entreprise** : Affichage de la raison sociale de l'entreprise active
- **Bouton retour** : Retour au dashboard

#### Filtres de Recherche

**Recherche textuelle** :
- Champ de saisie libre
- Recherche dans numéro de compte ET libellé
- Mise à jour en temps réel

**Filtre par classe** :
- Dropdown avec les 8 classes comptables françaises :
  - Classe 1 - Capitaux
  - Classe 2 - Immobilisations
  - Classe 3 - Stocks
  - Classe 4 - Tiers
  - Classe 5 - Financiers
  - Classe 6 - Charges
  - Classe 7 - Produits
  - Classe 8 - Spéciaux

#### Statistiques
- Badge affichant le nombre de comptes filtrés/total

#### Tableau des Comptes

| Numéro | Libellé | Classe | Taux TVA | Compte Charge | Compte TVA | Actions |
|--------|---------|--------|----------|---------------|------------|---------|
| 411000 | Clients | 4 - Tiers | 20% | 6 | 44566 | ✎ Modifier |
| 445660 | TVA déductible | 4 - Tiers | - | - | - | ✎ Modifier |
| 606100 | Achats stockés | 6 - Charges | 20% | 6 | 44566 | ✎ Modifier |
| 707000 | Ventes de marchandises | 7 - Produits | 20% | 7 | 44571 | ✎ Modifier |

**Colonnes** :
- **Numéro** : Numéro de compte (police monospace, bleu)
- **Libellé** : Description du compte (éditable)
- **Classe** : Badge avec numéro et nom de la classe
- **Taux TVA** : Taux de TVA applicable (éditable, dropdown avec taux définis)
- **Compte Charge** : Compte de charge associé pour auto-génération TVA (éditable)
- **Compte TVA** : Compte de TVA associé pour auto-génération (éditable)
- **Actions** : Bouton "Modifier" pour éditer la ligne

#### Édition en Ligne

**Mode édition activé par clic sur "Modifier"** :
- **Libellé** : Input text éditable
- **Taux TVA** : Dropdown avec les taux TVA disponibles (configurés dans taux_tva)
- **Compte Charge** : Input text pour numéro de compte (ex: 6)
- **Compte TVA** : Input text pour compte TVA (ex: 44566, 44571)
- **Actions** :
  - Bouton "✓ Enregistrer" (vert) : Sauvegarder les modifications
  - Bouton "✗ Annuler" (gris) : Annuler les modifications

**Comportement** :
- Un seul compte en édition à la fois
- Click stopPropagation pour empêcher navigation vers détail
- Auto-focus sur le champ libellé lors de l'édition
- Validation et mise à jour via API

#### Navigation vers Détail Compte

**Clic sur une ligne** (hors mode édition) :
- Redirection vers `/comptes/[numero_compte]`
- Affiche le détail du compte et ses mouvements

#### États Spéciaux

**Aucune entreprise sélectionnée** :
- Message : "⚠️ Veuillez d'abord sélectionner une entreprise"
- Bouton : "Choisir une entreprise" → Redirection vers `/liste`

**Chargement** :
- Spinner avec message "Chargement..."

**Aucun résultat** :
- Message : "Aucun compte trouvé"

## 📊 Flux de Données

### Initialisation
```
1. Récupération entreprise_id depuis localStorage
2. Chargement entreprise via entreprisesApi.getOne(id)
3. Chargement comptes via comptesApi.getAll(id)
4. Chargement taux TVA via tauxTvaApi.getAll(id)
5. Affichage des comptes triés par numéro
```

### Recherche et Filtrage
```
Utilisateur saisit recherche/sélectionne classe
    ↓
Fonction applyFilters()
    ↓ Filtre par terme de recherche (numero + libelle)
    ↓ Filtre par classe (premier chiffre du numero)
    ↓ Tri par numéro de compte
    ↓
Mise à jour filteredComptes
    ↓
Re-render tableau
```

### Édition de Compte
```
Utilisateur clique "Modifier"
    ↓
setEditingId(compte.id)
    ↓ Champs deviennent éditables
    ↓
Utilisateur modifie libellé/TVA/comptes
    ↓
Clic "Enregistrer"
    ↓
comptesApi.update(id, updateData)
    ↓ API PATCH /api/comptes/:id
    ↓
Rechargement des comptes
    ↓
Fermeture mode édition
```

### Navigation vers Détail
```
Utilisateur clique sur ligne
    ↓
router.push(/comptes/${compte.numero_compte})
    ↓
Affichage page détail compte (grand-livre)
```

## 🔌 API Backend Utilisée

### Entreprises
- **GET** `/api/entreprises/:id` - Récupérer entreprise
  - Retour : `Entreprise { id, raison_sociale, ... }`

### Comptes
- **GET** `/api/comptes?entreprise_id=:id` - Liste des comptes
  - Retour : `Compte[]`
  - Structure : `{ id, numero_compte, libelle, taux_tva, compte_charge, compte_tva }`

- **PATCH** `/api/comptes/:id` - Mettre à jour un compte
  - Body : `{ libelle?, taux_tva?, compte_charge?, compte_tva? }`
  - Retour : `Compte` mis à jour

### Taux TVA
- **GET** `/api/taux-tva?entreprise_id=:id` - Liste des taux TVA
  - Retour : `TauxTVA[]`
  - Structure : `{ id, libelle, taux }` (ex: { id: 1, libelle: "TVA 20%", taux: 20 })

## 🎨 Composants & Styles

### Structure
```tsx
<div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
  <TopMenu />
  <div className="max-w-7xl mx-auto p-8">
    <button>← Retour au dashboard</button>
    <div className="bg-white rounded-lg shadow-lg p-8">
      <h2>Plan Comptable</h2>
      <p>Entreprise : {raison_sociale}</p>

      <!-- Filtres -->
      <div className="grid grid-cols-2 gap-4">
        <input placeholder="Rechercher..." />
        <select>Classe</select>
      </div>

      <!-- Stats -->
      <div className="bg-blue-50">
        {filteredComptes.length} comptes
      </div>

      <!-- Tableau -->
      <table>
        <thead className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
          <th>Numéro</th>
          <th>Libellé</th>
          <th>Classe</th>
          <th>Taux TVA</th>
          <th>Compte Charge</th>
          <th>Compte TVA</th>
          <th>Actions</th>
        </thead>
        <tbody>
          {filteredComptes.map(compte => (
            <tr onClick={() => router.push(`/comptes/${compte.numero_compte}`)}>
              <td className="font-mono font-semibold text-blue-600">
                {compte.numero_compte}
              </td>
              <td>
                {editingId === compte.id ? <input /> : compte.libelle}
              </td>
              <td>
                <span className="badge">{classe} - {classeName}</span>
              </td>
              <td>
                {editingId === compte.id ? <select /> : `${taux}%`}
              </td>
              <td>
                {editingId === compte.id ? <input /> : compte.compte_charge}
              </td>
              <td>
                {editingId === compte.id ? <input /> : compte.compte_tva}
              </td>
              <td>
                {editingId === compte.id ? (
                  <>
                    <button onClick={handleSave}>✓ Enregistrer</button>
                    <button onClick={handleCancel}>✗ Annuler</button>
                  </>
                ) : (
                  <button onClick={handleEdit}>✎ Modifier</button>
                )}
              </td>
            </tr>
          ))}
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
- `font-mono` - Police monospace pour numéros de compte
- `text-blue-600` - Couleur bleue pour numéros/comptes
- `hover:bg-blue-50` - Surbrillance lignes au survol
- `bg-gradient-to-r from-blue-600 to-blue-700` - Header tableau bleu foncé

## 💡 Fonctionnalités Avancées

### Configuration TVA Automatique

Les champs **Taux TVA**, **Compte Charge** et **Compte TVA** permettent la génération automatique des lignes de TVA lors de la saisie d'écritures.

**Exemple** :
```
Compte 606100 "Achats stockés"
  - Taux TVA : 20%
  - Compte Charge : 6
  - Compte TVA : 44566

Lors de la saisie d'une écriture sur 606100 :
  Ligne 1 : 606100  | Achats      | Débit 100 €
  Ligne 2 : 44566   | TVA déduct. | Débit  20 € (auto-générée)
  Ligne 3 : 401000  | Fournisseur | Crédit 120 €
```

### Plan Comptable Français

Le module supporte le **Plan Comptable Général (PCG) français** avec ses 8 classes :

1. **Classe 1 - Capitaux** : Capitaux propres, emprunts, dettes financières
2. **Classe 2 - Immobilisations** : Immobilisations corporelles, incorporelles, financières
3. **Classe 3 - Stocks** : Stocks de marchandises, matières premières, produits finis
4. **Classe 4 - Tiers** : Clients, fournisseurs, personnel, organismes sociaux, État
5. **Classe 5 - Financiers** : Banques, caisses, valeurs mobilières de placement
6. **Classe 6 - Charges** : Charges d'exploitation, financières, exceptionnelles
7. **Classe 7 - Produits** : Produits d'exploitation, financiers, exceptionnels
8. **Classe 8 - Spéciaux** : Comptes spéciaux, engagements

### Navigation Rapide

**Raccourcis clavier** (TODO) :
- `Ctrl + F` : Focus sur recherche
- `Escape` : Annuler édition en cours
- `Enter` : Sauvegarder édition en cours

## 📁 Fichiers

### Frontend
- `frontend/plan-comptable.tsx` - Page principale du plan comptable

### API Clients
- `frontend/src/api/comptes.ts` - Client API pour comptes
- `frontend/src/api/entreprises.ts` - Client API pour entreprises
- `frontend/src/api/taux-tva.ts` - Client API pour taux TVA

### Backend Services
- `backend/src/comptes/comptes.service.ts` - Service CRUD comptes
- `backend/src/comptes/comptes.controller.ts` - Contrôleur API comptes
- `backend/src/taux-tva/taux-tva.service.ts` - Service taux TVA

## 🚀 Intégration

### Depuis le Dashboard
```tsx
<button onClick={() => router.push('/plan-comptable')}>
  📋 Plan Comptable
</button>
```

### Depuis la Saisie
Le plan comptable est utilisé en **auto-completion** lors de la saisie :
- Recherche dans numéros et libellés
- Affichage des suggestions
- Récupération automatique du taux TVA configuré

## ⚠️ Points d'Attention

1. **Entreprise requise** : Une entreprise doit être sélectionnée (localStorage)
2. **Édition exclusive** : Un seul compte éditable à la fois
3. **Taux TVA** : Nécessite configuration préalable dans `taux_tva` table
4. **Comptes TVA** : Les numéros de comptes charge/TVA doivent exister dans le plan
5. **Navigation bloquée** : Click sur champs éditables ne déclenche pas la navigation

## 🔗 Pages Liées

- `/dashboard/[id]` - Dashboard entreprise (accès plan comptable)
- `/saisie` - Saisie écritures (utilise plan comptable en auto-completion)
- `/comptes/[numero_compte]` - Détail compte / Grand-livre (TODO)
- `/liste` - Sélection entreprise
