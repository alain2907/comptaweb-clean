# Module Saisie d'Écritures Comptables

## 📝 Description

Module de saisie rapide d'écritures comptables au kilomètre avec auto-complétion, détection automatique de TVA et workflow optimisé.

## 🎯 Fonctionnalités

### Interface de Saisie

#### 1. En-tête
- **Titre** : "Saisie d'écritures comptables"
- **Exercice actif** : Affichage de l'année en cours
- **Messages** : Zone d'erreurs/succès avec auto-dismiss

#### 2. Formulaire Principal (3 champs)
- **Journal** : Sélecteur de journal comptable
  - AC (Achats)
  - VE (Ventes)
  - BQ (Banque)
  - CA (Caisse)
  - OD (Opérations Diverses)
- **Mois de saisie** : Sélecteur de mois (YYYY-MM)
  - La date de l'écriture est automatiquement fixée au 1er du mois
- **Exercice** : Calculé automatiquement depuis le mois (readonly)

#### 3. Tableau de Saisie (7 colonnes)

| N° Pièce | Libellé | Compte | Libellé compte | Débit | Crédit | Actions |
|----------|---------|--------|----------------|-------|--------|---------|
| 0001 | Achat marchandises | 607000 | Achats marchandises | 1000.00 | | 🗑️ |
| 0001 | Achat marchandises | 4456620 | TVA déductible 20% | 200.00 | | 🗑️ |
| 0001 | Achat marchandises | 401000 | Fournisseurs | | 1200.00 | 🗑️ |

**Colonnes :**
- **N° Pièce** : Numéro auto-incrémenté (0001, 0002, 0003...)
- **Libellé** : Description de l'écriture (libre)
- **Compte** : Numéro de compte avec auto-complétion (3 caractères min)
- **Libellé compte** : Auto-rempli depuis le plan comptable
- **Débit** : Montant débit (format 1234.56)
- **Crédit** : Montant crédit (format 1234.56)
- **Actions** : Bouton supprimer ligne (❌)

### Fonctionnalités Avancées

#### ✨ Auto-complétion Intelligente
- **Recherche plan comptable** : Suggestions dès 3 caractères saisis
- **Création automatique** : Si compte inexistant → modal de confirmation
- **Recherche fuzzy** : Cherche dans code ET libellé
- **Comptes récents** : Priorité aux comptes déjà utilisés dans l'entreprise

#### 🧮 Détection Automatique de TVA
- **Parsing intelligent** : Détecte "20%", "5,5%", "10 %", etc. dans les libellés
- **Génération de lignes TVA** :
  - Compte HT (60x, 70x) → génère ligne TVA déductible (4456xx) ou collectée (4457xx)
  - Calcul automatique du montant TVA = HT × taux
  - Ligne TTC (401, 411) générée automatiquement
- **Taux supportés** :
  - 20% (normal)
  - 10% (réduit)
  - 5.5% (super réduit)
  - 2.1% (ultra réduit)
- **Mémorisation** : Garde en mémoire le dernier taux utilisé

#### ⌨️ Navigation Clavier Optimisée
- **Enter** : Passe au champ suivant (compte → libellé → débit/crédit → ligne suivante)
- **Ctrl+S** : Sauvegarde rapide
- **Tab** : Navigation standard entre champs
- **Échap** : Ferme les suggestions

#### 💾 Auto-save & Brouillons
- **Sauvegarde automatique** : Toutes les 5 secondes en local (draftPieces)
- **Récupération** : Liste des pièces non enregistrées
- **Persistance** : Survit à la fermeture du navigateur (localStorage)

#### ✅ Validation en Temps Réel
- **Équilibre Débit/Crédit** :
  - ✅ Vert si équilibré
  - ❌ Rouge si déséquilibré
  - Différence affichée
- **Minimum 2 lignes** : Au moins 1 débit + 1 crédit
- **Blocage enregistrement** : Si formulaire invalide

### Workflow de Saisie Rapide

```
1. Sélectionner le journal (AC, VE, BQ, CA, OD)
   ↓
2. Sélectionner le mois de saisie (ex: 2024-11)
   ↓
3. Saisir la 1ère ligne :
   - Compte (ex: 607000) → Auto-complétion
   - Libellé (ex: "Achat marchandises TVA 20%")
   - Débit (ex: 1000)
   ↓
4. Appuyer sur Enter
   ↓
5. Détection automatique TVA :
   - Ligne TVA déductible 4456620 générée (200.00)
   - Ligne TTC 401000 générée (1200.00 crédit)
   ↓
6. Vérifier équilibre (Total Débit = Total Crédit)
   ↓
7. Cliquer "Enregistrer" (ou Ctrl+S)
   ↓
8. Pièce enregistrée → Formulaire se réinitialise avec N° pièce suivant
   ↓
9. Répéter pour la pièce suivante
```

