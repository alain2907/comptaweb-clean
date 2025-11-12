# Module Installer Backend - Installation Minimale

Module d'installation du backend local pour Comptabilité France.

## 🎯 Objectif

Installer **le strict minimum** sur la machine de l'utilisateur :
- Backend NestJS (compilé)
- Base SQLite vierge
- Démarrage automatique au boot

## 📦 Contenu

### macOS

- **`install-mac.sh`** - Script d'installation automatique
- **`uninstall-mac.sh`** - Script de désinstallation

### Windows

- **`install-windows.ps1`** - Script PowerShell d'installation
- **`uninstall-windows.ps1`** - Script de désinstallation

### Linux

- **`install-linux.sh`** - Script d'installation (systemd)
- **`uninstall-linux.sh`** - Script de désinstallation

## 🚀 Installation (macOS)

### Pour l'utilisateur final (1 clic)

```bash
curl -fsSL https://compta-france.vercel.app/install.sh | bash
```

### Installation manuelle

```bash
chmod +x install-mac.sh
./install-mac.sh
```

## 📋 Ce que fait l'installeur

### macOS

1. **Vérifie/Installe Node.js**
   - Via Homebrew si nécessaire
   - Version LTS recommandée

2. **Crée les dossiers**
   - `~/Library/Application Support/ComptabiliteFrance/` - Application
   - `~/Documents/ComptabiliteFrance/` - Données utilisateur
   - `~/Library/Logs/ComptabiliteFrance/` - Logs

3. **Installe le backend**
   - Télécharge depuis GitHub Releases
   - Ou copie depuis build local (dev)
   - Taille : ~50 MB (backend compilé + node_modules)

4. **Crée la base SQLite vierge**
   - `~/Documents/ComptabiliteFrance/database.sqlite`
   - Fichier vide, sera rempli par l'utilisateur

5. **Configure le démarrage automatique**
   - LaunchAgent macOS
   - Démarre au login
   - Redémarre automatiquement si crash
   - Logs dans `~/Library/Logs/ComptabiliteFrance/`

6. **Démarre le backend**
   - Port 3001
   - Accessible sur http://localhost:3001

### Variables d'environnement

```bash
NODE_ENV=production
PORT=3001
DB_PATH=~/Documents/ComptabiliteFrance/database.sqlite
```

## 🔧 Configuration

### macOS LaunchAgent

Fichier : `~/Library/LaunchAgents/com.comptabilite.france.backend.plist`

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN">
<plist version="1.0">
<dict>
    <key>Label</key>
    <string>com.comptabilite.france.backend</string>

    <key>RunAtLoad</key>
    <true/>

    <key>KeepAlive</key>
    <true/>
</dict>
</plist>
```

### Commandes utiles

```bash
# Vérifier le statut
launchctl list | grep comptabilite

# Arrêter le backend
launchctl unload ~/Library/LaunchAgents/com.comptabilite.france.backend.plist

# Démarrer le backend
launchctl load ~/Library/LaunchAgents/com.comptabilite.france.backend.plist

# Voir les logs
tail -f ~/Library/Logs/ComptabiliteFrance/backend.log
```

## 🗑️ Désinstallation

```bash
./uninstall-mac.sh
```

Le script demande si vous voulez conserver vos données comptables.

## 🌐 Utilisation

Après installation :

1. Le backend démarre automatiquement
2. Aller sur **https://compta-france.vercel.app**
3. Se connecter avec Firebase
4. L'application se connecte automatiquement à http://localhost:3001

## 🔒 Sécurité et Privacy

- **Données 100% locales** : SQLite sur la machine de l'utilisateur
- **Aucune donnée sur Railway** : Railway = logique métier uniquement
- **Isolation par utilisateur** : Chaque Firebase UID a sa propre base
- **Pas d'accès réseau externe** : Le backend n'écoute que sur localhost

## 📊 Taille de l'installation

- **Backend compilé** : ~10 MB
- **node_modules** : ~40 MB
- **SQLite vierge** : < 1 KB
- **Total** : ~50 MB

## 🐛 Dépannage

### Le backend ne démarre pas

```bash
# Vérifier les logs
cat ~/Library/Logs/ComptabiliteFrance/backend-error.log

# Vérifier que Node.js fonctionne
node -v

# Tester le backend manuellement
cd ~/Library/Application\ Support/ComptabiliteFrance
node backend/main.js
```

### Port 3001 déjà utilisé

```bash
# Trouver le processus
lsof -ti:3001

# Tuer le processus
kill $(lsof -ti:3001)
```

### Le site web ne se connecte pas au backend

1. Vérifier que le backend tourne : http://localhost:3001/api
2. Vérifier les logs du navigateur (Console F12)
3. Vérifier que le site est sur https://compta-france.vercel.app (pas localhost)

## 🔄 Mise à jour

Pour mettre à jour le backend :

```bash
# Télécharger la nouvelle version
./install-mac.sh

# Le script détecte l'installation existante et met à jour
```

Les données sont conservées dans `~/Documents/ComptabiliteFrance/`.

## 📝 Distribution

### Pour distribuer l'installeur

1. **Via le site web** :
   - Héberger `install-mac.sh` sur Vercel
   - Lien direct : https://compta-france.vercel.app/install.sh
   - Utilisateur : `curl -fsSL https://compta-france.vercel.app/install.sh | bash`

2. **Via GitHub Releases** :
   - Packager le backend compilé en `backend.zip`
   - Upload sur GitHub Releases
   - L'installeur télécharge automatiquement

3. **Fichier .pkg (recommandé pour macOS)** :
   - Créer un package macOS natif
   - Double-clic pour installer
   - Plus professionnel

## 🎨 Interface utilisateur

L'installeur est en ligne de commande, mais le site web détecte si le backend est installé :

```javascript
// Sur https://compta-france.vercel.app
const backendInstalled = await fetch('http://localhost:3001/api')
  .then(() => true)
  .catch(() => false);

if (!backendInstalled) {
  // Afficher bouton "Installer le backend"
  // Télécharger install-mac.sh
}
```

## 🚀 Workflow complet utilisateur

1. **Aller sur https://compta-france.vercel.app**
2. **Créer un compte Firebase**
3. **Cliquer sur "Télécharger l'application"**
4. **Télécharger et lancer install-mac.sh**
5. **L'installeur fait tout automatiquement**
6. **Retourner sur le site → Tout fonctionne !**

## 📦 Structure d'installation

```
~/Library/Application Support/ComptabiliteFrance/
├── backend/
│   ├── main.js
│   └── (autres fichiers compilés)
├── node_modules/
│   └── (dépendances minimales)
└── package.json

~/Documents/ComptabiliteFrance/
└── database.sqlite (données utilisateur)

~/Library/LaunchAgents/
└── com.comptabilite.france.backend.plist

~/Library/Logs/ComptabiliteFrance/
├── backend.log
├── backend-error.log
└── install.log
```

## 🤝 Contribution

Ce module fait partie de l'architecture SaaS Hybride.

Voir `A rappeler à chaque fois.md` pour l'architecture complète.
