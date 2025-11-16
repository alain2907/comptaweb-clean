# 🔒 CONTRAINTES - Module Installer macOS

**⚠️ RÈGLES STRICTES POUR CLAUDE CODE**

Ces contraintes garantissent que l'installeur reste fonctionnel et ne casse pas l'expérience utilisateur.

---

## ✅ Règle 1 : Un seul script d'installation maître

**`modules/installer-mac/install-mac.sh` est le SEUL script d'installation officiel.**

- ✅ Toutes les modifications se font UNIQUEMENT dans ce fichier
- ✅ Ce script est ensuite synchronisé vers `comptabilite-france/frontend/public/install-mac.sh`
- ❌ INTERDIT de modifier directement `frontend/public/install-mac.sh`

### Processus de modification

```bash
# 1. Modifier le script maître
vim modules/installer-mac/install-mac.sh

# 2. Synchroniser vers frontend
cp modules/installer-mac/install-mac.sh \
   comptabilite-france/frontend/public/install-mac.sh

# 3. Tester
bash modules/installer-mac/install-mac.sh

# 4. Commit
git add modules/installer-mac/install-mac.sh
git add comptabilite-france/frontend/public/install-mac.sh
git commit -m "Update: install-mac.sh avec [raison]"
```

---

## ✅ Règle 2 : URLs centralisées dans CONFIG.md

**Toutes les URLs doivent être documentées dans CONFIG.md.**

### ✅ Bon exemple

1. Modifier `CONFIG.md` :
   ```markdown
   | `https://nouvelle-url.koyeb.app` | Backend cloud |
   ```

2. Modifier `install-mac.sh` ligne ~112 :
   ```bash
   <string>https://nouvelle-url.koyeb.app/api</string>
   ```

3. Synchroniser + Commit

### ❌ Mauvais exemple

```bash
# ❌ Modifier une URL sans documenter dans CONFIG.md
sed -i 's/old-url/new-url/' install-mac.sh  # INTERDIT
```

---

## ✅ Règle 3 : Pas de hardcoding de chemins utilisateur

**Utiliser des variables pour tous les chemins.**

### ✅ Bon exemple

```bash
INSTALL_DIR="$HOME/Library/Application Support/ComptabiliteFrance"
DATA_DIR="$HOME/Documents/ComptabiliteFrance"
LOG_FILE="$HOME/Library/Logs/ComptabiliteFrance/install.log"
```

### ❌ Mauvais exemple

```bash
# ❌ Chemin hardcodé avec nom d'utilisateur
/Users/alainnataf/Documents/ComptabiliteFrance  # INTERDIT
```

---

## ✅ Règle 4 : Gestion d'erreurs obligatoire

**Toujours utiliser `set -e` et logger les erreurs.**

### ✅ Bon exemple

```bash
#!/bin/bash
set -e  # Arrêter en cas d'erreur

echo "Installation..." | tee -a "$LOG_FILE"

if ! command -v node &> /dev/null; then
    echo "❌ Node.js non trouvé" | tee -a "$LOG_FILE"
    exit 1
fi
```

### ❌ Mauvais exemple

```bash
#!/bin/bash
# ❌ Pas de set -e
# ❌ Pas de logs
# ❌ Continue même en cas d'erreur

curl https://example.com/backend.zip  # Peut échouer silencieusement
unzip backend.zip                      # Échouera si téléchargement raté
```

---

## ✅ Règle 5 : Synchronisation obligatoire avec frontend

**Après toute modification de `install-mac.sh`, synchroniser avec `frontend/public/`.**

### Checklist de synchronisation

- [ ] Modifier `modules/installer-mac/install-mac.sh`
- [ ] Tester localement : `bash modules/installer-mac/install-mac.sh`
- [ ] Synchroniser : `cp modules/installer-mac/install-mac.sh comptabilite-france/frontend/public/`
- [ ] Commit les DEUX fichiers
- [ ] Vérifier après déploiement : `curl https://gestion3008.vercel.app/api/install.sh`

---

## ✅ Règle 6 : Variables d'environnement complètes

**Le LaunchAgent DOIT configurer toutes les variables d'environnement nécessaires.**

### Variables OBLIGATOIRES

