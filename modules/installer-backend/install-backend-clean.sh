#!/usr/bin/env bash
set -euo pipefail

APP_NAME="ComptabiliteFrance"
APP_DIR="$HOME/Library/Application Support/$APP_NAME"
LOG_DIR="$HOME/Library/Logs/$APP_NAME"
DATA_DIR="$APP_DIR/data"
PLIST="$HOME/Library/LaunchAgents/com.comptabilite.france.backend.plist"
BACKEND_URL="https://pub-9e3d86a4776244b2a9dbc8478170a03f.r2.dev/backend.zip"

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "📦 Installation Comptabilité France v2.1"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# 1. Vérifier Node.js
echo "➡️  Vérification de Node.js..."
NODE_BIN="$(command -v node || true)"
if [ -z "$NODE_BIN" ]; then
  echo "❌ Node.js introuvable dans le PATH"
  echo ""
  echo "Installez Node.js depuis : https://nodejs.org"
  exit 1
fi
echo "✅ Node.js trouvé : $NODE_BIN ($(node -v))"
echo ""

# 2. Créer les dossiers avec les bonnes permissions
echo "➡️  Création des dossiers..."
mkdir -p "$APP_DIR" "$LOG_DIR" "$DATA_DIR"
chmod 755 "$APP_DIR" "$LOG_DIR" "$DATA_DIR"
echo "✅ Dossiers créés"
echo "   - Application : $APP_DIR"
echo "   - Logs        : $LOG_DIR"
echo "   - Données     : $DATA_DIR"
echo ""

# 3. Nettoyer l'ancien backend si existe
echo "➡️  Nettoyage de l'ancien backend..."
cd "$APP_DIR"
rm -rf dist node_modules package.json package-lock.json 2>/dev/null || true
echo "✅ Nettoyage effectué"
echo ""

# 4. Télécharger et extraire le backend
echo "➡️  Téléchargement du backend..."

if curl -fL -o backend.zip "$BACKEND_URL"; then
  echo "✅ Backend téléchargé"
else
  echo "❌ Échec du téléchargement depuis $BACKEND_URL"
  exit 1
fi

echo "➡️  Extraction..."
if unzip -o -q backend.zip; then
  rm backend.zip
  echo "✅ Backend extrait"
else
  echo "❌ Échec de l'extraction"
  exit 1
fi
echo ""

# 5. Vérifier que main.js existe
MAIN_JS="$APP_DIR/dist/main.js"
if [ ! -f "$MAIN_JS" ]; then
  echo "❌ Fichier manquant : $MAIN_JS"
  echo "   Le backend.zip ne contient pas la bonne structure"
  exit 1
fi
echo "✅ Backend vérifié : $MAIN_JS"
echo ""

# 6. Arrêter l'ancien service si existe
echo "➡️  Nettoyage des anciens services..."
launchctl bootout "gui/$(id -u)" com.comptabilite.france.backend 2>/dev/null || true
rm -f "$PLIST" 2>/dev/null || true
echo "✅ Nettoyage effectué"
echo ""

# 7. Créer le LaunchAgent
echo "➡️  Création du service de démarrage automatique..."

# Créer le dossier LaunchAgents s'il n'existe pas
mkdir -p "$HOME/Library/LaunchAgents"
chmod 755 "$HOME/Library/LaunchAgents"

# Récupérer le USER_ID depuis l'environnement ou demander
if [ -z "${USER_ID:-}" ]; then
  echo ""
  echo "🔑 Entrez votre USER_ID Firebase :"
  echo "   (Vous le trouverez sur https://gestion3008.vercel.app/mon-uid)"
  echo ""
  echo -n "USER_ID: "
  read -r USER_ID < /dev/tty

  if [ -z "$USER_ID" ]; then
    echo "⚠️  Aucun USER_ID saisi. Le backend démarrera sans USER_ID."
    USER_ID=""
  fi
fi

echo "✅ USER_ID configuré : ${USER_ID:-"(vide)"}"

cat > "$PLIST" <<EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN"
 "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
  <dict>
    <key>Label</key>
    <string>com.comptabilite.france.backend</string>

    <key>ProgramArguments</key>
    <array>
      <string>$NODE_BIN</string>
      <string>$MAIN_JS</string>
    </array>

    <key>EnvironmentVariables</key>
    <dict>
      <key>NODE_ENV</key>
      <string>production</string>
      <key>PORT</key>
      <string>3001</string>
      <key>DB_PATH</key>
      <string>$DATA_DIR/database.sqlite</string>
      <key>CLOUD_API_URL</key>
      <string>https://violent-karon-gestion3008-free-e7089456.koyeb.app</string>
      <key>USER_ID</key>
      <string>$USER_ID</string>
      <key>MACHINE_KEY</key>
      <string>$(hostname -s)-$(date +%s)</string>
    </dict>

    <key>RunAtLoad</key>
    <true/>

    <key>WorkingDirectory</key>
    <string>$APP_DIR</string>

    <key>StandardOutPath</key>
    <string>$LOG_DIR/backend.log</string>

    <key>StandardErrorPath</key>
    <string>$LOG_DIR/backend-error.log</string>
  </dict>
</plist>
EOF

echo "✅ Service créé"
echo ""

# 8. Charger le LaunchAgent
echo "➡️  Démarrage du service..."
launchctl bootstrap "gui/$(id -u)" "$PLIST"
echo "✅ Service démarré"
echo ""

# 9. Attendre que le backend démarre
echo "➡️  Vérification du démarrage..."
sleep 3

if curl -s http://localhost:3001/api > /dev/null 2>&1; then
  echo "✅ Backend opérationnel sur http://localhost:3001"
else
  echo "⚠️  Le backend met du temps à démarrer"
  echo "   Vérifiez les logs : tail -f $LOG_DIR/backend-error.log"
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✅ Installation terminée avec succès !"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📱 Prochaines étapes :"
echo "   1. Allez sur https://gestion3008.vercel.app"
echo "   2. Connectez-vous avec votre compte"
echo "   3. Le backend local sera détecté automatiquement"
echo ""
echo "📋 Commandes utiles :"
echo "   Voir les logs       : tail -f $LOG_DIR/backend.log"
echo "   Voir les erreurs    : tail -f $LOG_DIR/backend-error.log"
echo "   Arrêter le service  : launchctl bootout gui/\$(id -u) com.comptabilite.france.backend"
echo "   Redémarrer le service : launchctl bootstrap gui/\$(id -u) $PLIST"
echo ""
