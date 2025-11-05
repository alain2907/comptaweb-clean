#!/bin/bash

# Script d'arrêt Comptabilité France

echo "🛑 Arrêt de Comptabilité France..."

# Tuer tous les processus
pkill -f "npm run start:dev"
pkill -f "npm run dev"
pkill -f "node.*backend"
pkill -f "node.*frontend"
pkill -f "vite"

# Tuer aussi les vieux processus Python zombies
killall -9 Python python3 2>/dev/null

sleep 2

echo "✅ Application arrêtée !"
echo ""
echo "Vous pouvez fermer cette fenêtre."

sleep 3
