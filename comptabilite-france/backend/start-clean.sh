#!/bin/bash

# Script de démarrage propre du backend
# Tue tous les processus backend existants avant de redémarrer

echo "🧹 Nettoyage des processus backend existants..."

# Tuer tous les processus nest et backend
pkill -9 -f "nest start" 2>/dev/null
pkill -9 -f "node.*backend.*dist/main" 2>/dev/null
pkill -9 -f "npm.*start.*backend" 2>/dev/null

# Libérer le port 3001
lsof -ti:3001 | xargs kill -9 2>/dev/null

# Attendre que les processus se terminent
sleep 2

# Vérifier que le port est libre
if lsof -i:3001 > /dev/null 2>&1; then
  echo "❌ Erreur: Le port 3001 est toujours occupé"
  lsof -i:3001
  exit 1
fi

echo "✅ Nettoyage terminé"
echo "🚀 Démarrage du backend..."

# Démarrer le backend
npm start

# Vérifier que le backend a démarré
sleep 5
if curl -s http://localhost:3001/api/status > /dev/null; then
  echo "✅ Backend démarré avec succès sur http://localhost:3001"
else
  echo "❌ Erreur: Le backend n'a pas démarré correctement"
  exit 1
fi
