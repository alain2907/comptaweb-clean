# Module Gestion des Journaux Comptables

## 📚 Description

Module de gestion des journaux comptables (création, modification, suppression, consultation).

## 🎯 Fonctionnalités

### Page Liste des Journaux (`/journaux`)

#### En-tête
- **Titre** : "Gestion des journaux"
- **Entreprise** : Affichage de la raison sociale de l'entreprise active
- **Bouton** : "+ Nouveau journal" (redirection vers `/journaux/nouveau`)

#### Tableau des Journaux

| Code | Libellé | Statut | Date de création | Actions |
|------|---------|--------|------------------|---------|
| AC | Achats | Actif | 14/11/2024 | Modifier \| Supprimer |
| VE | Ventes | Actif | 14/11/2024 | Modifier \| Supprimer |
| BQ | Banque | Actif | 14/11/2024 | Modifier \| Supprimer |
| CA | Caisse | Actif | 14/11/2024 | Modifier \| Supprimer |
| OD | Opérations Diverses | Actif | 14/11/2024 | Modifier \| Supprimer |

**Colonnes :**
- **Code** : Code du journal (AC, VE, BQ, CA, OD, etc.) - Police monospace, bleu
- **Libellé** : Description du journal
- **Statut** : Badge "Actif" (vert) ou "Inactif" (gris)
- **Date de création** : Format français (JJ/MM/AAAA)
- **Actions** :
  - **Modifier** : Lien vers `/journaux/[id]`
  - **Supprimer** : Confirmation → Suppression du journal

#### État Vide
Si aucun journal :
- Message : "Aucun journal défini pour cette entreprise"
- Bouton : "Créer le premier journal"

### Page Création/Édition (`/journaux/nouveau` ou `/journaux/[id]`)

#### Formulaire

```
┌─────────────────────────────────────┐
│ Créer un nouveau journal            │
│                                     │
│ Code du journal * (2-10 caractères)│
│ [AC_____________________________]  │
│                                     │
│ Libellé * (1-100 caractères)       │
│ [Achats_________________________]  │
│                                     │
│ □ Journal actif                     │
│                                     │
│ [💾 Enregistrer]  [Annuler]        │
└─────────────────────────────────────┘
```

**Champs :**
- **Code** : Texte court (2-10 caractères), converti en MAJUSCULES
  - Exemples : AC, VE, BQ, CA, OD, AN, NV
- **Libellé** : Description du journal (1-100 caractères)
  - Exemples : "Achats", "Ventes", "Banque", "Caisse", "Opérations Diverses"
- **Actif** : Checkbox (par défaut coché)

**Validation :**
- Code obligatoire (2-10 caractères)
- Libellé obligatoire (1-100 caractères)
- Code unique par entreprise

**Actions :**
- **Enregistrer** : Sauvegarde le journal → Redirection vers `/journaux`
- **Annuler** : Retour vers `/journaux` sans sauvegarder

## 🔄 Flux de Données

### Page Liste

```
1. Utilisateur arrive sur /journaux

2. useEffect() vérifie l'entreprise
   ↓ Si pas d'entreprise → redirection /selection-entreprise
   ↓ Si entreprise → loadJournaux()

3. loadJournaux()
   ↓ GET /api/proxy/journaux?entrepriseId=X&userId=xxx
   ↓ Railway → WebSocket → Backend local → SQLite
   ↓ SELECT * FROM journaux WHERE entreprise_id=X
   ↓ Réponse: [{id: 1, code: "AC", libelle: "Achats", actif: true}, ...]

4. setState({journaux: data})
   ↓ React render → Affichage du tableau

5. Utilisateur clique "Supprimer" sur un journal
   ↓ Confirmation: "Êtes-vous sûr ?"
   ↓ Si OUI → handleDelete(id)

6. handleDelete(id)
   ↓ DELETE /api/proxy/journaux/[id]?userId=xxx
   ↓ Railway → WebSocket → Backend local → SQLite
   ↓ DELETE FROM journaux WHERE id=X
   ↓ Réponse: success

7. setState({journaux: journaux.filter(j => j.id !== id)})
   ↓ React render → Journal supprimé du tableau
```

### Page Création

```
1. Utilisateur clique "+ Nouveau journal"
   ↓ router.push('/journaux/nouveau')

2. Formulaire vide affiché
   ↓ formData: {code: '', libelle: '', actif: true}

3. Utilisateur saisit :
   - Code: "VE"
   - Libellé: "Ventes"
   - Actif: ✓

4. Utilisateur clique "Enregistrer"
   ↓ handleSubmit()
   ↓ Validation formulaire

5. POST /api/proxy/journaux?userId=xxx
   Body: {
     entreprise_id: 3,
     code: "VE",
     libelle: "Ventes",
     actif: true
   }
   ↓ Railway → WebSocket → Backend local → SQLite
   ↓ INSERT INTO journaux (entreprise_id, code, libelle, actif)
   ↓ Réponse: {id: 5, code: "VE", ...}

6. Message succès : "Journal créé avec succès"
   ↓ Délai 1.5 secondes
   ↓ router.push('/journaux')
```

