#!/bin/bash

# Script pour pousser les deux repos auth vers GitHub
# Usage: bash push-auth-repos.sh

set -e  # Arrêter si erreur

BLUE='\033[0;34m'
GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${BLUE}🚀 Push des repos Auth vers GitHub${NC}"
echo ""

# Frontend
echo -e "${BLUE}📦 Frontend (lc-auth-frontend)...${NC}"
cd "/Users/alainnataf/Dropbox/LOGICIEL COMPTA/lc-auth-frontend"

# Vérifier si remote existe déjà
if git remote | grep -q "origin"; then
  echo "  ℹ️  Remote origin existe déjà"
else
  echo "  ➕ Ajout du remote origin"
  git remote add origin https://github.com/alain2907/lc-auth-frontend.git
fi

echo "  📤 Push vers GitHub..."
git push -u origin main

echo -e "${GREEN}  ✅ Frontend poussé !${NC}"
echo ""

# Backend
echo -e "${BLUE}📦 Backend (lc-auth-backend)...${NC}"
cd "/Users/alainnataf/Dropbox/LOGICIEL COMPTA/lc-auth-backend"

# Vérifier si remote existe déjà
if git remote | grep -q "origin"; then
  echo "  ℹ️  Remote origin existe déjà"
else
  echo "  ➕ Ajout du remote origin"
  git remote add origin https://github.com/alain2907/lc-auth-backend.git
fi

echo "  📤 Push vers GitHub..."
git push -u origin main

echo -e "${GREEN}  ✅ Backend poussé !${NC}"
echo ""

# Résumé
echo -e "${GREEN}🎉 Terminé !${NC}"
echo ""
echo "📍 URLs des repos :"
echo "   Frontend: https://github.com/alain2907/lc-auth-frontend"
echo "   Backend:  https://github.com/alain2907/lc-auth-backend"
echo ""
echo "📝 Prochaines étapes :"
echo "   1. Connecter lc-auth-frontend à Vercel"
echo "   2. Connecter lc-auth-backend à Railway"
echo "   3. Configurer les variables d'environnement"
echo ""
