# Module Dashboard Entreprise

## 📊 Description

Dashboard principal d'une entreprise après sélection de l'entreprise et de l'exercice comptable.

## 🎯 Fonctionnalités

### Affichage
- **Informations entreprise** (raison sociale, SIRET, forme juridique, adresse, etc.)
- **Exercice comptable actif** (année, dates début/fin, statut clôture)
- **Notes d'entreprise** (zone de texte libre)
- **Statistiques financières** :
  - Produits d'exploitation (comptes 70-74)
  - Charges d'exploitation (comptes 60-64)
  - Résultat d'exploitation (Produits - Charges)
- **Soldes Intermédiaires de Gestion (SIG)** :
  - Ventes de marchandises
  - Coût d'achat des marchandises vendues
  - Marge commerciale
  - Production vendue
  - Valeur ajoutée
  - Excédent brut d'exploitation (EBE)
  - Résultat d'exploitation
  - Résultat net

### Actions
- **Modifier les informations de l'entreprise** (édition en ligne)
- **Créer un nouvel exercice comptable**
- **Accès rapide aux modules** :
  - ✏️ Nouvelle saisie (`/saisie`)
  - 📋 Liste écritures (`/ecritures`)
  - ⚖️ Balance (`/balance`)
  - 📖 Grand livre (`/grand-livre`)

## 🔗 Navigation

### Accès
- **URL** : `/dashboard/[entrepriseId]?exercice=[exerciceId]`
- **Depuis** : `/selection-entreprise` (après sélection entreprise + exercice)

### Paramètres
- `[entrepriseId]` : ID de l'entreprise (obligatoire)
- `?exercice=[exerciceId]` : ID de l'exercice (optionnel, sinon prend le plus récent)

### Exemples
```
/dashboard/3?exercice=2
→ Entreprise ID=3, Exercice ID=2

/dashboard/3
→ Entreprise ID=3, Exercice le plus récent
```

## 📦 Architecture

### Backend
Utilise les routes existantes via Railway WebSocket :
- `GET /api/proxy/entreprises/[id]` - Récupère l'entreprise avec ses exercices
- `PUT /api/proxy/entreprises/[id]` - Met à jour l'entreprise
- `GET /api/proxy/ecritures?entrepriseId=X&exerciceId=Y` - Récupère les écritures
- `POST /api/proxy/exercices` - Crée un nouvel exercice

### Frontend
- **Page** : `comptabilite-france/frontend/src/pages/dashboard/[id].tsx`
- **Contexte** : Utilise `EntrepriseContext` pour partager l'entreprise/exercice
- **Composant** : `TopMenu` pour la navigation globale

## 🔄 Flux de Données

```
1. Utilisateur arrive sur /dashboard/3?exercice=2

2. useEffect() détecte l'ID
   ↓
3. loadEntreprise()
   ↓ GET /api/proxy/entreprises/3?userId=xxx
4. Railway → WebSocket → Backend local → SQLite
   ↓
5. Réponse avec entreprise + exercices[]
   ↓
6. setState({entreprise})

7. useEffect() détecte entreprise chargée
   ↓
8. loadEcritures()
   ↓ GET /api/proxy/ecritures?entrepriseId=3&exerciceId=2
9. Railway → WebSocket → Backend local → SQLite
   ↓
10. Réponse avec écritures[]
    ↓
11. calculerSoldes(écritures)
    ↓
12. setState({soldes})
    ↓
13. React render → Affichage du dashboard
```

## 💾 Calcul des Soldes

### Logique
Pour chaque écriture, pour chaque ligne :

```typescript
const compte = ligne.numero_compte;
const montant = Number(ligne.credit) - Number(ligne.debit);

// Produits (classe 7)
if (compte.startsWith('7')) {
  produits += montant;
}

// Charges (classe 6)
if (compte.startsWith('6')) {
  charges += Math.abs(montant);
}
```

### Formules SIG
```typescript
margeCommerciale = ventesMarchandises - coutAchat
valeurAjoutee = produits - charges + margeCommerciale
ebe = valeurAjoutee
resultatExploitation = produits - charges
resultatNet = resultatExploitation
```

## 🎨 Interface

### Zone 1 : En-tête Entreprise
- Raison sociale (éditable)
- SIRET, forme juridique, adresse (éditable)
- Email, téléphone (éditable)
- Exercice actuel (année, dates)
- Bouton "✏️ Modifier" / "Enregistrer" / "Annuler"

### Zone 2 : Notes
- Zone de texte libre pour notes sur l'entreprise
- Éditable en mode modification

### Zone 3 : Cartes Statistiques (3 colonnes)
- **Produits d'exploitation** (vert) : Total comptes 70-74
- **Charges d'exploitation** (rouge) : Total comptes 60-64
- **Résultat d'exploitation** (bleu/rouge) : Produits - Charges

### Zone 4 : Tableau SIG
Table complète avec tous les soldes intermédiaires :
- Ventes de marchandises
- Coût d'achat
- Marge commerciale
- Production vendue
- Valeur ajoutée
- EBE
- Résultat d'exploitation
- Résultat net

### Zone 5 : Boutons d'Actions (4 boutons)
- ✏️ Nouvelle saisie
- 📋 Liste écritures
- ⚖️ Balance
- 📖 Grand livre

## ⚠️ Important

### Données 100% Locales
- Toutes les données proviennent de la SQLite locale via WebSocket
- Railway ne stocke AUCUNE donnée comptable
- Calculs des SIG effectués côté frontend

### Contexte Partagé
- L'entreprise et l'exercice sélectionnés sont stockés dans `EntrepriseContext`
- Permet aux autres modules (saisie, balance, etc.) d'accéder aux infos

### Exercice par Défaut
- Si aucun exercice spécifié dans l'URL → prend le plus récent (tri par année DESC)
- Si aucun exercice n'existe → affiche message + bouton "Créer un exercice"

## 🔧 Configuration

### Emplacement Frontend
```
comptabilite-france/frontend/src/pages/dashboard/[id].tsx
```

### API Routes Utilisées
```
GET  /api/proxy/entreprises/[id]?userId=xxx
PUT  /api/proxy/entreprises/[id]?userId=xxx
GET  /api/proxy/ecritures?entrepriseId=X&exerciceId=Y&userId=xxx
POST /api/proxy/exercices?userId=xxx
```

## 📝 TODO

- [ ] Ajouter graphiques d'évolution (mois par mois)
- [ ] Export PDF du dashboard
- [ ] Comparaison avec exercice précédent
- [ ] Alertes sur dépassements budgétaires
- [ ] Raccourcis clavier pour navigation rapide
