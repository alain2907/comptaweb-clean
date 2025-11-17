# ⚙️ CONFIGURATION CENTRALISÉE - Module Gestion Entreprises

**Source unique de vérité pour la configuration du module**

---

## 🌍 URLs et Routes

### Frontend (Vercel)

| Route | Description | Type |
|-------|-------------|------|
| `/entreprises` | Création d'entreprise | Page |
| `/entreprises/[id]/edit` | Édition d'entreprise | Page dynamique |
| `/selection-entreprise` | Sélection entreprise | Page (redirection après CRUD) |

### Backend (Local SQLite)

| Endpoint | Méthode | Description |
|----------|---------|-------------|
| `/api/entreprises` | GET | Liste toutes les entreprises |
| `/api/entreprises/:id` | GET | Détails d'une entreprise |
| `/api/entreprises` | POST | Créer une entreprise |
| `/api/entreprises/:id` | PATCH | Modifier une entreprise |
| `/api/entreprises/:id` | DELETE | Supprimer une entreprise |

---

## 💾 Base de données

### SQLite Local

| Paramètre | Valeur | Description |
|-----------|--------|-------------|
| **Développement** | `comptabilite-france/backend/data/comptabilite.sqlite` | Base dev |
| **Production** | `~/Documents/ComptabiliteFrance/database.sqlite` | Base utilisateur |
| **Table** | `entreprises` | Table principale |
| **ORM** | TypeORM | Mapping objet-relationnel |
| **Synchronize** | `true` en dev | Création auto des tables |

### Schéma de la table `entreprises`

```sql
CREATE TABLE entreprises (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  raison_sociale VARCHAR(255) NOT NULL,
  siret VARCHAR(14) NULL,
  forme_juridique VARCHAR(100) NULL,
  adresse TEXT NULL,
  code_postal VARCHAR(5) NULL,
  ville VARCHAR(100) NULL,
  telephone VARCHAR(20) NULL,
  email VARCHAR(100) NULL,
  capital_social DECIMAL(15,2) NULL,
  numero_tva_intra VARCHAR(20) NULL,
  code_naf VARCHAR(10) NULL,
  regime_fiscal VARCHAR(50) NULL DEFAULT 'Réel Normal',
  notes TEXT NULL,
  actif BOOLEAN DEFAULT 1,
  date_creation DATETIME DEFAULT CURRENT_TIMESTAMP,
  date_modification DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

---

## 📂 Fichiers du module

### Source (modules/)

```
modules/gestion-entreprises/
├── README.md                    # Documentation complète
├── CONFIG.md                    # Ce fichier
├── CONTRAINTES.md               # Règles de modification
├── CHANGELOG.md                 # Historique
├── .env.lock                    # Variables verrouillées
├── .gitignore                   # Fichiers ignorés
└── frontend/
    ├── pages/
    │   ├── entreprises.tsx
    │   └── entreprises/[id]/edit.tsx
    └── components/
        └── EntrepriseForm.tsx
```

### Destination (frontend principal)

```
comptabilite-france/frontend/src/
├── pages/
│   ├── entreprises.tsx
│   └── entreprises/[id]/edit.tsx
└── components/
    └── entreprises/EntrepriseForm.tsx
```

---

## 🎨 Configuration UI

### Couleurs des sections

| Section | Couleur | Tailwind | Usage |
|---------|---------|----------|-------|
| Informations principales | Bleu | `bg-blue-50 border-blue-200` | Raison sociale, SIRET, forme juridique |
| Coordonnées | Vert | `bg-green-50 border-green-200` | Adresse, téléphone, email |
| Informations fiscales | Jaune | `bg-yellow-50 border-yellow-200` | Capital, TVA, régime fiscal |
| Notes | Gris | `bg-gray-50 border-gray-200` | Notes internes |

### Boutons

| Action | Couleur | Classe CSS |
|--------|---------|------------|
| Créer/Modifier | Bleu | `bg-blue-600 hover:bg-blue-700` |
| Annuler | Gris | `bg-gray-200 hover:bg-gray-300` |
| Supprimer | Rouge | `bg-red-600 hover:bg-red-700` |

---

## ✅ Validation

### Champs obligatoires

- `raison_sociale` : Chaîne non vide

### Limites de caractères

| Champ | Max | Format |
|-------|-----|--------|
| `siret` | 14 | Chiffres uniquement |
| `code_postal` | 5 | Chiffres uniquement |
| `telephone` | 20 | Libre |
| `email` | 100 | Format email |

### Valeurs par défaut

| Champ | Valeur par défaut |
|-------|-------------------|
| `actif` | `true` |
| `regime_fiscal` | `Réel Normal` |

---

## 🔄 Flux de synchronisation

### Création d'entreprise

```
User → /entreprises
     → Remplit formulaire
     → Submit
     → POST /api/entreprises
     → SQLite INSERT
     → Redirect /selection-entreprise
