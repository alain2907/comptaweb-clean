#!/bin/bash

# Script de démarrage automatique du backend Comptabilité France
# Ce fichier peut être double-cliqué ou ajouté aux "Ouverture" de macOS

# Nettoyer les anciens processus
pkill -9 -f "node.*backend.*dist/main" 2>/dev/null
pkill -9 -f "nest start" 2>/dev/null
lsof -ti:3001 | xargs kill -9 2>/dev/null

# Attendre un peu
sleep 2

# Aller dans le dossier backend
cd "/Users/alainnataf/Dropbox/LOGICIEL COMPTA/comptabilite-france/backend" || exit 1

# Démarrer le backend
npm start

# Garder le terminal ouvert
echo ""
echo "✅ Backend Comptabilité France démarré"
echo "⚠️  Ne fermez pas cette fenêtre"
echo ""
exec bash
