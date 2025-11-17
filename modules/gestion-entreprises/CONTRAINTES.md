# 🚫 CONTRAINTES - Module Gestion Entreprises

**Règles strictes pour Claude Code lors de modifications du module**

---

## ⚠️ RÈGLES ABSOLUES

### 1. NE JAMAIS modifier directement les fichiers du frontend principal

❌ **Interdit** : Modifier directement dans `comptabilite-france/frontend/src/`

✅ **Correct** :
1. Modifier dans `modules/gestion-entreprises/frontend/`
2. Copier vers `comptabilite-france/frontend/src/`
3. Documenter dans CHANGELOG.md

**Raison** : Le module doit être la source unique de vérité. Les fichiers dans le frontend principal sont des copies.

---

### 2. TOUJOURS documenter dans CHANGELOG.md

Pour **toute modification**, ajouter dans `CHANGELOG.md` :

```markdown
## [Version] - Date
### Added / Changed / Fixed / Removed
- Description de la modification
```

❌ **Interdit** : Modifier sans documenter
✅ **Correct** : Modifier + Documenter + Copier

---

### 3. NE JAMAIS casser la compatibilité avec l'API existante

Le backend expose ces endpoints :
- `GET /api/entreprises`
- `GET /api/entreprises/:id`
- `POST /api/entreprises`
- `PATCH /api/entreprises/:id`
- `DELETE /api/entreprises/:id`

❌ **Interdit** : Changer la signature des endpoints
✅ **Correct** : Ajouter de nouveaux endpoints si besoin

**Exception** : Si modification nécessaire, documenter dans CHANGELOG comme **BREAKING CHANGE**

---

### 4. RESPECTER la structure du formulaire

Le formulaire `EntrepriseForm.tsx` est organisé en **4 sections colorées** :

1. **Bleu** : Informations principales (raison_sociale, siret, forme_juridique, code_naf)
2. **Vert** : Coordonnées (adresse, code_postal, ville, téléphone, email)
3. **Jaune** : Informations fiscales (capital_social, numero_tva_intra, regime_fiscal)
4. **Gris** : Notes et statut (notes, actif)

❌ **Interdit** : Mélanger les sections ou changer les couleurs
✅ **Correct** : Ajouter un nouveau champ dans la section appropriée

---

### 5. VALIDER les données côté client ET serveur

Toute validation doit être faite **en double** :

**Côté client** (EntrepriseForm.tsx) :
```typescript
if (!formData.raison_sociale?.trim()) {
  alert('La raison sociale est obligatoire');
  return;
}
```

**Côté serveur** (create-entreprise.dto.ts) :
```typescript
@IsNotEmpty({ message: 'La raison sociale est obligatoire' })
raison_sociale: string;
```

❌ **Interdit** : Validation uniquement côté client
✅ **Correct** : Double validation

---

### 6. TOUJOURS rediriger vers `/selection-entreprise`

Après toute opération CRUD réussie, rediriger vers `/selection-entreprise` :

```typescript
router.push('/selection-entreprise');
```

❌ **Interdit** : Rediriger ailleurs sans justification
✅ **Correct** : Redirection cohérente

---

### 7. NE JAMAIS stocker de données sensibles

Ce module ne gère **que des données métier publiques** :
- Raison sociale
- SIRET (public)
- Adresse
- etc.

❌ **Interdit** : Ajouter des champs mot de passe, token, clé API
✅ **Correct** : Données métier uniquement

---

### 8. RESPECTER le modèle de données TypeORM

La table `entreprises` est définie dans `backend/src/entreprises/entreprise.entity.ts`.

Pour ajouter un champ :

1. **Ajouter dans l'entity** avec décorateur TypeORM
2. **Ajouter dans le DTO** avec validation
3. **Ajouter dans le formulaire** frontend
4. **Documenter** dans CONFIG.md
5. **Documenter** dans CHANGELOG.md

❌ **Interdit** : Modifier uniquement le frontend ou uniquement le backend
✅ **Correct** : Modification complète frontend + backend + doc

---

### 9. CONSERVER les messages en français

Tous les messages utilisateur doivent être en **français** :

```typescript
alert('Entreprise créée avec succès !');
alert('Erreur lors de la création');
```

❌ **Interdit** : Messages en anglais
✅ **Correct** : Messages en français

---

### 10. NE PAS modifier sans tester

Après toute modification, effectuer les **3 tests manuels** :

1. **Test création** : `/entreprises` → Créer → Vérifier dans `/selection-entreprise`
2. **Test modification** : `/entreprises/[id]/edit` → Modifier → Vérifier sauvegarde
3. **Test suppression** : `/entreprises/[id]/edit` → Supprimer → Confirmer disparition

❌ **Interdit** : Modifier sans tester
✅ **Correct** : Modifier → Tester → Documenter

---

## 🔒 Fichiers protégés

### NE PAS MODIFIER directement

Ces fichiers dans le frontend principal sont des **copies** :

