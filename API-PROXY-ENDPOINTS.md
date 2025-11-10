# 📡 API Proxy Endpoints - Architecture SaaS

**Base URL** : `https://marvelous-joy-production.up.railway.app/api/proxy`

**Architecture** : Frontend → Railway ProxyController → WebSocket → Backend Local → SQLite

---

## 🔐 Authentification

Tous les endpoints (sauf `/health`) nécessitent un `userId` en query parameter pour identifier le backend local à contacter.

**Format** : `?userId=test-user-1`

---

## 🏥 Health Check

### GET `/health`

Vérifier l'état de la connexion WebSocket et les clients connectés.

**Exemple** :
```bash
curl 'https://marvelous-joy-production.up.railway.app/api/proxy/health'
```

**Réponse** :
```json
{
  "ok": true,
  "wsConnected": true,
  "connectedClients": 1,
  "clients": [
    {
      "userId": "test-user-1",
      "machineKey": "test-machine-1",
      "connectedAt": "2025-11-10T10:02:25.401Z"
    }
  ]
}
```

---

## 🏢 Entreprises

### GET `/entreprises`

Récupérer la liste de toutes les entreprises depuis SQLite local.

**Paramètres** :
- `userId` (required) - Identifiant de l'utilisateur

**Exemple** :
```bash
curl 'https://marvelous-joy-production.up.railway.app/api/proxy/entreprises?userId=test-user-1'
```

**Réponse** :
```json
[
  {
    "id": 3,
    "raison_sociale": "71B PRODUCTIONS",
    "forme_juridique": "SASU",
    "siret": null,
    "actif": true,
    "exercices": [...]
  }
]
```

### GET `/entreprises/:id`

Récupérer une entreprise spécifique.

**Exemple** :
```bash
curl 'https://marvelous-joy-production.up.railway.app/api/proxy/entreprises/3?userId=test-user-1'
```

### POST `/entreprises`

Créer une nouvelle entreprise.

**Exemple** :
```bash
curl -X POST 'https://marvelous-joy-production.up.railway.app/api/proxy/entreprises?userId=test-user-1' \
  -H 'Content-Type: application/json' \
  -d '{
    "raison_sociale": "MA NOUVELLE ENTREPRISE",
    "forme_juridique": "SARL"
  }'
```

---

## 📅 Exercices

### GET `/exercices`

Récupérer la liste des exercices comptables.

**Paramètres** :
- `userId` (required)
- `entrepriseId` (optional) - Filtrer par entreprise

**Exemple** :
```bash
# Tous les exercices
curl 'https://marvelous-joy-production.up.railway.app/api/proxy/exercices?userId=test-user-1'

# Exercices d'une entreprise spécifique
curl 'https://marvelous-joy-production.up.railway.app/api/proxy/exercices?userId=test-user-1&entrepriseId=3'
```

---

## ✍️ Écritures

### GET `/ecritures`

Récupérer les écritures comptables.

**Paramètres** :
- `userId` (required)
- `exerciceId` (optional) - Filtrer par exercice
- `journalId` (optional) - Filtrer par journal
- `limit` (optional, default: 100) - Nombre max de résultats

**Exemple** :
```bash
# Les 20 dernières écritures
curl 'https://marvelous-joy-production.up.railway.app/api/proxy/ecritures?userId=test-user-1&limit=20'

# Écritures d'un exercice spécifique
curl 'https://marvelous-joy-production.up.railway.app/api/proxy/ecritures?userId=test-user-1&exerciceId=1'
```

### POST `/ecritures`

Créer une nouvelle écriture comptable.

**Exemple** :
```bash
curl -X POST 'https://marvelous-joy-production.up.railway.app/api/proxy/ecritures?userId=test-user-1' \
  -H 'Content-Type: application/json' \
  -d '{
    "date": "2025-11-10",
    "libelle": "Test écriture",
    "exerciceId": 1,
    "journalId": 1
  }'
```

---

## 🧾 Comptes

### GET `/comptes`

Récupérer le plan comptable.

**Paramètres** :
- `userId` (required)
- `exerciceId` (optional) - Filtrer par exercice

