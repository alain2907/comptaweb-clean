# Guide de Démarrage du Backend

## Problème des Processus Multiples

Le backend peut parfois avoir plusieurs processus qui tournent en même temps, causant des conflits sur le port 3001 et des connexions WebSocket multiples vers Koyeb.

### Causes

1. **Service launchd actif** : Le service macOS `com.comptabilite.france.backend.dev` démarre automatiquement au login et relance le backend en cas de crash
2. **Processus zombies** : Des processus `nest start` ou `npm start` qui ne se sont pas terminés correctement
3. **Sessions multiples** : Plusieurs tentatives de démarrage manuel qui se sont accumulées

## Solutions

### Option 1 : Utiliser le Script de Démarrage Propre (Recommandé)

```bash
cd backend
./start-clean.sh
```

Ce script :
- ✅ Tue automatiquement tous les processus backend existants
- ✅ Libère le port 3001
- ✅ Vérifie que le port est bien libre
- ✅ Démarre le backend proprement
- ✅ Vérifie que le backend a bien démarré

### Option 2 : Utiliser NPM avec Hook Automatique

```bash
cd backend
npm start
```

Le hook `prestart` dans `package.json` nettoie automatiquement :
```json
"prestart": "pkill -9 -f 'nest start' 2>/dev/null || true; lsof -ti:3001 | xargs kill -9 2>/dev/null || true"
```

### Option 3 : Nettoyage Manuel

Si vous voulez nettoyer manuellement avant de démarrer :

```bash
# Tuer tous les processus backend
pkill -9 -f "nest start"
pkill -9 -f "node.*backend.*dist/main"
lsof -ti:3001 | xargs kill -9

# Attendre 2 secondes
sleep 2

# Vérifier qu'il n'y a plus de processus
ps aux | grep -E "nest|node.*backend" | grep -v grep

# Démarrer le backend
npm start
```

## Service Launchd (Démarrage Automatique)

Le backend est configuré pour démarrer automatiquement au login macOS via launchd.

### Vérifier le Statut

```bash
launchctl list | grep comptabilite
```

Résultat attendu :
```
54983   0   com.comptabilite.france.backend.dev
```

### Arrêter le Service

```bash
launchctl unload ~/Library/LaunchAgents/com.comptabilite.france.backend.dev.plist
```

### Démarrer le Service

```bash
launchctl load ~/Library/LaunchAgents/com.comptabilite.france.backend.dev.plist
```

### Redémarrer le Service (avec Nettoyage)

```bash
# Arrêter
launchctl unload ~/Library/LaunchAgents/com.comptabilite.france.backend.dev.plist

# Tuer les processus restants
pkill -9 -f "nest start"
lsof -ti:3001 | xargs kill -9

# Redémarrer
launchctl load ~/Library/LaunchAgents/com.comptabilite.france.backend.dev.plist
```

### Désactiver le Démarrage Automatique

Si vous ne voulez PAS que le backend démarre automatiquement au login :

```bash
launchctl unload ~/Library/LaunchAgents/com.comptabilite.france.backend.dev.plist
rm ~/Library/LaunchAgents/com.comptabilite.france.backend.dev.plist
```

## Vérification

### Vérifier que le Backend Tourne

```bash
curl http://localhost:3001/api/status
```

Résultat attendu :
```json
{
  "userId": "VHrnSpdt6QMikKdSvMo6XUPOaCw1",
  "hasDatabase": true,
  "configured": true,
  "dbPath": "/Users/alainnataf/Dropbox/LOGICIEL COMPTA/comptabilite-france/backend/data/comptabilite.sqlite"
}
```

### Vérifier la Connexion WebSocket à Koyeb

```bash
curl "https://actual-mariya-comptabilite-68bab61c.koyeb.app/api/proxy/backend/status?userId=VHrnSpdt6QMikKdSvMo6XUPOaCw1"
```

Résultat attendu :
```json
{
  "connected": true,
  "machines": [{
    "machineKey": "dev-machine-key-alain",
    "online": true,
    "userId": "VHrnSpdt6QMikKdSvMo6XUPOaCw1",
    "hasDatabase": true,
    "configured": true,
    "dbPath": "/Users/alainnataf/Dropbox/LOGICIEL COMPTA/comptabilite-france/backend/data/comptabilite.sqlite"
  }]
}
```

