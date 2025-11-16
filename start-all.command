#!/bin/bash

echo "🚀 Démarrage de Comptabilité France (Développement)"
echo "=================================================="
echo ""

# Démarrer le backend en arrière-plan
echo "1️⃣  Démarrage du backend local..."
cd "/Users/alainnataf/Dropbox/LOGICIEL COMPTA/comptabilite-france/backend"
npm run start:dev > /dev/null 2>&1 &
echo "   ✅ Backend démarré sur http://localhost:3001"
echo "   🔗 Connexion au cloud : https://actual-mariya-comptabilite-68bab61c.koyeb.app"
echo ""

# Attendre que le backend soit prêt
sleep 5

# Démarrer le frontend en arrière-plan
echo "2️⃣  Démarrage du frontend Next.js..."
cd "/Users/alainnataf/Dropbox/LOGICIEL COMPTA/comptabilite-france/frontend"
npm run dev > /dev/null 2>&1 &
echo "   ✅ Frontend démarré sur http://localhost:3000"
echo ""

# Attendre un peu puis ouvrir le navigateur
sleep 3
echo "3️⃣  Ouverture du navigateur..."
open http://localhost:3000

echo ""
echo "✅ Application démarrée avec succès !"
echo ""
echo "📊 Services actifs :"
echo "   - Frontend  : http://localhost:3000"
echo "   - Backend   : http://localhost:3001"
echo "   - Cloud API : https://actual-mariya-comptabilite-68bab61c.koyeb.app"
echo ""
