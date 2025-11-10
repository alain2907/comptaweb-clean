# Architecture SaaS avec WebSocket

## 🏗️ Vue d'ensemble

```
[Frontend Vercel]
       ↓ HTTPS REST
[Railway API + Logique Métier]
       ↕️ WebSocket bidirectionnel
[Backend Local - Stockage SQLite]
```

## 📡 Flux de communication

### 1. Frontend → Railway (Commandes)
Le frontend sur Vercel envoie des requêtes HTTP/REST à Railway :
- GET `/api/entreprises` - Lister les entreprises
- POST `/api/ecritures` - Créer une écriture
- GET `/api/balance` - Obtenir la balance

### 2. Railway → Backend Local (Exécution)
Railway exécute la logique métier puis envoie une commande WebSocket au backend local :
```javascript
gateway.sendCommand(clientId, 'getEntreprises', { userId })
gateway.sendCommand(clientId, 'createEcriture', { data })
```

### 3. Backend Local → SQLite (Données)
Le backend local reçoit la commande et effectue l'opération sur SQLite :
- Read data from SQLite
- Write data to SQLite
- Return result

### 4. Backend Local → Railway (Résultat)
Le backend local renvoie le résultat via WebSocket :
```javascript
socket.emit('command:response', {
  commandId: 'cmd-123',
  result: { ... }
})
```

### 5. Railway → Frontend (Réponse)
Railway retourne la réponse HTTP au frontend.

## 🔧 Composants

### Backend Cloud (Railway)
**Fichiers créés :**
- `backend-cloud/src/gateway/gateway.module.ts`
- `backend-cloud/src/gateway/client.gateway.ts`
- `backend-cloud/src/gateway/gateway.service.ts`

**Rôle :**
- Héberger le serveur WebSocket
- Gérer les clients connectés
- Router les commandes vers les bons clients
- Contenir toute la logique métier

**Endpoint WebSocket :**
```
wss://marvelous-joy-production.up.railway.app/client
```

### Backend Local (Client)
**Fichiers créés :**
- `backend/src/websocket-client/websocket-client.module.ts`
- `backend/src/websocket-client/websocket-client.service.ts`

**Variables d'environnement ajoutées** (`.env`) :
```env
CLOUD_API_URL=https://marvelous-joy-production.up.railway.app/api
USER_ID=test-user-1
MACHINE_KEY=test-machine-1
```

**Rôle :**
- Se connecter au serveur Railway au démarrage
- Écouter les commandes du serveur
- Exécuter les opérations sur SQLite
- Renvoyer les résultats

## 🔐 Authentification

Chaque backend local s'authentifie avec :
- `userId` : Identifiant utilisateur unique
- `machineKey` : Clé machine unique (futur : signature HMAC)

```javascript
socket.connect({
  auth: {
    userId: 'user-123',
    machineKey: 'machine-abc'
  }
})
```

## 📝 Protocole de commande

### Structure d'une commande
```typescript
{
  commandId: 'cmd-1731234567890-abc123',  // ID unique
  command: 'getEntreprises',               // Nom de la commande
  params: {                                 // Paramètres
    userId: 'user-123',
    exerciceId: 1
  }
}
```

### Structure d'une réponse
```typescript
{
  commandId: 'cmd-1731234567890-abc123',
  result: {                                // Résultat en cas de succès
    success: true,
    data: [...]
  },
  error: undefined                         // Ou message d'erreur
}
```

## 🚀 Démarrage

### 1. Backend Local (SQLite)
```bash
cd backend
npm run start:dev
```
✅ Se connecte automatiquement à Railway au démarrage

### 2. Backend Cloud (Railway)
```bash
cd backend-cloud
npm run start:dev  # Local
# OU déjà déployé sur Railway en production
```

### 3. Frontend (Vercel)
```bash
cd frontend
npm run dev
```

## 🔄 Prochaines étapes

### Phase suivante : Migration de la logique métier
1. **Identifier la logique à migrer** :
   - Calculs TVA
   - Génération de balance
   - Validation des écritures
   - Génération FEC

2. **Créer les endpoints Railway** :
   - `/api/entreprises` → appelle `gateway.sendCommand()`
   - `/api/ecritures` → appelle `gateway.sendCommand()`
   - etc.

3. **Router les commandes backend local** :
   - `websocket-client.service.ts` : Router vers les bons services
   - Exemple : `getEntreprises` → `entreprisesService.findAll()`

4. **Tester le flux complet** :
   - Frontend → Railway → Backend Local → SQLite
   - Vérifier latence et performance

## 📊 Avantages de cette architecture

✅ **Données 100% locales** : SQLite reste sur le poste client
✅ **Logique centralisée** : Mise à jour facile sur Railway
✅ **Fonctionne derrière NAT/Firewall** : WebSocket sortant
✅ **Scalable** : Railway peut gérer des milliers de clients
✅ **Mode hors-ligne possible** : Cache local + sync différée

## ⚠️ Limitations actuelles

- ❌ Pas de queue de commandes (si déconnecté)
- ❌ Pas de cache de résultats
- ❌ Timeout fixe de 30 secondes
- ❌ Pas de retry automatique

## 🔒 Sécurité à implémenter

- [ ] Signature HMAC des licences (Phase 2.1 de la todolist)
- [ ] Validation JWT pour authentifier les commandes
- [ ] Rate limiting pour éviter les abus
- [ ] Chiffrement AES des données sensibles en transit
- [ ] Logs d'audit des commandes exécutées

---

**Dernière mise à jour** : 2025-11-10
**Status** : ✅ Infrastructure WebSocket opérationnelle
**Prochaine étape** : Migration de la logique métier vers Railway