```xml
<key>NODE_ENV</key>          <!-- production -->
<key>PORT</key>              <!-- 3001 -->
<key>DB_PATH</key>           <!-- Chemin base SQLite -->
<key>CLOUD_API_URL</key>     <!-- URL Koyeb -->
<key>EXPORTS_DIR</key>       <!-- Dossier exports -->
<key>UPLOADS_DIR</key>       <!-- Dossier uploads -->
<key>SCRIPTS_DIR</key>       <!-- Dossier scripts -->
<key>BACKUPS_DIR</key>       <!-- Dossier backups -->
```

### ✅ Vérification

```bash
# Après installation, vérifier que toutes les variables sont définies
launchctl getenv NODE_ENV
launchctl getenv CLOUD_API_URL
# etc.
```

---

## ✅ Règle 7 : Création de TOUS les dossiers nécessaires

**Ne jamais oublier de créer les sous-dossiers de travail.**

### ✅ Bon exemple

```bash
# 4. Créer la base SQLite vierge et les dossiers de travail
touch "$DATA_DIR/database.sqlite"
mkdir -p "$DATA_DIR/exports"
mkdir -p "$DATA_DIR/uploads"
mkdir -p "$DATA_DIR/scripts"
mkdir -p "$DATA_DIR/backups"
```

### ❌ Mauvais exemple

```bash
# ❌ Seulement la base, pas les dossiers
touch "$DATA_DIR/database.sqlite"
```

---

## ✅ Règle 8 : Messages utilisateur clairs

**Toujours informer l'utilisateur de ce qui se passe.**

### ✅ Bon exemple

```bash
echo "=====================================" | tee -a "$LOG_FILE"
echo "Installation Comptabilité France" | tee -a "$LOG_FILE"
echo "=====================================" | tee -a "$LOG_FILE"
echo "" | tee -a "$LOG_FILE"
echo "Étape 1/5 : Vérification de Node.js..." | tee -a "$LOG_FILE"
```

### ❌ Mauvais exemple

```bash
# ❌ Installation silencieuse
brew install node > /dev/null 2>&1
```

---

## ✅ Règle 9 : Tests avant commit

**Toujours tester l'installation complète avant de commiter.**

### Checklist de test

```bash
# 1. Test installation fraîche
bash modules/installer-mac/install-mac.sh

# 2. Vérifier service
launchctl list | grep comptabilite

# 3. Vérifier backend
curl http://localhost:3001/api

# 4. Vérifier connexion cloud
curl http://localhost:3001/api/proxy/health

# 5. Vérifier logs
tail -f ~/Library/Logs/ComptabiliteFrance/backend.log

# 6. Test désinstallation
launchctl unload ~/Library/LaunchAgents/com.comptabilite.france.backend.plist
rm -rf ~/Library/Application\ Support/ComptabiliteFrance
rm -rf ~/Documents/ComptabiliteFrance
rm -rf ~/Library/Logs/ComptabiliteFrance
rm ~/Library/LaunchAgents/com.comptabilite.france.backend.plist
```

---

## ✅ Règle 10 : Documentation obligatoire

**Toute modification DOIT être documentée.**

### Fichiers à mettre à jour

1. **CHANGELOG.md** - Historique des modifications
   ```markdown
   ## [1.1.0] - 2025-11-16
   ### Changed
   - URL Koyeb: Changé vers nouvelle URL
   ```

2. **CONFIG.md** - Si changement d'URL ou de configuration

3. **README.md** - Si changement de flux d'installation

---

## 🚨 En cas de violation

**Si Claude Code viole une de ces règles :**

1. ❌ **Arrêter immédiatement le travail**
2. ⚠️ **Alerter l'utilisateur**
3. 📝 **Documenter la raison de la violation**
4. ✅ **Proposer une alternative conforme**

---

## 📋 Checklist avant modification

Avant de modifier `install-mac.sh`, vérifier :

- [ ] As-tu lu `CONFIG.md` pour connaître les URLs actuelles ?
- [ ] Vas-tu modifier une URL ? → Documenter dans `CONFIG.md`
- [ ] Vas-tu ajouter une variable d'environnement ? → Mettre à jour `.env.lock`
- [ ] Vas-tu changer le flux d'installation ? → Mettre à jour `README.md`
- [ ] As-tu testé localement ?
- [ ] As-tu synchronisé avec `frontend/public/` ?
- [ ] As-tu mis à jour `CHANGELOG.md` ?

---

**Date de création** : 2025-11-16
**Dernière mise à jour** : 2025-11-16
**Auteur** : Alain Nataf
