#!/bin/bash
# Créer une icône simple avec ImageMagick ou sips (macOS)

# Vérifier si ImageMagick est installé
if command -v convert &> /dev/null; then
    echo "Utilisation d'ImageMagick..."
    convert -size 1024x1024 xc:#2563EB -fill white -gravity center \
        -pointsize 400 -annotate +0+0 "€" icon.png
    echo "✅ icon.png créé avec ImageMagick"
else
    echo "⚠️  ImageMagick non installé. Créez manuellement icon.png (1024x1024)"
    echo "Vous pouvez installer ImageMagick avec: brew install imagemagick"
fi
