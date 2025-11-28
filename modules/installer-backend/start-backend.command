#!/bin/bash

# Démarrage simple du backend Comptabilité France

export NODE_ENV=production
export PORT=3001
export DB_PATH="$HOME/Documents/ComptabiliteFrance/database.sqlite"
export CLOUD_API_URL="https://violent-karon-gestion3008-free-e7089456.koyeb.app"
export USER_ID=""
export MACHINE_KEY="$(hostname -s)-$(date +%s)"
export EXPORTS_DIR="$HOME/Documents/ComptabiliteFrance/exports"
export UPLOADS_DIR="$HOME/Documents/ComptabiliteFrance/uploads"
export SCRIPTS_DIR="$HOME/Documents/ComptabiliteFrance/scripts"
export BACKUPS_DIR="$HOME/Documents/ComptabiliteFrance/backups"

# Créer les dossiers s'ils n'existent pas
mkdir -p "$HOME/Documents/ComptabiliteFrance/exports"
mkdir -p "$HOME/Documents/ComptabiliteFrance/uploads"
mkdir -p "$HOME/Documents/ComptabiliteFrance/scripts"
mkdir -p "$HOME/Documents/ComptabiliteFrance/backups"

# Démarrer le backend
cd "$HOME/Library/Application Support/ComptabiliteFrance"

echo "======================================"
echo "Démarrage du backend Comptabilité France"
echo "======================================"
echo ""
echo "Backend disponible sur : http://localhost:3001"
echo ""
echo "Pour arrêter : fermez cette fenêtre"
echo ""

node dist/main.js
