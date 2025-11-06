# 🗺️ ROADMAP - Comptabilité France

## 📊 État actuel du projet

### ✅ Fait
- Backend NestJS opérationnel (port 3001)
- Entities : Entreprise, Exercice, Ecriture, Compte, Journal
- API REST complète
- Base SQLite fonctionnelle
- Frontend Vite/React (App.tsx 3000 lignes - ingérable)
- Pages modulaires créées : Landing, Liste, Dashboard (dans `src/app/`)
- **Next.js installé en parallèle** avec 3 pages migrées :
  - `pages/index.tsx` - Landing
  - `pages/liste.tsx` - Liste des dossiers
  - `pages/dashboard/[id].tsx` - Dashboard entreprise

### 🔧 Scripts disponibles
```bash
# Backend (NestJS)
cd backend && npm run start:dev  # Port 3001

# Frontend Vite (ANCIEN - à désactiver progressivement)
cd frontend && npm run dev       # Port 5173

# Frontend Next.js (NOUVEAU)
cd frontend && npm run dev:next  # Port 3000
```

---

## 🎯 Phase 1 : Migration Next.js (Priorité absolue)

### 1.1 Tester l'existant Next.js ✅
- [ ] Lancer `npm run dev:next`
- [ ] Tester http://localhost:3000
- [ ] Vérifier navigation : Landing → Liste → Dashboard
- [ ] Vérifier affichage caractéristiques entreprise dans Dashboard

### 1.2 Migrer les pages manquantes vers Next.js

#### Page Entreprises (Gestion CRUD)
```
pages/entreprises/index.tsx
pages/entreprises/[id]/edit.tsx
```
**Fonctionnalités** :
- Formulaire création entreprise + exercice
- Liste des entreprises avec édition
- Modal de modification profil entreprise
- Suppression avec confirmation

#### Page Saisie rapide
```
pages/saisie.tsx
```
**Fonctionnalités** :
- Saisie au kilomètre avec auto-save
- Détection intelligente taux TVA dans libellé
- Suggestions comptes avec autocomplete
- Calcul automatique HT/TVA/TTC
- Navigation clavier (Enter, Tab)
- Draft pieces (brouillons)

#### Pages rapports comptables
```
pages/balance.tsx          # Balance comptable
pages/grand-livre.tsx      # Grand livre
pages/journaux.tsx         # Journaux comptables
pages/import-fec.tsx       # Import FEC
```

### 1.3 Désactiver progressivement App.tsx
- [ ] Créer flag feature dans config : `USE_NEXTJS = true`
- [ ] Router automatiquement vers Next.js si flag activé
- [ ] Garder App.tsx en fallback pour pages non migrées
- [ ] Une fois tout migré : supprimer App.tsx et Vite

---

## 🔒 Phase 2 : Conformité fiscale LPF (Article L102 B)

### 2.1 Inaltérabilité des écritures

#### Backend : Ajouter système de validation
```sql
-- Migration Typeorm
ALTER TABLE ecriture ADD COLUMN valide BOOLEAN DEFAULT FALSE;
ALTER TABLE ecriture ADD COLUMN date_validation TIMESTAMP;
ALTER TABLE ecriture ADD COLUMN hash_precedent TEXT;
ALTER TABLE ecriture ADD COLUMN hash_actuel TEXT;
```

**Endpoints à créer** :
```
POST /api/ecritures/:id/valider
  → Valide l'écriture
  → Calcule hash_actuel = SHA256(données + hash_precedent)
  → Bloque toute modification future

PUT /api/ecritures/:id
  → Vérifier IF valide = false
  → Si true → HTTP 403 "Écriture validée, modification interdite"
```

#### Frontend : Bouton "Valider" + indicateur visuel
- Badge "Validée" vert sur écritures validées
- Désactiver édition/suppression si validée
- Confirmation avant validation : "Action irréversible"

### 2.2 Sécurisation (Chaîne de hash)

#### Service backend : `HashService`
```typescript
// backend/src/services/hash.service.ts
import * as crypto from 'crypto';

export class HashService {
  calculerHash(ecriture: Ecriture, hashPrecedent: string): string {
    const data = {
      id: ecriture.id,
      date: ecriture.date_ecriture,
      libelle: ecriture.libelle,
      lignes: ecriture.lignes.map(l => ({
        compte: l.numero_compte,
        debit: l.debit,
        credit: l.credit
      })),
      hash_precedent: hashPrecedent || ''
    };
    return crypto
      .createHash('sha256')
      .update(JSON.stringify(data))
      .digest('hex');
  }

  async verifierChaine(exerciceId: number): Promise<boolean> {
    // Récupère toutes les écritures validées de l'exercice
    // Recalcule chaque hash
    // Compare avec hash stocké
    // Retourne true si intégrité OK
  }
}
```

#### Page admin : Vérification intégrité
```
pages/admin/integrite.tsx
```
- Bouton "Vérifier l'intégrité de l'exercice"
- Affiche : ✅ "Chaîne valide" ou ❌ "Rupture détectée à l'écriture #123"

### 2.3 Journal d'audit

