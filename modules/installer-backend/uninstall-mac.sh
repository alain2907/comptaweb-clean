#!/bin/bash

###############################################################################
# Désinstalleur Backend Comptabilité France - macOS
###############################################################################

set -e

INSTALL_DIR="$HOME/Library/Application Support/ComptabiliteFrance"
DATA_DIR="$HOME/Documents/ComptabiliteFrance"
PLIST_FILE="$HOME/Library/LaunchAgents/com.comptabilite.france.backend.plist"
LOGS_DIR="$HOME/Library/Logs/ComptabiliteFrance"

echo "======================================"
echo "Désinstallation Comptabilité France"
echo "======================================"
echo ""

# Arrêter le backend
echo "Arrêt du backend..."
launchctl unload "$PLIST_FILE" 2>/dev/null || true
echo "✓ Backend arrêté"

# Supprimer le LaunchAgent
echo "Suppression du démarrage automatique..."
rm -f "$PLIST_FILE"
echo "✓ Démarrage automatique supprimé"

# Supprimer l'application
echo "Suppression des fichiers d'application..."
rm -rf "$INSTALL_DIR"
echo "✓ Application supprimée"

# Demander si on doit supprimer les données
echo ""
read -p "Voulez-vous aussi supprimer vos données comptables ? (o/N) " -n 1 -r
echo ""
if [[ $REPLY =~ ^[Oo]$ ]]; then
    rm -rf "$DATA_DIR"
    echo "✓ Données supprimées"
else
    echo "→ Données conservées dans : $DATA_DIR"
fi

# Supprimer les logs
rm -rf "$LOGS_DIR"
echo "✓ Logs supprimés"

echo ""
echo "======================================"
echo "✓ Désinstallation terminée"
echo "======================================"
echo ""
