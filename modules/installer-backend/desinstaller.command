#!/bin/bash

###############################################################################
# Désinstalleur Backend Comptabilité France - macOS
# Double-cliquez sur ce fichier pour désinstaller
###############################################################################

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
echo ""

# Supprimer le LaunchAgent
echo "Suppression du démarrage automatique..."
rm -f "$PLIST_FILE"
echo "✓ Démarrage automatique supprimé"
echo ""

# Supprimer l'application
echo "Suppression des fichiers d'application..."
rm -rf "$INSTALL_DIR"
echo "✓ Application supprimée"
echo ""

# Supprimer les données (sans demander pour simplifier)
echo "Suppression des données..."
rm -rf "$DATA_DIR"
echo "✓ Données supprimées"
echo ""

# Supprimer les logs
echo "Suppression des logs..."
rm -rf "$LOGS_DIR"
echo "✓ Logs supprimés"
echo ""

echo "======================================"
echo "✓ Désinstallation terminée"
echo "======================================"
echo ""
echo "Vous pouvez fermer cette fenêtre."
echo ""

# Garder la fenêtre ouverte
read -p "Appuyez sur Entrée pour fermer..."