```sql
CREATE TABLE journal_audit (
  id SERIAL PRIMARY KEY,
  ecriture_id INT REFERENCES ecriture(id),
  action VARCHAR(20),  -- INSERT, UPDATE, DELETE, VALIDATE
  utilisateur_id INT,
  date_action TIMESTAMP DEFAULT NOW(),
  donnees_avant JSONB,
  donnees_apres JSONB
);
```

**Trigger automatique** (ou intercepteur NestJS) :
- Loggue TOUTE modification d'écriture
- Stocke état avant/après en JSONB
- Immutable : aucun DELETE possible sur journal_audit

### 2.4 Conservation (Archivage chiffré)

#### Script cron backend
```bash
# backend/scripts/backup.sh
#!/bin/bash
DATE=$(date +%Y%m)
pg_dump -Fc compta_db > backup_$DATE.dump
gpg --encrypt --recipient admin@entreprise.com backup_$DATE.dump
mv backup_$DATE.dump.gpg /mnt/archive_compta/
rm backup_$DATE.dump
```

**Crontab** :
```
0 2 1 * * /app/scripts/backup.sh  # Tous les 1er du mois à 2h
```

#### Page admin : Télécharger archives
```
GET /api/admin/archives
  → Liste les backups chiffrés disponibles
  → Téléchargement sécurisé avec auth admin
```

### 2.5 Clôture d'exercice

#### Table exercices
```sql
ALTER TABLE exercice ADD COLUMN cloture BOOLEAN DEFAULT FALSE;
ALTER TABLE exercice ADD COLUMN date_cloture TIMESTAMP;
ALTER TABLE exercice ADD COLUMN hash_final TEXT;
ALTER TABLE exercice ADD COLUMN certificat_pdf BYTEA;
```

#### Endpoint clôture
```
POST /api/exercices/:id/cloturer
  1. Vérifier toutes écritures validées
  2. Calculer hash_final = hash dernière écriture
  3. Générer PDF certificat
  4. Signer numériquement (Yousign API ou DocuSign)
  5. Stocker certificat_pdf
  6. Bloquer TOUTE modification exercice
```

#### Page frontend
```
pages/exercices/[id]/cloturer.tsx
```
- Bouton "Clôturer l'exercice 2025"
- Checklist pré-clôture :
  - ✅ Toutes écritures validées
  - ✅ Balance équilibrée
  - ✅ Aucune pièce en brouillon
- Confirmation avec mot de passe
- Téléchargement certificat PDF signé

---

## 📄 Phase 3 : Export FEC conforme

### 3.1 Générateur FEC backend

```typescript
// backend/src/services/fec.service.ts
export class FecService {
  async genererFEC(exerciceId: number): Promise<Buffer> {
    const ecritures = await this.ecrituresRepository.find({
      where: { exercice_id: exerciceId },
      order: { date_ecriture: 'ASC', id: 'ASC' }
    });

    const lignes = [];
    for (const e of ecritures) {
      for (const ligne of e.lignes) {
        lignes.push([
          e.journal_id,           // JournalCode
          e.date_ecriture,        // EcritureDate
          e.numero_piece,         // PieceRef
          ligne.libelle_compte,   // CompteLib
          ligne.numero_compte,    // CompteNum
          ligne.debit || '0',     // Debit
          ligne.credit || '0',    // Credit
          // ... 18 colonnes total
        ].join('|'));
      }
    }

    return Buffer.from(lignes.join('\n'), 'utf-8');
  }
}
```

### 3.2 Endpoint export
```
GET /api/exercices/:id/fec
  → Génère FEC_{SIREN}_{YYYYMMDD}_{YYYYMMDD}.txt
  → UTF-8, séparateur |
  → Force download
```

### 3.3 Page frontend
```
pages/exercices/[id]/export-fec.tsx
```
- Bouton "Exporter FEC"
- Validation avant export :
  - ✅ Exercice clôturé
  - ✅ Format 18 colonnes conforme
- Téléchargement automatique

