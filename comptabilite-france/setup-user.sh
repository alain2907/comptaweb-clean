#!/bin/bash

# Script de configuration utilisateur
# Ce script configure le backend local avec l'identifiant Firebase de l'utilisateur

echo "=========================================="
echo "Configuration Comptabilité France"
echo "=========================================="
echo ""

# Demander le Firebase UID
echo "Pour configurer votre backend local, nous avons besoin de votre identifiant Firebase."
echo "Veuillez vous connecter sur: https://compta-france.vercel.app/login-firebase"
echo ""
read -p "Une fois connecté, collez votre Firebase UID ici: " FIREBASE_UID

if [ -z "$FIREBASE_UID" ]; then
  echo "❌ Erreur: Firebase UID requis"
  exit 1
fi

# Générer une clé machine unique
MACHINE_KEY=$(uuidgen | tr '[:upper:]' '[:lower:]')

# Mettre à jour le fichier .env du backend
ENV_FILE="./backend/.env"

echo ""
echo "📝 Configuration du backend local..."

# Sauvegarder l'ancien fichier
cp "$ENV_FILE" "$ENV_FILE.backup.$(date +%Y%m%d_%H%M%S)"

# Mettre à jour USER_ID et MACHINE_KEY
sed -i '' "s/^USER_ID=.*/USER_ID=$FIREBASE_UID/" "$ENV_FILE"
sed -i '' "s/^MACHINE_KEY=.*/MACHINE_KEY=$MACHINE_KEY/" "$ENV_FILE"

echo "✅ Configuration terminée!"
echo ""
echo "Votre backend est configuré pour:"
echo "  - Firebase UID: $FIREBASE_UID"
echo "  - Machine Key: $MACHINE_KEY"
echo ""
echo "Vous pouvez maintenant démarrer le backend avec:"
echo "  cd backend && npm run start:dev"
echo ""
echo "Ou installer le service automatique:"
echo "  ./install-mac.sh"
echo ""
