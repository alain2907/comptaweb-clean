#!/bin/bash

# ========================================
# Script d'installation - Comptabilité France
# macOS LaunchAgent
# ========================================

set -e  # Arrêter en cas d'erreur

echo "📦 Installation de Comptabilité France - Backend Local"
echo "========================================================"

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
LOG_FILE="$DATA_DIR/logs/install.log"

# Créer les dossiers nécessaires
echo ""
echo "📁 Création des dossiers..."
mkdir -p "$INSTALL_DIR"
mkdir -p "$DATA_DIR/data"
mkdir -p "$DATA_DIR/logs"
mkdir -p "$DATA_DIR/backups"
mkdir -p "$HOME/Library/LaunchAgents"

# Vérifier Node.js
echo ""
echo "🔍 Vérification de Node.js..."
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js n'est pas installé${NC}"
    echo ""
    echo "Veuillez installer Node.js >= 18 depuis https://nodejs.org"
    exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo -e "${RED}❌ Node.js version >= 18 requise (version actuelle: $NODE_VERSION)${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Node.js $(node -v) détecté${NC}"

# Demander les informations de configuration
echo ""
echo "🔧 Configuration du backend local"
echo "--------------------------------"

read -p "URL du serveur cloud [https://marvelous-joy-production.up.railway.app/api]: " CLOUD_URL
CLOUD_URL=${CLOUD_URL:-https://marvelous-joy-production.up.railway.app/api}

read -p "User ID (Firebase UID): " USER_ID
if [ -z "$USER_ID" ]; then
    echo -e "${YELLOW}⚠️  Aucun User ID fourni, utilisation de 'test-user-1'${NC}"
    USER_ID="test-user-1"
fi

read -p "Machine Key [$(hostname)]: " MACHINE_KEY
MACHINE_KEY=${MACHINE_KEY:-$(hostname)}

# Compiler le backend
echo ""
echo "🔨 Compilation du backend..."
cd "$(dirname "$0")/backend"

if [ ! -d "node_modules" ]; then
    echo "📦 Installation des dépendances..."
    npm install
fi

echo "🏗️  Build du backend..."
npm run build

# Copier les fichiers dans le dossier d'installation
echo ""
echo "📂 Copie des fichiers..."
cp -R dist "$INSTALL_DIR/"
cp -R node_modules "$INSTALL_DIR/"
cp package.json "$INSTALL_DIR/"

# Créer le fichier .env
echo ""
echo "⚙️  Création du fichier de configuration..."
cat > "$INSTALL_DIR/.env" <<EOF
# Configuration Comptabilité France Backend Local
NODE_ENV=production
PORT=3001

# Base de données SQLite
DB_PATH=$DATA_DIR/data/comptabilite.sqlite

# Connexion au serveur cloud
CLOUD_API_URL=$CLOUD_URL
USER_ID=$USER_ID
MACHINE_KEY=$MACHINE_KEY

# Logs
LOG_DIR=$DATA_DIR/logs
EOF

# Créer le LaunchAgent plist
echo ""
echo "🚀 Création du service macOS (LaunchAgent)..."

cat > "$LAUNCHAGENT_PLIST" <<EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>Label</key>
    <string>com.comptabilite.france.backend</string>

    <key>ProgramArguments</key>
    <array>
        <string>$(which node)</string>
        <string>$INSTALL_DIR/dist/main.js</string>
    </array>

    <key>WorkingDirectory</key>
    <string>$INSTALL_DIR</string>

    <key>EnvironmentVariables</key>
    <dict>
        <key>NODE_ENV</key>
        <string>production</string>
        <key>PORT</key>
        <string>3001</string>
        <key>DB_PATH</key>
        <string>$DATA_DIR/data/comptabilite.sqlite</string>
        <key>CLOUD_API_URL</key>
        <string>$CLOUD_URL</string>
        <key>USER_ID</key>
        <string>$USER_ID</string>
        <key>MACHINE_KEY</key>
        <string>$MACHINE_KEY</string>
    </dict>

    <key>RunAtLoad</key>
    <true/>

    <key>KeepAlive</key>
    <true/>

    <key>StandardOutPath</key>
    <string>$DATA_DIR/logs/backend.log</string>

    <key>StandardErrorPath</key>
    <string>$DATA_DIR/logs/backend-error.log</string>

    <key>ThrottleInterval</key>
    <integer>10</integer>
</dict>
</plist>
EOF

# Charger le LaunchAgent
echo ""
echo "✨ Démarrage du service..."
launchctl unload "$LAUNCHAGENT_PLIST" 2>/dev/null || true
launchctl load "$LAUNCHAGENT_PLIST"

# Attendre que le service démarre
echo ""
echo "⏳ Attente du démarrage du service..."
sleep 3

# Vérifier que le service tourne
if curl -s http://localhost:3001/api > /dev/null; then
    echo -e "${GREEN}✅ Service démarré avec succès !${NC}"
else
    echo -e "${YELLOW}⚠️  Le service démarre, cela peut prendre quelques secondes...${NC}"
fi

# Résumé
echo ""
echo "========================================================"
echo -e "${GREEN}✅ Installation terminée !${NC}"
echo "========================================================"
echo ""
echo "📍 Emplacements :"
echo "   - Installation : $INSTALL_DIR"
echo "   - Données : $DATA_DIR/data/"
echo "   - Logs : $DATA_DIR/logs/"
echo "   - Backups : $DATA_DIR/backups/"
echo ""
echo "🔧 Commandes utiles :"
echo "   - Démarrer : launchctl load $LAUNCHAGENT_PLIST"
echo "   - Arrêter : launchctl unload $LAUNCHAGENT_PLIST"
echo "   - Voir logs : tail -f $DATA_DIR/logs/backend.log"
echo "   - Statut : curl http://localhost:3001/api"
echo ""
echo "🌐 Backend local : http://localhost:3001"
echo ""
echo "Vous pouvez maintenant vous connecter à l'application web !"
echo ""

# Enregistrer l'installation
date > "$DATA_DIR/install-info.txt"
echo "Version: 1.0.0" >> "$DATA_DIR/install-info.txt"
echo "User ID: $USER_ID" >> "$DATA_DIR/install-info.txt"
echo "Machine Key: $MACHINE_KEY" >> "$DATA_DIR/install-info.txt"