```
comptabilite-france/frontend/src/
├── pages/
│   ├── entreprises.tsx                    ⚠️ COPIE
│   └── entreprises/[id]/edit.tsx          ⚠️ COPIE
└── components/
    └── entreprises/EntrepriseForm.tsx     ⚠️ COPIE
```

### MODIFIER ici uniquement

```
modules/gestion-entreprises/frontend/
├── pages/
│   ├── entreprises.tsx                    ✅ SOURCE
│   └── entreprises/[id]/edit.tsx          ✅ SOURCE
└── components/
    └── EntrepriseForm.tsx                 ✅ SOURCE
```

Puis **copier** vers le frontend principal.

---

## 📝 Processus de modification

### Étape par étape

1. **Lire** CONFIG.md pour comprendre la configuration actuelle
2. **Modifier** les fichiers dans `modules/gestion-entreprises/`
3. **Documenter** dans CHANGELOG.md
4. **Mettre à jour** CONFIG.md si nécessaire
5. **Copier** vers `comptabilite-france/frontend/src/`
6. **Tester** les 3 scénarios (création, modification, suppression)
7. **Commit** avec un message clair

### Commandes de copie

```bash
# Copier le formulaire
cp modules/gestion-entreprises/frontend/components/EntrepriseForm.tsx \
   comptabilite-france/frontend/src/components/entreprises/EntrepriseForm.tsx

# Copier la page création
cp modules/gestion-entreprises/frontend/pages/entreprises.tsx \
   comptabilite-france/frontend/src/pages/entreprises.tsx

# Copier la page édition
cp modules/gestion-entreprises/frontend/pages/entreprises/[id]/edit.tsx \
   comptabilite-france/frontend/src/pages/entreprises/[id]/edit.tsx
```

---

## ❌ Exemples de violations

### Violation #1 : Modifier directement le frontend

```typescript
// ❌ INTERDIT
# Éditer directement
nano comptabilite-france/frontend/src/pages/entreprises.tsx
```

### Violation #2 : Oublier de documenter

```typescript
// ❌ INTERDIT - Pas de documentation
// Modifier EntrepriseForm.tsx
// Commit directement
```

### Violation #3 : Casser l'API

```typescript
// ❌ INTERDIT - Change la signature
await entreprisesApi.create({ data: formData }); // Nouveau format
```

### Violation #4 : Validation uniquement côté client

```typescript
// ❌ INTERDIT
// Validation uniquement dans EntrepriseForm.tsx
// Rien dans le DTO backend
```

---

## ✅ Exemples corrects

### Correct #1 : Ajouter un nouveau champ "responsable"

**1. Backend entity**
```typescript
// backend/src/entreprises/entreprise.entity.ts
@Column({ type: 'varchar', length: 100, nullable: true })
responsable: string;
```

**2. Backend DTO**
```typescript
// backend/src/entreprises/dto/create-entreprise.dto.ts
@IsOptional()
@IsString()
@MaxLength(100)
responsable?: string;
```

**3. Frontend formulaire**
```typescript
// modules/gestion-entreprises/frontend/components/EntrepriseForm.tsx
<input
  type="text"
  value={formData.responsable || ''}
  onChange={(e) => handleChange('responsable', e.target.value)}
  placeholder="Nom du responsable"
/>
```

**4. Documentation**
```markdown
// modules/gestion-entreprises/CHANGELOG.md
## [1.1.0] - 2025-11-17
### Added
- Nouveau champ "responsable" (varchar 100, optionnel)
- Ajouté dans section "Informations principales" (bleu)
```

**5. Configuration**
```markdown
// modules/gestion-entreprises/CONFIG.md
Ajouter dans le tableau des champs :
| responsable | 100 | VARCHAR | Nom du responsable |
```

**6. Copie**
```bash
cp modules/gestion-entreprises/frontend/components/EntrepriseForm.tsx \
   comptabilite-france/frontend/src/components/entreprises/EntrepriseForm.tsx
```

**7. Test**
- Créer entreprise avec responsable → ✅
- Modifier responsable → ✅
- Responsable optionnel → ✅

---

## 🚨 En cas d'urgence

Si une modification critique doit être faite rapidement :

1. **Modifier** directement dans le frontend principal (exception)
2. **Documenter** immédiatement dans un fichier `URGENT-PATCH.md`
3. **Reporter** la modification dans le module source **avant la fin de la session**
4. **Mettre à jour** CHANGELOG.md avec mention "HOTFIX"

**Important** : Cette exception ne doit être utilisée que pour les bugs critiques en production.

---

## 📞 Support

En cas de doute sur une modification :

1. Lire **CONFIG.md** pour comprendre la configuration
2. Lire **README.md** pour comprendre l'usage
3. Consulter **CHANGELOG.md** pour voir l'historique

---

**Dernière mise à jour** : 2025-11-16
**Auteur** : Alain Nataf
**Version** : 1.0.0