### Page Édition

```
1. Utilisateur clique "Modifier" sur journal id=2
   ↓ router.push('/journaux/2')

2. useEffect() détecte id=2
   ↓ loadJournal(2)

3. loadJournal(2)
   ↓ GET /api/proxy/journaux/2?userId=xxx
   ↓ Railway → WebSocket → Backend local → SQLite
   ↓ SELECT * FROM journaux WHERE id=2
   ↓ Réponse: {id: 2, code: "VE", libelle: "Ventes", actif: true}

4. setState({formData: {code: "VE", libelle: "Ventes", actif: true}})
   ↓ React render → Formulaire pré-rempli

5. Utilisateur modifie le libellé: "Ventes de marchandises"
   ↓ Clique "Enregistrer"

6. handleSubmit()
   ↓ PUT /api/proxy/journaux/2?userId=xxx
   Body: {
     code: "VE",
     libelle: "Ventes de marchandises",
     actif: true
   }
   ↓ Railway → WebSocket → Backend local → SQLite
   ↓ UPDATE journaux SET libelle='Ventes de marchandises' WHERE id=2
   ↓ Réponse: {id: 2, code: "VE", libelle: "Ventes de marchandises", ...}

7. Message succès : "Journal modifié avec succès"
   ↓ Délai 1.5 secondes
   ↓ router.push('/journaux')
```

## 🎨 Interface Utilisateur

### Page Liste

```
┌──────────────────────────────────────────────────────────────┐
│ 📚 Gestion des journaux         [+ Nouveau journal]          │
│ Entreprise : 71B PRODUCTIONS                                 │
├──────────────────────────────────────────────────────────────┤
│ ╔══════╦═══════════════════╦════════╦═════════════╦════════╗ │
│ ║ Code ║ Libellé           ║ Statut ║ Date créa   ║ Actions║ │
│ ╠══════╬═══════════════════╬════════╬═════════════╬════════╣ │
│ ║ AC   ║ Achats            ║ Actif  ║ 14/11/2024  ║ M │ S  ║ │
│ ║ VE   ║ Ventes            ║ Actif  ║ 14/11/2024  ║ M │ S  ║ │
│ ║ BQ   ║ Banque            ║ Actif  ║ 14/11/2024  ║ M │ S  ║ │
│ ║ CA   ║ Caisse            ║ Actif  ║ 14/11/2024  ║ M │ S  ║ │
│ ║ OD   ║ Opérations Div.   ║ Actif  ║ 14/11/2024  ║ M │ S  ║ │
│ ╚══════╩═══════════════════╩════════╩═════════════╩════════╝ │
└──────────────────────────────────────────────────────────────┘

M = Modifier | S = Supprimer
```

### Page Création/Édition

```
┌────────────────────────────────────┐
│ ← Retour                           │
├────────────────────────────────────┤
│ Créer un nouveau journal           │
│ Entreprise : 71B PRODUCTIONS       │
├────────────────────────────────────┤
│ Code du journal *                  │
│ [AC_____________________________]  │
│ (2-10 caractères, converti en MAJ) │
│                                    │
│ Libellé *                          │
│ [Achats_________________________]  │
│ (1-100 caractères)                 │
│                                    │
│ ☑ Journal actif                    │
│                                    │
│ [💾 Enregistrer]  [Annuler]        │
└────────────────────────────────────┘
```

## 📦 Structure du Code

### Page Liste (`/journaux.tsx`)

```typescript
const JournauxPage = () => {
  const { entreprise } = useEntreprise();
  const [journaux, setJournaux] = useState<Journal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Chargement des journaux
  const loadJournaux = async () => {
    const data = await journauxApi.findByEntreprise(entreprise.id);
    setJournaux(data);
  };

  // Suppression d'un journal
  const handleDelete = async (id: number) => {
    if (!confirm('Êtes-vous sûr ?')) return;
    await journauxApi.delete(id);
    setJournaux(journaux.filter(j => j.id !== id));
  };

  return (
    <table>
      {journaux.map(journal => (
        <tr>
          <td>{journal.code}</td>
          <td>{journal.libelle}</td>
          <td>{journal.actif ? 'Actif' : 'Inactif'}</td>
          <td>{new Date(journal.date_creation).toLocaleDateString('fr-FR')}</td>
          <td>
            <button onClick={() => router.push(`/journaux/${journal.id}`)}>Modifier</button>
            <button onClick={() => handleDelete(journal.id)}>Supprimer</button>
          </td>
        </tr>
      ))}
    </table>
  );
};
```

### Page Création/Édition (`/journaux/[id].tsx`)