### Vérifier qu'il n'y a qu'UN SEUL Processus

```bash
ps aux | grep -E "node.*backend.*dist/main|nest start" | grep -v grep
```

Résultat attendu : **UNE SEULE ligne**
```
alainnataf  12345  0.5  0.3  420127872  48672  ??  S  6:35PM  0:01.37 /opt/homebrew/bin/node /Users/alainnataf/Dropbox/LOGICIEL COMPTA/comptabilite-france/backend/dist/main.js
```

## Logs

### Logs du Service Launchd

```bash
tail -f ~/Library/Logs/ComptabiliteFrance/backend-dev.log
tail -f ~/Library/Logs/ComptabiliteFrance/backend-dev-error.log
```

### Logs du Script de Démarrage

```bash
tail -f backend/backend.log
```

## Troubleshooting

### Erreur "Port 3001 already in use"

```bash
# Voir qui utilise le port
lsof -i:3001

# Tuer le processus
lsof -ti:3001 | xargs kill -9
```

### Erreur "Backend local non connecté" sur Koyeb

1. Vérifier que le backend local tourne : `curl http://localhost:3001/api/status`
2. Redémarrer le backend : `./start-clean.sh`
3. Attendre 10 secondes que la connexion WebSocket s'établisse
4. Vérifier : `curl "https://actual-mariya-comptabilite-68bab61c.koyeb.app/api/proxy/backend/status?userId=VHrnSpdt6QMikKdSvMo6XUPOaCw1"`

### Multiples Processus Backend

```bash
# Compter les processus
ps aux | grep -E "node.*backend|nest start" | grep -v grep | wc -l

# Si > 1, nettoyer
pkill -9 -f "nest start"
pkill -9 -f "node.*backend"
lsof -ti:3001 | xargs kill -9

# Redémarrer proprement
./start-clean.sh
```

## Scripts Utiles

### Alias à Ajouter dans ~/.zshrc ou ~/.bashrc

```bash
# Backend Comptabilité
alias backend-start='cd "/Users/alainnataf/Dropbox/LOGICIEL COMPTA/comptabilite-france/backend" && ./start-clean.sh'
alias backend-stop='pkill -9 -f "nest start"; lsof -ti:3001 | xargs kill -9'
alias backend-status='curl -s http://localhost:3001/api/status | jq'
alias backend-koyeb='curl -s "https://actual-mariya-comptabilite-68bab61c.koyeb.app/api/proxy/backend/status?userId=VHrnSpdt6QMikKdSvMo6XUPOaCw1" | jq'
alias backend-logs='tail -f ~/Library/Logs/ComptabiliteFrance/backend-dev.log'
alias backend-processes='ps aux | grep -E "node.*backend|nest start" | grep -v grep'
```

Après avoir ajouté ces alias, recharger :
```bash
source ~/.zshrc  # ou source ~/.bashrc
```

Utilisation :
```bash
backend-start      # Démarrer avec nettoyage
backend-stop       # Arrêter tous les processus
backend-status     # Vérifier le statut local
backend-koyeb      # Vérifier la connexion Koyeb
backend-logs       # Voir les logs
backend-processes  # Lister les processus backend
```

## Résumé

**Pour démarrer le backend proprement** :
```bash
cd backend
./start-clean.sh
```

**Pour arrêter le backend** :
```bash
pkill -9 -f "nest start"
lsof -ti:3001 | xargs kill -9
```

**Pour vérifier que tout va bien** :
```bash
# Un seul processus
ps aux | grep -E "node.*backend|nest start" | grep -v grep | wc -l
# Résultat attendu: 1

# Backend répond
curl http://localhost:3001/api/status

# Connecté à Koyeb
curl "https://actual-mariya-comptabilite-68bab61c.koyeb.app/api/proxy/backend/status?userId=VHrnSpdt6QMikKdSvMo6XUPOaCw1"
```
