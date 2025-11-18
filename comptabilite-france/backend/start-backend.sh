#!/bin/bash

# Nettoyer les anciens processus
pkill -9 -f "node.*backend.*dist/main" 2>/dev/null
lsof -ti:3001 | xargs kill -9 2>/dev/null

# Attendre 1 seconde
sleep 1

# Démarrer le backend
cd "/Users/alainnataf/Dropbox/LOGICIEL COMPTA/comptabilite-france/backend"
exec /opt/homebrew/bin/node dist/main.js