```typescript
const JournalEditPage = () => {
  const { id } = router.query;
  const isNew = id === 'nouveau';

  const [formData, setFormData] = useState({
    code: '',
    libelle: '',
    actif: true,
  });

  // Chargement du journal existant
  const loadJournal = async (journalId: number) => {
    const journal = await journauxApi.getById(journalId);
    setFormData({
      code: journal.code,
      libelle: journal.libelle,
      actif: journal.actif,
    });
  };

  // Soumission du formulaire
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isNew) {
      await journauxApi.create({
        entreprise_id: entreprise.id,
        code: formData.code.toUpperCase(),
        libelle: formData.libelle,
        actif: formData.actif,
      });
    } else {
      await journauxApi.update(parseInt(id), formData);
    }

    router.push('/journaux');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={formData.code} onChange={...} />
      <input value={formData.libelle} onChange={...} />
      <checkbox checked={formData.actif} onChange={...} />
      <button type="submit">Enregistrer</button>
    </form>
  );
};
```

## 🔧 Dépendances Backend

Ce module nécessite :

1. **JournauxService** (NestJS)
   - Méthode `findByEntreprise(entrepriseId)` pour lister les journaux
   - Méthode `create(data)` pour créer un journal
   - Méthode `delete(id)` pour supprimer un journal
   - Méthode `findOne(id)` pour récupérer un journal (création uniquement)

2. **Koyeb Proxy Backend**
   - Route `GET /journaux?entrepriseId=X` qui appelle `journaux:list` via WebSocket
   - Route `POST /journaux` qui appelle `journaux:create` via WebSocket
   - Route `DELETE /journaux/:id` qui appelle `journaux:delete` via WebSocket
   - WebSocketClientService handlers pour les commandes journaux

3. **Vercel Frontend**
   - API client `journauxApi.findByEntreprise(id)` qui appelle `/api/journaux?entrepriseId=X`
   - API client `journauxApi.create(data)` qui appelle `/api/journaux` (POST)
   - API client `journauxApi.delete(id)` qui appelle `/api/journaux/${id}` (DELETE)

## 🔧 Configuration

### API Routes Utilisées

```
GET    /api/proxy/journaux?entrepriseId=X&userId=xxx
GET    /api/proxy/journaux/[id]?userId=xxx
POST   /api/proxy/journaux?userId=xxx
PUT    /api/proxy/journaux/[id]?userId=xxx
DELETE /api/proxy/journaux/[id]?userId=xxx
```

### Contexte Partagé

```typescript
const { entreprise } = useEntreprise();
```

## 📊 Modèle de Données

### Journal

```typescript
interface Journal {
  id?: number;
  entreprise_id: number;
  code: string;          // 2-10 caractères, MAJUSCULES
  libelle: string;       // 1-100 caractères
  actif: boolean;        // true/false
  date_creation: Date;   // Auto-généré
  date_modification: Date; // Auto-généré
}
```

### Exemples de Journaux Standards

| Code | Libellé | Usage |
|------|---------|-------|
| AC | Achats | Factures fournisseurs, achats marchandises |
| VE | Ventes | Factures clients, ventes marchandises |
| BQ | Banque | Opérations bancaires (virements, prélèvements) |
| CA | Caisse | Opérations en espèces |
| OD | Opérations Diverses | Écritures diverses (salaires, amortissements) |
| AN | À Nouveau | Reprise des soldes de l'exercice précédent |
| NV | Nouveau | Écritures de clôture/réouverture |

## ⚠️ Important

### Validation
- **Code** : 2-10 caractères obligatoires, converti en MAJUSCULES
- **Libellé** : 1-100 caractères obligatoires
- **Code unique** : Un même code ne peut exister qu'une fois par entreprise

### Suppression
- **Confirmation** : Demande de confirmation avant suppression
- **Cascade** : Vérifier que le journal n'a pas d'écritures associées (backend)

### Statut Actif/Inactif
- **Actif** : Journal utilisable dans la saisie d'écritures
- **Inactif** : Journal archivé, non sélectionnable dans la saisie

### Données 100% Locales
- Tous les journaux sont stockés localement via WebSocket
- Railway ne stocke AUCUNE donnée comptable

## 🔗 Navigation

### Accès
- **Liste** : `/journaux`
- **Création** : `/journaux/nouveau`
- **Depuis** : Paramètres → Journaux

### Retour
- **Bouton "Annuler"** : Retour vers `/journaux`
- **Après création** : Auto-redirect vers `/journaux` (1.5s)
- **Après modification** : Auto-redirect vers `/journaux` (1.5s)

## 📝 TODO

- [ ] Export des journaux en CSV
- [ ] Import de journaux standards
- [ ] Statistiques par journal (nombre d'écritures, montants)
- [ ] Filtrage actif/inactif
- [ ] Tri par code/libellé/date
- [ ] Recherche par code ou libellé