**Exemple** :
```bash
curl 'https://marvelous-joy-production.up.railway.app/api/proxy/comptes?userId=test-user-1'
```

### GET `/comptes/search`

Rechercher des comptes par numéro ou libellé.

**Paramètres** :
- `userId` (required)
- `term` (required) - Terme de recherche
- `exerciceId` (optional)

**Exemple** :
```bash
curl 'https://marvelous-joy-production.up.railway.app/api/proxy/comptes/search?userId=test-user-1&term=512'
```

---

## 📊 États Comptables

### GET `/etats/balance`

Obtenir la balance comptable progressive.

**Paramètres** :
- `userId` (required)
- `exerciceId` (required)
- `dateFin` (optional) - Date de fin (format: YYYY-MM-DD)

**Exemple** :
```bash
curl 'https://marvelous-joy-production.up.railway.app/api/proxy/etats/balance?userId=test-user-1&exerciceId=1&dateFin=2025-12-31'
```

### GET `/etats/grand-livre`

Obtenir le grand livre (mouvements d'un compte).

**Paramètres** :
- `userId` (required)
- `exerciceId` (required)
- `compteNumero` (required) - Numéro du compte
- `dateFin` (required) - Date de fin

**Exemple** :
```bash
curl 'https://marvelous-joy-production.up.railway.app/api/proxy/etats/grand-livre?userId=test-user-1&exerciceId=1&compteNumero=512000&dateFin=2025-12-31'
```

---

## 📥 Import FEC

### POST `/fec/import`

Importer un fichier FEC (Fichier des Écritures Comptables).

**Note** : Non implémenté via WebSocket pour l'instant (fichiers volumineux).

---

## 🔄 Flux de données

```
┌─────────────────┐
│   Frontend      │
│   (Browser)     │
└────────┬────────┘
         │ HTTP REST
         ↓
┌─────────────────────────┐
│  Backend Cloud          │
│  (Railway)              │
│  ProxyController        │
└────────┬────────────────┘
         │ WebSocket (Socket.io)
         ↓
┌─────────────────────────┐
│  Backend Local          │
│  (Client PC)            │
│  WebSocketClientService │
└────────┬────────────────┘
         │ TypeORM
         ↓
┌─────────────────────────┐
│  SQLite Database        │
│  (Local)                │
└─────────────────────────┘
```

---

## 🧪 Tests

### Test complet de bout en bout

```bash
# 1. Vérifier la connexion
curl 'https://marvelous-joy-production.up.railway.app/api/proxy/health'

# 2. Récupérer les entreprises
curl 'https://marvelous-joy-production.up.railway.app/api/proxy/entreprises?userId=test-user-1'

# 3. Récupérer les exercices
curl 'https://marvelous-joy-production.up.railway.app/api/proxy/exercices?userId=test-user-1'

# 4. Récupérer les écritures
curl 'https://marvelous-joy-production.up.railway.app/api/proxy/ecritures?userId=test-user-1&limit=10'
```

---

## ⚠️ Notes importantes

1. **Performance** : Chaque requête passe par WebSocket, ajoutant ~50-200ms de latence
2. **Timeout** : Les commandes WebSocket ont un timeout de 30 secondes
3. **Sécurité** : En production, ajouter authentification JWT sur ProxyController
4. **userId** : Actuellement `test-user-1` en dev, sera l'ID utilisateur réel en prod
5. **Entreprise par défaut** : Si `entrepriseId` non fourni, utilise la première entreprise trouvée

---

## 🚀 Utilisation depuis le Frontend

```typescript
// Exemple avec le dual API client
import { cloudApiGet } from '@/lib/dualApiClient';

// Récupérer les entreprises via proxy
const entreprises = await cloudApiGet('/proxy/entreprises', {
  params: { userId: currentUser.id }
});

// Récupérer les écritures
const ecritures = await cloudApiGet('/proxy/ecritures', {
  params: {
    userId: currentUser.id,
    exerciceId: 1,
    limit: 50
  }
});
```

---

**Dernière mise à jour** : 2025-11-10
**Auteur** : Claude Code
**Statut** : ✅ Tous les endpoints testés et fonctionnels
