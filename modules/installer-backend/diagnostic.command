#!/bin/bash

echo "========================================="
echo "Diagnostic Comptabilité France"
echo "========================================="
echo ""

echo "1. Vérification du service LaunchAgent..."
launchctl list | grep comptabilite
if [ $? -eq 0 ]; then
    echo "✓ Service trouvé"
else
    echo "❌ Service NON trouvé"
fi
echo ""

echo "2. Vérification de Node.js..."
if command -v node &> /dev/null; then
    echo "✓ Node.js installé : $(node -v)"
else
    echo "❌ Node.js NON installé"
fi
echo ""

echo "3. Vérification des fichiers d'installation..."
if [ -d "$HOME/Library/Application Support/ComptabiliteFrance" ]; then
    echo "✓ Dossier d'installation existe"
    ls -lh "$HOME/Library/Application Support/ComptabiliteFrance/"
else
    echo "❌ Dossier d'installation N'EXISTE PAS"
fi
echo ""

echo "4. Vérification du backend..."
if [ -f "$HOME/Library/Application Support/ComptabiliteFrance/dist/main.js" ]; then
    echo "✓ Fichier backend trouvé"
else
    echo "❌ Fichier backend NON trouvé"
fi
echo ""

echo "5. Vérification de la base de données..."
if [ -f "$HOME/Documents/ComptabiliteFrance/database.sqlite" ]; then
    echo "✓ Base de données existe"
else
    echo "❌ Base de données N'EXISTE PAS"
fi
echo ""

echo "6. Log d'installation..."
if [ -f "$HOME/Library/Logs/ComptabiliteFrance/install.log" ]; then
    echo "--- Contenu du log d'installation ---"
    cat "$HOME/Library/Logs/ComptabiliteFrance/install.log"
else
    echo "❌ Pas de log d'installation"
fi
echo ""

echo "7. Erreurs du backend..."
if [ -f "$HOME/Library/Logs/ComptabiliteFrance/backend-error.log" ]; then
    echo "--- Dernières erreurs du backend ---"
    tail -50 "$HOME/Library/Logs/ComptabiliteFrance/backend-error.log"
else
    echo "❌ Pas de log d'erreurs"
fi
echo ""

echo "8. Test de connexion au backend..."
if curl -s http://localhost:3001 > /dev/null 2>&1; then
    echo "✓ Backend RÉPOND sur http://localhost:3001"
else
    echo "❌ Backend NE RÉPOND PAS sur http://localhost:3001"
fi
echo ""

echo "========================================="
echo "Diagnostic terminé"
echo "========================================="
echo ""
echo "Appuyez sur Entrée pour fermer..."
read
