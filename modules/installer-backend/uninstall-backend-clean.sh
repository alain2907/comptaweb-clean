#!/usr/bin/env bash
set -euo pipefail

APP_NAME="ComptabiliteFrance"
APP_DIR="$HOME/Library/Application Support/$APP_NAME"
LOG_DIR="$HOME/Library/Logs/$APP_NAME"
PLIST="$HOME/Library/LaunchAgents/com.comptabilite.france.backend.plist"

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "🗑️  Désinstallation Comptabilité France"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# 1. Arrêter le service
echo "➡️  Arrêt du service..."
launchctl bootout "gui/$(id -u)" com.comptabilite.france.backend 2>/dev/null || true
echo "✅ Service arrêté"
echo ""

# 2. Supprimer le LaunchAgent
echo "➡️  Suppression du service de démarrage automatique..."
rm -f "$PLIST"
echo "✅ Service supprimé"
echo ""

# 3. Supprimer l'application
echo "➡️  Suppression des fichiers d'application..."
if [ -d "$APP_DIR" ]; then
  rm -rf "$APP_DIR"
  echo "✅ Application supprimée : $APP_DIR"
else
  echo "⚠️  Dossier déjà supprimé : $APP_DIR"
fi
echo ""

# 4. Demander pour les logs
echo "Voulez-vous aussi supprimer les logs ? (y/N)"
read -r RESPONSE
if [[ "$RESPONSE" =~ ^[Yy]$ ]]; then
  rm -rf "$LOG_DIR"
  echo "✅ Logs supprimés : $LOG_DIR"
else
  echo "ℹ️  Logs conservés : $LOG_DIR"
fi
echo ""

# 5. Vérifier que le port est libre
echo "➡️  Vérification du port 3001..."
if lsof -i :3001 > /dev/null 2>&1; then
  echo "⚠️  Un processus utilise encore le port 3001"
  echo "   Exécutez : lsof -ti:3001 | xargs kill -9"
else
  echo "✅ Port 3001 libre"
fi
echo ""

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✅ Désinstallation terminée"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