### Zone de Totaux

```
┌─────────────────────────────────┐
│ Total Débit    : 1200.00 €      │
│ Total Crédit   : 1200.00 €      │
│ Différence     : 0.00 € ✅      │
└─────────────────────────────────┘
```

### Boutons d'Actions

- **💾 Enregistrer** : Sauvegarde l'écriture (désactivé si déséquilibré)
- **➕ Nouvelle pièce** : Réinitialise le formulaire
- **🐛 Debug** : Active le mode debug (localStorage.debug = '1')

## 🔄 Flux de Données

```
1. Utilisateur arrive sur /saisie

2. useEffect() charge les données initiales :
   ↓ loadJournaux()
   ↓ GET /api/proxy/journaux?entrepriseId=X&userId=xxx
   ↓ Railway → WebSocket → Backend local → SQLite
   ↓ Réponse : [{id: 1, code: "AC", libelle: "Achats"}, ...]

3. loadComptes()
   ↓ GET /api/proxy/comptes?entrepriseId=X&userId=xxx
   ↓ Récupère tous les comptes de l'entreprise

4. loadNextNumPiece()
   ↓ GET /api/proxy/ecritures?entrepriseId=X&exerciceId=Y&userId=xxx
   ↓ Récupère la dernière pièce → Calcule N° suivant

5. Utilisateur saisit un compte (ex: "607")
   ↓ handleCompteSearch()
   ↓ Recherche dans planComptable.ts (local)
   ↓ Affiche suggestions

6. Utilisateur sélectionne un compte
   ↓ Détection automatique TVA dans le libellé
   ↓ Génération des lignes TVA (si applicable)

7. Utilisateur clique "Enregistrer"
   ↓ handleSubmit()
   ↓ Validation (débit = crédit)
   ↓ POST /api/proxy/ecritures?userId=xxx
   Body: {
     journal_id: 1,
     exercice_id: 2,
     date_ecriture: "2024-11-01",
     numero_piece: "0001",
     libelle: "Achat marchandises",
     lignes: [
       {numero_compte: "607000", libelle_compte: "Achats", debit: 1000, credit: 0},
       {numero_compte: "4456620", libelle_compte: "TVA 20%", debit: 200, credit: 0},
       {numero_compte: "401000", libelle_compte: "Fournisseurs", debit: 0, credit: 1200}
     ]
   }
   ↓ Railway → WebSocket → Backend local → SQLite
   ↓ INSERT INTO ecritures + lignes_ecriture
   ↓ Response : {id: 123, ...}

8. Frontend affiche message succès
   ↓ Réinitialise formulaire
   ↓ N° pièce incrémenté (0002)
   ↓ Focus sur premier champ compte
```

## 🎨 Interface Utilisateur

### Zones Principales

```
┌─────────────────────────────────────────────────────────┐
│ 📝 Saisie d'écritures comptables                       │
│                                         Exercice 2024    │
├─────────────────────────────────────────────────────────┤
│ [Success/Error Messages]                                │
├─────────────────────────────────────────────────────────┤
│ Journal: [AC ▼]  Mois: [2024-11]  Exercice: [2024]    │
├─────────────────────────────────────────────────────────┤
│ ╔═══════╦═══════════╦════════╦═══════════╦════════╦════════╦═══╗│
│ ║ N° P. ║ Libellé   ║ Compte ║ Lib Cpte  ║ Débit  ║Crédit  ║ X ║│
│ ╠═══════╬═══════════╬════════╬═══════════╬════════╬════════╬═══╣│
│ ║ 0001  ║ [.......] ║ 607000 ║ Achats... ║1000.00 ║        ║ ❌ ║│
│ ║ 0001  ║ [.......] ║ 445662 ║ TVA 20%   ║ 200.00 ║        ║ ❌ ║│
│ ║ 0001  ║ [.......] ║ 401000 ║ Fournis.. ║        ║1200.00 ║ ❌ ║│
│ ╚═══════╩═══════════╩════════╩═══════════╩════════╩════════╩═══╝│
├─────────────────────────────────────────────────────────┤
│ Total Débit: 1200.00 €  |  Total Crédit: 1200.00 € ✅  │
├─────────────────────────────────────────────────────────┤
│ [💾 Enregistrer]  [➕ Nouvelle pièce]  [🐛 Debug]       │
└─────────────────────────────────────────────────────────┘
```

### Auto-complétion

```
Compte: [607_______________]
        ┌────────────────────────┐
        │ 607000 - Achats...     │
        │ 607100 - Achats sto... │
        │ 607200 - Achats mat... │
        └────────────────────────┘
```

