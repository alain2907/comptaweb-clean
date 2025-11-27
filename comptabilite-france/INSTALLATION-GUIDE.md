# 📦 Guide d'Installation - Comptabilité France

## Architecture SaaS Hybride

- **Frontend** : Application web sur https://compta-france.vercel.app
- **Backend** : Installé localement sur votre ordinateur (données 100% privées)

---

## 🖥️ Installation Multi-OS

### macOS

```bash
# Installation
cd comptabilite-france
./install-mac.sh

# Le script va vous demander :
# - User ID (votre Firebase UID depuis https://gestion3008.vercel.app)
# - Machine Key (générée automatiquement si vous appuyez sur Entrée)
#
# URL du serveur cloud : https://violent-karon-gestion3008-free-e7089456.koyeb.app
```

Le backend sera installé comme **LaunchAgent** et démarrera automatiquement au login.

### Windows

```powershell
# Télécharger et installer
iwr -useb https://raw.githubusercontent.com/VOTRE_REPO/main/install-windows.ps1 | iex

# Ou manuellement
.\install-windows.ps1
```

### Linux (Ubuntu/Debian)

```bash
# Télécharger et installer
curl -fsSL https://raw.githubusercontent.com/VOTRE_REPO/main/install-linux.sh | bash

# Ou manuellement
bash install-linux.sh
```

---

## 📋 Que fait l'installateur ?

1. ✅ Télécharge le backend NestJS compilé
2. ✅ Installe Node.js si nécessaire
3. ✅ Configure le backend comme service système :
   - **macOS** : LaunchAgent (démarre au login)
   - **Windows** : Service Windows (démarre automatiquement)
   - **Linux** : systemd service (démarre au boot)
4. ✅ Crée le dossier de données SQLite
5. ✅ Configure la connexion WebSocket vers Koyeb
6. ✅ Démarre le backend automatiquement

---

## 🚀 Utilisation

1. **Ouvrir le navigateur** : https://compta-france.vercel.app
2. **Se connecter** avec Firebase
3. **Sélectionner votre entreprise**
4. **Travailler** : Toutes vos données restent locales !

---

## 🔧 Gestion du Backend

### Vérifier le statut

**macOS** :
```bash
./comptabilite-france.sh status
```

**Windows** :
```powershell
sc query ComptabiliteFrance
```

**Linux** :
```bash
sudo systemctl status comptabilite-france
```

### Commandes macOS

```bash
./comptabilite-france.sh start      # Démarrer
./comptabilite-france.sh stop       # Arrêter
./comptabilite-france.sh restart    # Redémarrer
./comptabilite-france.sh status     # Statut détaillé
./comptabilite-france.sh logs       # Voir les logs en temps réel
./comptabilite-france.sh errors     # Voir les erreurs
./comptabilite-france.sh test       # Tester la connexion
```

### Désinstaller

**macOS** :
```bash
./uninstall-mac.sh
```

**Windows** :
```powershell
.\uninstall-windows.ps1
```

**Linux** :
```bash
sudo ./uninstall-linux.sh
```

---

## 📍 Emplacements des données

### macOS
- **Base de données** : Chemin configuré dans le LaunchAgent (variable `DB_PATH`)
  - Par défaut : `~/Documents/ComptabiliteFrance/comptabilite.db`
  - Production (dev) : `~/Dropbox/LOGICIEL COMPTA/comptabilite-france/backend/data/comptabilite.sqlite`
- **Logs** : `~/Library/Logs/ComptabiliteFrance/`
- **Backups** : `~/Documents/ComptabiliteFrance/backups/`
- **Exports** : `~/Documents/ComptabiliteFrance/exports/`
- **Uploads** : `~/Documents/ComptabiliteFrance/uploads/`

### Windows
- **Base de données** : `%USERPROFILE%\Documents\ComptabiliteFrance\comptabilite.db`
- **Logs** : `%USERPROFILE%\Documents\ComptabiliteFrance\logs\`
- **Backups** : `%USERPROFILE%\Documents\ComptabiliteFrance\backups\`

### Linux
- **Base de données** : `~/.local/share/comptabilite-france/comptabilite.db`
- **Logs** : `~/.local/share/comptabilite-france/logs/`
- **Backups** : `~/.local/share/comptabilite-france/backups/`

---

## ❓ Dépannage

### Le backend ne démarre pas

**Vérifier les logs** :
```bash
# macOS
./comptabilite-france.sh logs
./comptabilite-france.sh errors

# Ou directement
tail -f ~/Library/Logs/ComptabiliteFrance/backend.log

# Windows
type "%USERPROFILE%\Documents\ComptabiliteFrance\logs\backend.log"

# Linux
sudo journalctl -u comptabilite-france -f
```

### Réinstaller le backend

```bash
# macOS
./uninstall-mac.sh
./install-mac.sh

# Windows
.\uninstall-windows.ps1
.\install-windows.ps1

# Linux
sudo ./uninstall-linux.sh
sudo ./install-linux.sh
```

### Tester la connexion

**macOS** :
```bash
./comptabilite-france.sh test
```

**Tous systèmes** :
```bash
# Tester le backend local
curl http://localhost:3001/api

# Vérifier la connexion WebSocket au serveur cloud
curl https://violent-karon-gestion3008-free-e7089456.koyeb.app/api/proxy/health
```

Doit afficher : `"connectedClients": 1` (ou plus)

---

## 🔒 Sécurité

- ✅ **Données locales uniquement** : Aucune donnée comptable n'est envoyée sur Koyeb
- ✅ **Connexion chiffrée** : WebSocket avec TLS
- ✅ **Authentification Firebase** : Login sécurisé
- ✅ **Backups automatiques** : Sauvegarde quotidienne de votre SQLite

---

## 📞 Support

En cas de problème :
1. Vérifier les logs (voir ci-dessus)
2. Vérifier que le backend tourne : `comptabilite-france status`
3. Contacter le support : support@comptabilite-france.fr
