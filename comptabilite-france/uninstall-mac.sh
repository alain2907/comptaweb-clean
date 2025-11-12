#!/bin/bash

# ========================================
# Script de désinstallation - Comptabilité France
# macOS LaunchAgent
# ========================================

set -e  # Arrêter en cas d'erreur

echo "🗑️  Désinstallation de Comptabilité France - Backend Local"
echo "=========================================================="

# Couleurs
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Variables
APP_NAME="ComptabiliteFrance"
INSTALL_DIR="$HOME/Library/Application Support/$APP_NAME"
DATA_DIR="$HOME/Documents/$APP_NAME"
LAUNCHAGENT_PLIST="$HOME/Library/LaunchAgents/com.comptabilite.france.backend.plist"

# Confirmation
echo ""
echo -e "${YELLOW}⚠️  ATTENTION : Cette opération va :${NC}"
echo "   1. Arrêter le service backend local"
echo "   2. Supprimer les fichiers d'installation"
echo ""
echo -e "${RED}Les données dans $DATA_DIR seront CONSERVÉES${NC}"
echo "(Base de données, logs, backups)"
echo ""
read -p "Continuer ? (o/N) " -n 1 -r
echo ""

if [[ ! $REPLY =~ ^[Oo]$ ]]; then
    echo "Annulé."
    exit 0
fi

# Arrêter le service
echo ""
echo "⏹️  Arrêt du service..."
if [ -f "$LAUNCHAGENT_PLIST" ]; then
    launchctl unload "$LAUNCHAGENT_PLIST" 2>/dev/null || true
    echo -e "${GREEN}✅ Service arrêté${NC}"
else
    echo -e "${YELLOW}⚠️  Aucun service trouvé${NC}"
fi

# Supprimer le LaunchAgent
echo ""
echo "🗑️  Suppression du LaunchAgent..."
if [ -f "$LAUNCHAGENT_PLIST" ]; then
    rm "$LAUNCHAGENT_PLIST"
    echo -e "${GREEN}✅ LaunchAgent supprimé${NC}"
fi

# Supprimer les fichiers d'installation
echo ""
echo "🗑️  Suppression des fichiers d'installation..."
if [ -d "$INSTALL_DIR" ]; then
    rm -rf "$INSTALL_DIR"
    echo -e "${GREEN}✅ Fichiers d'installation supprimés${NC}"
fi

# Proposition de supprimer les données
echo ""
echo "========================================================"
echo -e "${GREEN}✅ Désinstallation terminée !${NC}"
echo "========================================================"
echo ""
echo "📁 Vos données sont conservées dans :"
echo "   $DATA_DIR"
echo ""
read -p "Voulez-vous SUPPRIMER les données ? (o/N) " -n 1 -r
echo ""

if [[ $REPLY =~ ^[Oo]$ ]]; then
    echo ""
    echo "🗑️  Suppression des données..."
    if [ -d "$DATA_DIR" ]; then
        rm -rf "$DATA_DIR"
        echo -e "${GREEN}✅ Données supprimées${NC}"
    fi
else
    echo ""
    echo "📦 Les données sont conservées dans :"
    echo "   $DATA_DIR"
fi

echo ""
echo "✨ Désinstallation complète."
echo ""