### 3.4 Test conformité
- Utiliser **Test Compta Démat** (https://test-compta-demat.fr)
- Uploader FEC généré
- Vérifier 100% vert

---

## 📜 Phase 4 : Attestation de conformité

### 4.1 Template attestation PDF

```
backend/templates/attestation-conformite.html
```

**Contenu** :
```markdown
ATTESTATION DE CONFORMITÉ
Article L102 B du Livre des Procédures Fiscales

Je soussigné, [Nom Prénom], dirigeant de [Raison Sociale],
atteste que le logiciel **Comptabilité France v1.0** respecte
les conditions d'inaltérabilité, sécurisation, conservation
et clôture des données comptables.

- Inaltérabilité : écritures validées non modifiables ✓
- Sécurisation : chaîne SHA-256 cumulatif ✓
- Conservation : archivage chiffré 6 ans ✓
- Clôture : certificat signé numériquement ✓

Fait à [Ville], le [Date]
Signature : [Signature électronique]
```

### 4.2 Générateur PDF
```typescript
// Utiliser puppeteer ou pdfkit
import puppeteer from 'puppeteer';

async function genererAttestation(entreprise: Entreprise): Promise<Buffer> {
  const html = renderTemplate('attestation-conformite.html', { entreprise });
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setContent(html);
  const pdf = await page.pdf({ format: 'A4' });
  await browser.close();
  return pdf;
}
```

### 4.3 Endpoint
```
GET /api/entreprises/:id/attestation-conformite
  → Génère PDF attestation
  → Force download
```

### 4.4 Page frontend
```
pages/entreprises/[id]/attestation.tsx
```
- Bouton "Télécharger attestation de conformité"
- Preview PDF dans modal
- Envoi email automatique à l'expert-comptable

---

## 🚀 Phase 5 : Fonctionnalités avancées

### 5.1 Multi-utilisateurs & droits
```sql
CREATE TABLE utilisateurs (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE,
  mot_de_passe_hash TEXT,
  role VARCHAR(20)  -- admin, comptable, lecteur
);

CREATE TABLE entreprise_utilisateurs (
  entreprise_id INT REFERENCES entreprise(id),
  utilisateur_id INT REFERENCES utilisateurs(id),
  role VARCHAR(20)
);
```

### 5.2 Notifications & alertes
- Email quand exercice clôturé
- Alerte si balance déséquilibrée
- Rappel sauvegarde mensuelle

### 5.3 Dashboard entreprise amélioré
- Graphiques CA mensuel (Chart.js)
- SIG calculés en temps réel
- Export PDF bilan comptable

### 5.4 Import bancaire OFX/CSV
```
pages/import/banque.tsx
```
- Upload fichier OFX/CSV banque
- Mapping automatique compte bancaire
- Suggestions comptes de contrepartie
- Lettrage automatique

### 5.5 Rapprochement bancaire
```
pages/rapprochement.tsx
```
- Liste mouvements banque vs écritures
- Match automatique date + montant
- Lettrage manuel drag & drop

---

## 🛠️ Stack technique final

### Backend
- **Framework** : NestJS
- **Base de données** : PostgreSQL (production) / SQLite (dev)
- **ORM** : TypeORM
- **Auth** : JWT + Passport
- **Hash** : crypto (SHA-256)
- **PDF** : Puppeteer
- **Signature** : Yousign API

### Frontend
- **Framework** : Next.js 14 (App Router)
- **Styling** : TailwindCSS
- **State** : React Query + Zustand
- **Forms** : React Hook Form + Zod
- **Charts** : Chart.js / Recharts
- **Tables** : TanStack Table

### Déploiement
- **Frontend** : Vercel
- **Backend** : Railway / Render / VPS OVH
- **Base données** : Supabase / Neon / PlanetScale
- **Storage** : S3 / Cloudflare R2 (backups chiffrés)

---

## 📅 Timeline estimée

| Phase | Durée | Priorité |
|-------|-------|----------|
| Migration Next.js complète | 1-2 semaines | 🔴 Critique |
| Conformité LPF (hash + audit) | 1 semaine | 🔴 Critique |
| Export FEC + attestation | 3-5 jours | 🟠 Important |
| Multi-utilisateurs | 1 semaine | 🟡 Moyen |
| Dashboard avancé | 1 semaine | 🟡 Moyen |
| Import bancaire | 1 semaine | 🟢 Nice to have |

**Total MVP conforme** : 3-4 semaines

---

## ✅ Checklist avant mise en production

### Technique
- [ ] Toutes pages migrées Next.js
- [ ] App.tsx supprimé
- [ ] Tests E2E (Playwright)
- [ ] Migration SQLite → PostgreSQL
- [ ] Backup automatisé configuré
- [ ] HTTPS + domaine configuré

### Conformité
- [ ] Hash SHA-256 sur toutes écritures validées
- [ ] Journal d'audit complet
- [ ] Export FEC testé avec Test Compta Démat
- [ ] Attestation de conformité générée
- [ ] Documentation utilisateur rédigée

### Déploiement
- [ ] Frontend Vercel déployé
- [ ] Backend Railway/Render déployé
- [ ] Base PostgreSQL provisionnée
- [ ] Variables d'environnement configurées
- [ ] Monitoring (Sentry + Uptime)

---

## 📚 Documentation à créer

```
docs/
  utilisateur/
    guide-demarrage.md
    saisie-rapide.md
    cloture-exercice.md
    export-fec.md
  developpeur/
    architecture.md
    api.md
    conformite-lpf.md
    deploiement.md
  juridique/
    cgu.md
    rgpd.md
    attestation-conformite.md
```

---

## 🎯 Prochaine action immédiate

**TESTER NEXT.JS** :

```bash
cd "/Users/alainnataf/Dropbox/LOGICIEL COMPTA/comptabilite-france/frontend"
npm run dev:next
```

Ouvrir http://localhost:3000 et vérifier :
1. Page Landing affichée
2. Navigation vers /liste fonctionne
3. Clic sur entreprise → /dashboard/[id] affiche caractéristiques

**Si OK** → Migrer page Entreprises en Next.js
**Si KO** → Debug et corriger

---

*Document créé le 6 novembre 2025*
*Dernière mise à jour : [Date]*
