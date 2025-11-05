#!/bin/bash

# Script de lancement Comptabilité France
# Double-cliquez sur ce fichier pour lancer l'application

echo "🚀 Démarrage de Comptabilité France..."

# Aller dans le dossier du projet
cd "$(dirname "$0")"

# Tuer les anciens processus
echo "🧹 Nettoyage des anciens processus..."
killall -9 Python python3 2>/dev/null
pkill -f "npm run start:dev" 2>/dev/null
pkill -f "npm run dev" 2>/dev/null
sleep 2

# Créer le dossier de logs
mkdir -p logs

# Lancer le backend
echo "📦 Lancement du backend..."
cd backend
npm run start:dev > ../logs/backend.log 2>&1 &
BACKEND_PID=$!
cd ..

# Attendre que le backend démarre
echo "⏳ Attente du backend (10 secondes)..."
sleep 10

# Lancer le frontend
echo "🎨 Lancement du frontend..."
cd frontend
npm run dev > ../logs/frontend.log 2>&1 &
FRONTEND_PID=$!
cd ..

# Attendre que le frontend démarre
echo "⏳ Attente du frontend (5 secondes)..."
sleep 5

# Ouvrir le navigateur
echo "🌐 Ouverture du navigateur..."
open http://localhost:5173

echo ""
echo "✅ Application lancée !"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "📊 Backend:  http://localhost:3001"
echo "🌐 Frontend: http://localhost:5173"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📝 Logs disponibles dans le dossier 'logs/'"
echo ""
echo "Pour arrêter l'application :"
echo "  - Fermez cette fenêtre Terminal"
echo "  - Ou appuyez sur Ctrl+C"
echo ""

# Attendre que l'utilisateur ferme la fenêtre
echo "Appuyez sur Ctrl+C pour arrêter l'application..."
wait
