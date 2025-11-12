# Assets - Icônes de l'application

## Icônes nécessaires pour le packaging

### macOS (DMG)
- **icon.icns** : Icône macOS au format ICNS
  - Générer avec: `iconutil -c icns icon.iconset`
  - Tailles requises: 16x16, 32x32, 128x128, 256x256, 512x512, 1024x1024

### Windows (EXE)
- **icon.ico** : Icône Windows au format ICO
  - Tailles multiples incluses dans un seul fichier

### Linux
- **icon.png** : Icône PNG 512x512 ou 1024x1024

## Générer les icônes à partir d'une image

### Option 1 : Utiliser un service en ligne
1. Créer un logo carré (1024x1024 px recommandé)
2. Aller sur https://icon.kitchen ou https://www.img2icns.com
3. Uploader votre logo
4. Télécharger les formats .icns, .ico, et .png

### Option 2 : Utiliser ImageMagick (Mac/Linux)
```bash
# Installer ImageMagick
brew install imagemagick

# Générer les différentes tailles
convert logo.png -resize 1024x1024 icon.png
convert logo.png -resize 512x512 icon@512.png
convert logo.png -resize 256x256 icon@256.png

# Créer l'ICNS (macOS)
mkdir icon.iconset
sips -z 16 16     logo.png --out icon.iconset/icon_16x16.png
sips -z 32 32     logo.png --out icon.iconset/icon_16x16@2x.png
sips -z 32 32     logo.png --out icon.iconset/icon_32x32.png
sips -z 64 64     logo.png --out icon.iconset/icon_32x32@2x.png
sips -z 128 128   logo.png --out icon.iconset/icon_128x128.png
sips -z 256 256   logo.png --out icon.iconset/icon_128x128@2x.png
sips -z 256 256   logo.png --out icon.iconset/icon_256x256.png
sips -z 512 512   logo.png --out icon.iconset/icon_256x256@2x.png
sips -z 512 512   logo.png --out icon.iconset/icon_512x512.png
sips -z 1024 1024 logo.png --out icon.iconset/icon_512x512@2x.png
iconutil -c icns icon.iconset

# Créer l'ICO (Windows)
convert logo.png -define icon:auto-resize=256,128,64,48,32,16 icon.ico
```

## Logo recommandé

Pour une application de comptabilité:
- Couleurs: Bleu (#2563EB), Vert (#10B981) pour suggérer finance/croissance
- Symboles: €, graphique, calculatrice, ou livre de comptes
- Style: Moderne, professionnel, épuré
- Format: Carré avec fond transparent ou uni

## Temporaire

En attendant votre logo, l'application utilisera des icônes par défaut.
Remplacez les fichiers suivants dès que possible:
- assets/icon.icns
- assets/icon.ico
- assets/icon.png
