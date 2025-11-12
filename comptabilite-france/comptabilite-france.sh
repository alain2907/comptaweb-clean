#!/bin/bash

# ========================================
# Script de gestion - Comptabilité France
# Commandes : start, stop, restart, status, logs
# ========================================

# Couleurs
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Variables
APP_NAME="ComptabiliteFrance"
DATA_DIR="$HOME/Documents/$APP_NAME"
LAUNCHAGENT_PLIST="$HOME/Library/LaunchAgents/com.comptabilite.france.backend.plist"
LOG_FILE="$DATA_DIR/logs/backend.log"
ERROR_LOG_FILE="$DATA_DIR/logs/backend-error.log"

# Fonction d'aide
show_help() {
    echo "Usage: $(basename $0) [command]"
    echo ""
    echo "Commandes disponibles:"
    echo "  start     - Démarrer le backend local"
    echo "  stop      - Arrêter le backend local"
    echo "  restart   - Redémarrer le backend local"
    echo "  status    - Afficher le statut du backend"
    echo "  logs      - Afficher les logs en temps réel"
    echo "  errors    - Afficher les logs d'erreur"
    echo "  test      - Tester la connexion au backend"
    echo ""
}

# Fonction pour vérifier si le service est chargé
is_service_loaded() {
    launchctl list | grep -q "com.comptabilite.france.backend"
}

# Fonction pour vérifier si le backend répond
is_backend_running() {
    curl -s http://localhost:3001/api > /dev/null 2>&1
}

# Commande start
cmd_start() {
    echo -e "${BLUE}🚀 Démarrage du backend local...${NC}"

    if [ ! -f "$LAUNCHAGENT_PLIST" ]; then
        echo -e "${RED}❌ Service non installé${NC}"
        echo "Lancez install-mac.sh pour installer le service"
        exit 1
    fi

    if is_service_loaded; then
        echo -e "${YELLOW}⚠️  Le service est déjà démarré${NC}"
        if is_backend_running; then
            echo -e "${GREEN}✅ Backend opérationnel sur http://localhost:3001${NC}"
        else
            echo -e "${YELLOW}⏳ Backend en cours de démarrage...${NC}"
        fi
        exit 0
    fi

    launchctl load "$LAUNCHAGENT_PLIST"
    sleep 2

    if is_backend_running; then
        echo -e "${GREEN}✅ Backend démarré avec succès !${NC}"
        echo "   URL: http://localhost:3001"
    else
        echo -e "${YELLOW}⏳ Backend en cours de démarrage...${NC}"
        echo "   Vérifiez les logs: $(basename $0) logs"
    fi
}

# Commande stop
cmd_stop() {
    echo -e "${BLUE}⏹️  Arrêt du backend local...${NC}"

    if ! is_service_loaded; then
        echo -e "${YELLOW}⚠️  Le service n'est pas démarré${NC}"
        exit 0
    fi

    launchctl unload "$LAUNCHAGENT_PLIST"
    sleep 1

    if ! is_service_loaded; then
        echo -e "${GREEN}✅ Backend arrêté${NC}"
    else
        echo -e "${RED}❌ Erreur lors de l'arrêt${NC}"
        exit 1
    fi
}

# Commande restart
cmd_restart() {
    echo -e "${BLUE}🔄 Redémarrage du backend local...${NC}"
    cmd_stop
    sleep 1
    cmd_start
}

# Commande status
cmd_status() {
    echo "======================================"
    echo "Statut - Comptabilité France Backend"
    echo "======================================"
    echo ""

    # Vérifier si le service est chargé
    if is_service_loaded; then
        echo -e "Service LaunchAgent: ${GREEN}✅ Chargé${NC}"
    else
        echo -e "Service LaunchAgent: ${RED}❌ Non chargé${NC}"
        echo ""
        echo "Lancez: $(basename $0) start"
        exit 0
    fi

    # Vérifier si le backend répond
    if is_backend_running; then
        echo -e "Backend HTTP:        ${GREEN}✅ Opérationnel${NC}"
        echo ""
        echo "URL: http://localhost:3001"

        # Tester la connexion WebSocket
        WS_STATUS=$(curl -s http://localhost:3001/api 2>/dev/null || echo "error")
        if [ "$WS_STATUS" != "error" ]; then
            echo -e "API:                 ${GREEN}✅ Accessible${NC}"
        fi
    else
        echo -e "Backend HTTP:        ${RED}❌ Hors ligne${NC}"
        echo ""
        echo "Le service est chargé mais ne répond pas."
        echo "Vérifiez les logs: $(basename $0) errors"
    fi

    echo ""
    echo "Fichiers:"
    echo "  - Données: $DATA_DIR/data/"
    echo "  - Logs: $DATA_DIR/logs/"
}

# Commande logs
cmd_logs() {
    if [ ! -f "$LOG_FILE" ]; then
        echo -e "${YELLOW}⚠️  Aucun log trouvé${NC}"
        exit 0
    fi

    echo -e "${BLUE}📋 Logs en temps réel (Ctrl+C pour quitter)${NC}"
    echo ""
    tail -f "$LOG_FILE"
}

# Commande errors
cmd_errors() {
    if [ ! -f "$ERROR_LOG_FILE" ]; then
        echo -e "${GREEN}✅ Aucune erreur${NC}"
        exit 0
    fi

    echo -e "${BLUE}📋 Logs d'erreur (20 dernières lignes)${NC}"
    echo ""
    tail -20 "$ERROR_LOG_FILE"
}

# Commande test
cmd_test() {
    echo -e "${BLUE}🧪 Test de connexion au backend...${NC}"
    echo ""

    if ! is_backend_running; then
        echo -e "${RED}❌ Backend inaccessible${NC}"
        echo "URL testée: http://localhost:3001/api"
        exit 1
    fi

    echo -e "${GREEN}✅ Backend opérationnel${NC}"
    echo ""
    echo "Réponse du serveur:"
    curl -s http://localhost:3001/api | python3 -m json.tool 2>/dev/null || curl -s http://localhost:3001/api
    echo ""
}

# Traitement de la commande
case "$1" in
    start)
        cmd_start
        ;;
    stop)
        cmd_stop
        ;;
    restart)
        cmd_restart
        ;;
    status)
        cmd_status
        ;;
    logs)
        cmd_logs
        ;;
    errors)
        cmd_errors
        ;;
    test)
        cmd_test
        ;;
    ""|-h|--help|help)
        show_help
        ;;
    *)
        echo -e "${RED}❌ Commande inconnue: $1${NC}"
        echo ""
        show_help
        exit 1
        ;;
esac
