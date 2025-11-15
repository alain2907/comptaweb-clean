# 🍎 Installation macOS - Comptabilité France

## Installation en 3 étapes

### 1️⃣ Télécharger ou cloner le projet

```bash
# Si vous avez déjà le projet, passez à l'étape 2
cd ~/Downloads
# Extraire comptabilite-france/
```

### 2️⃣ Lancer l'installation

```bash
cd comptabilite-france
./install-mac.sh
```

Le script va vous demander :
- **URL du serveur cloud** : `https://marvelous-joy-production.up.railway.app/api` (défaut)
- **User ID** : Votre Firebase UID (ou laissez vide pour test)
- **Machine Key** : Nom de votre machine (automatique)

### 3️⃣ C'est tout ! ✅

Le backend local est maintenant installé et **démarre automatiquement** au login.

---

## 🔧 Commandes utiles

```bash
./comptabilite-france.sh status     # Voir le statut
./comptabilite-france.sh logs       # Voir les logs en temps réel
./comptabilite-france.sh test       # Tester la connexion
./comptabilite-france.sh restart    # Redémarrer
./comptabilite-france.sh stop       # Arrêter
./comptabilite-france.sh start      # Démarrer
```

---

## 📍 Où sont les données ?

- **Base de données** : Chemin configuré dans `~/Library/LaunchAgents/com.comptabilite.france.backend.plist`
  - Variable `DB_PATH` à personnaliser selon votre installation
- **Logs** : `~/Library/Logs/ComptabiliteFrance/`
- **Backups** : `~/Documents/ComptabiliteFrance/backups/`
- **Exports** : `~/Documents/ComptabiliteFrance/exports/`
- **Uploads** : `~/Documents/ComptabiliteFrance/uploads/`

---

## 🌐 Utilisation

1. Ouvrez votre navigateur : **https://votre-app.vercel.app**
2. Connectez-vous avec Firebase
3. L'application web se connecte automatiquement à votre backend local
4. Toutes vos données restent sur votre Mac !

---

## 🗑️ Désinstaller

```bash
./uninstall-mac.sh
```

---

## ❓ Problèmes ?

### Le backend ne démarre pas

```bash
./comptabilite-france.sh errors
```

### Réinstaller

```bash
./uninstall-mac.sh
./install-mac.sh
```

### Tester manuellement

```bash
curl http://localhost:3001/api
```

Doit retourner : `{"message":"API Comptabilité France"}`

---

## 📖 Documentation complète

Voir [INSTALLATION-GUIDE.md](INSTALLATION-GUIDE.md)
