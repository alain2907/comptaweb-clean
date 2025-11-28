#!/bin/bash

###############################################################################
# Script de réparation Comptabilité France
# Redémarre le backend sans rien supprimer
###############################################################################

LOG_FILE="$HOME/Library/Logs/ComptabiliteFrance/repair.log"
mkdir -p "$(dirname "$LOG_FILE")"

echo "=========================================" | tee "$LOG_FILE"
echo "Réparation Comptabilité France" | tee -a "$LOG_FILE"
echo "=========================================" | tee -a "$LOG_FILE"
echo "" | tee -a "$LOG_FILE"

# Arrêter le service existant
echo "⏸️  Arrêt du service..." | tee -a "$LOG_FILE"
launchctl unload "$HOME/Library/LaunchAgents/com.comptabilite.france.backend.plist" 2>/dev/null || true

# Attendre 2 secondes
sleep 2

# Relancer le service
echo "🔄 Redémarrage du service..." | tee -a "$LOG_FILE"
launchctl load "$HOME/Library/LaunchAgents/com.comptabilite.france.backend.plist"

# Attendre que le backend démarre
echo "⏳ Attente du démarrage du backend..." | tee -a "$LOG_FILE"
sleep 3

# Vérifier que le backend fonctionne
echo "" | tee -a "$LOG_FILE"
echo "🔍 Vérification..." | tee -a "$LOG_FILE"

if curl -s http://localhost:3001 > /dev/null 2>&1; then
    echo "" | tee -a "$LOG_FILE"
    echo "=========================================" | tee -a "$LOG_FILE"
    echo "✅ Backend réparé avec succès !" | tee -a "$LOG_FILE"
    echo "=========================================" | tee -a "$LOG_FILE"
    echo "" | tee -a "$LOG_FILE"
    echo "Le backend répond maintenant sur http://localhost:3001" | tee -a "$LOG_FILE"
    echo "" | tee -a "$LOG_FILE"

    # Afficher une notification
    osascript -e 'display notification "Le backend a été réparé et redémarré avec succès" with title "✅ Comptabilité France"' 2>/dev/null || true
else
    echo "" | tee -a "$LOG_FILE"
    echo "=========================================" | tee -a "$LOG_FILE"
    echo "❌ Le backend ne répond toujours pas" | tee -a "$LOG_FILE"
    echo "=========================================" | tee -a "$LOG_FILE"
    echo "" | tee -a "$LOG_FILE"
    echo "Veuillez réinstaller complètement :" | tee -a "$LOG_FILE"
    echo "👉 https://gestion3008.vercel.app/installation" | tee -a "$LOG_FILE"
    echo "" | tee -a "$LOG_FILE"

    # Afficher une notification d'erreur
    osascript -e 'display notification "Le backend ne répond toujours pas. Veuillez réinstaller." with title "❌ Comptabilité France"' 2>/dev/null || true
fi

echo "Appuyez sur Entrée pour fermer..."
read
