#!/bin/bash

# Script de nettoyage pour Comptabilité France
# Usage: ./reset_compta.sh

echo "🧹 Nettoyage des processus en cours..."

# Tuer tous les processus node/npm liés au projet
killall -9 node npm 2>/dev/null

# Tuer spécifiquement les processus liés au projet
pkill -9 -f '(node|npm).*(vite|ts-node|nodemon|nest)' 2>/dev/null
pkill -9 -f 'comptabilite-france' 2>/dev/null

# Libérer les ports 3001 (backend) et 5173 (frontend)
lsof -ti:3001 | xargs kill -9 2>/dev/null
lsof -ti:5173 | xargs kill -9 2>/dev/null

sleep 2

# Vérifier que les ports sont libres
if lsof -ti:3001,5173 > /dev/null 2>&1; then
    echo "❌ Attention : certains ports sont encore occupés"
    lsof -i:3001,5173
    exit 1
else
    echo "✅ Ports 3001 et 5173 libérés"
fi

# Afficher les processus node restants (pour debug)
REMAINING=$(ps aux | egrep 'node|npm|vite|ts-node|nest|nodemon' | egrep -v 'egrep|reset_compta' | wc -l)
if [ $REMAINING -gt 0 ]; then
    echo "⚠️  Il reste $REMAINING processus node actifs"
    ps aux | egrep 'node|npm|vite|ts-node|nest|nodemon' | egrep -v 'egrep|reset_compta'
else
    echo "✅ Aucun processus node actif"
fi

echo ""
echo "📋 Vous pouvez maintenant lancer :"
echo "   Terminal 1: cd backend && npm run start:dev"
echo "   Terminal 2: cd frontend && npm run dev"
echo ""
echo "Ou avec PM2:"
echo "   pm2 start ecosystem.config.js"