```

### Modification d'entreprise

```
User → /entreprises/[id]/edit
     → GET /api/entreprises/:id
     → Affiche formulaire pré-rempli
     → Modifie champs
     → Submit
     → PATCH /api/entreprises/:id
     → SQLite UPDATE
     → Redirect /selection-entreprise
```

### Suppression d'entreprise

```
User → /entreprises/[id]/edit
     → Click "Supprimer"
     → Confirmation dialog
     → DELETE /api/entreprises/:id
     → SQLite DELETE CASCADE (exercices, écritures)
     → Redirect /selection-entreprise
```

---

## 🔧 Variables d'environnement

Aucune variable d'environnement spécifique pour ce module.

Le module utilise :
- `DB_PATH` du backend principal (SQLite)
- `NEXT_PUBLIC_API_MODE=proxy` (frontend)
- `NEXT_PUBLIC_CLOUD_API_URL` (frontend → Koyeb → backend local)

---

## 📝 Modification de la configuration

### ⚠️ IMPORTANT : Modifier une URL

1. **Mettre à jour `.env.lock`** avec la nouvelle URL
2. **Documenter dans `CHANGELOG.md`** :
   ```markdown
   ## [1.1.0] - 2025-11-XX
   ### Changed
   - Routes: Changé /entreprises vers /gestion/entreprises
   ```
3. **Mettre à jour ce fichier `CONFIG.md`**
4. **Mettre à jour les imports** dans les fichiers sources
5. **Copier vers le frontend principal**
6. **Tester** la création/modification/suppression

### ⚠️ Ajouter un nouveau champ

1. **Backend** : Ajouter dans `entreprise.entity.ts`
   ```typescript
   @Column({ type: 'varchar', length: 100, nullable: true })
   nouveau_champ: string;
   ```
2. **DTO** : Ajouter dans `create-entreprise.dto.ts`
3. **Frontend** : Ajouter dans `EntrepriseForm.tsx`
4. **Documenter ici dans `CONFIG.md`**
5. **Documenter dans `CHANGELOG.md`**

---

## 🧪 Tests de configuration

### Vérifier routes frontend

```bash
# En dev
npm run dev
# Ouvrir http://localhost:3000/entreprises
# Ouvrir http://localhost:3000/entreprises/1/edit
```

### Vérifier API backend

```bash
curl http://localhost:3001/api/entreprises
curl http://localhost:3001/api/entreprises/1
```

### Vérifier base SQLite

```bash
sqlite3 ~/Documents/ComptabiliteFrance/database.sqlite
> SELECT * FROM entreprises;
> .schema entreprises
```

---

## 🔐 Sécurité

### Données sensibles

❌ **Aucune donnée sensible** dans ce module
- Pas de mots de passe
- Pas de tokens
- Pas de clés API

✅ **Données métier uniquement**
- Raison sociale
- SIRET (public)
- Adresse (publique pour entreprises)
- Capital social (public)

### Accès

- ✅ Données stockées **localement** sur le Mac de l'utilisateur
- ✅ Pas de synchronisation cloud
- ✅ Pas d'accès réseau direct (uniquement via proxy Koyeb)

---

## 📊 Monitoring

Aucun monitoring spécifique pour ce module.

Les logs sont ceux du backend principal :
- `~/Library/Logs/ComptabiliteFrance/backend.log`
- `~/Library/Logs/ComptabiliteFrance/backend-error.log`

---

**Dernière mise à jour** : 2025-11-16
**Auteur** : Alain Nataf
**Version** : 1.0.0