### Modal Création Compte

```
┌──────────────────────────────────┐
│ Créer un nouveau compte          │
├──────────────────────────────────┤
│ Code compte:  [607500_________]  │
│ Libellé:      [Achats services_] │
├──────────────────────────────────┤
│ [Créer]  [Annuler]               │
└──────────────────────────────────┘
```

## 🔧 Configuration

### API Routes Utilisées

```
GET  /api/proxy/journaux?entrepriseId=X&userId=xxx
GET  /api/proxy/comptes?entrepriseId=X&userId=xxx
GET  /api/proxy/ecritures?entrepriseId=X&exerciceId=Y&userId=xxx
POST /api/proxy/ecritures?userId=xxx
POST /api/proxy/comptes?userId=xxx
```

### Contexte Partagé

Utilise `EntrepriseContext` :
```typescript
const { entreprise, exercice } = useEntreprise();
```

### Plan Comptable Local

Import depuis `../data/planComptable.ts` :
```typescript
import { searchCompte, getLibelleCompte } from '../data/planComptable';
```

## 📦 Structure du Code

### États Principaux

```typescript
// Formulaire
const [formData, setFormData] = useState({
  journal_id: 1,
  exercice_id: exercice?.id || 1,
  date_ecriture: "2024-11-01",
  numero_piece: "0001",
  libelle: ""
});

// Lignes d'écriture
const [lignes, setLignes] = useState<LigneEcriture[]>([
  { numero_compte: '', libelle_compte: '', debit: 0, credit: 0 },
  { numero_compte: '', libelle_compte: '', debit: 0, credit: 0 }
]);

// Auto-complétion
const [suggestions, setSuggestions] = useState<Record<number, Array>>();
const [showSuggestions, setShowSuggestions] = useState<Record<number, boolean>>();

// Autres
const [comptesEntreprise, setComptesEntreprise] = useState<Compte[]>([]);
const [journaux, setJournaux] = useState<Journal[]>([]);
const [lastTVARate, setLastTVARate] = useState(0.20);
const [draftPieces, setDraftPieces] = useState<Array>();
```

### Fonctions Clés

```typescript
// Détection TVA
const parseTVARateFromText = (txt?: string): number | null => {
  // Parse "5,5", "5.5", "5,5 %", "5 %", etc. -> 0.055 / 0.05
};

const detectTVARate = (opts): number => {
  // Récupère le meilleur taux disponible (compte, libellé, mémoire)
};

// Auto-complétion
const handleCompteSearch = (value: string, index: number) => {
  // Recherche dans le plan comptable dès 3 caractères
};

// Génération lignes TVA
const generateTVALines = (lines: LigneEcriture[]): LigneEcriture[] => {
  // Génère automatiquement les lignes de TVA
};

// Sauvegarde
const handleSubmit = async (e: FormEvent) => {
  // Valide et enregistre l'écriture
};

// Navigation clavier
const handleKeyDown = (e: KeyboardEvent, index: number, field: string) => {
  // Gère Enter, Tab, Échap
};
```

## ⚠️ Important

### Données 100% Locales
- Plan comptable chargé en local (pas d'API)
- Écritures sauvegardées via WebSocket → Backend local → SQLite
- Railway ne stocke AUCUNE donnée comptable

### Validation Stricte
- Débit DOIT égaler Crédit
- Minimum 2 lignes obligatoires
- Compte obligatoire pour chaque ligne
- Date obligatoire

### Performance
- Auto-complétion optimisée (debounce)
- Suggestions limitées à 10 résultats
- Recherche locale (pas d'API call)

### Navigation Optimale
- Focus automatique sur premier champ compte
- Enter pour passer au champ suivant
- Ajout automatique de lignes si toutes remplies

## 🐛 Mode Debug

Activer : `localStorage.setItem('debug', '1')`

Affiche :
- **Pièces en attente** : Liste des brouillons
- **Dernier payload POST** : Données envoyées à l'API
- **Dernière erreur API** : Message + status + data
- **Événements** : Log de tous les events (max 200)

## 📝 TODO

- [ ] Export Excel des écritures saisies
- [ ] Templates d'écritures récurrentes
- [ ] Copie d'écriture existante
- [ ] Saisie multi-pièces (batch)
- [ ] Import CSV d'écritures
- [ ] Raccourcis clavier personnalisables
- [ ] Mode saisie rapide (sans libellé)

## 🔗 Navigation

### Accès
- **URL** : `/saisie`
- **Depuis** : Dashboard entreprise → bouton "✏️ Nouvelle saisie"

### Retour
- **TopMenu** : Lien vers dashboard, balance, grand-livre
