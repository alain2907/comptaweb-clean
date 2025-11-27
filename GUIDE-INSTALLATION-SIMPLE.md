# 🚀 Guide d'Installation Simple - Comptabilité France

*Pour utilisateurs non-techniques - 5 minutes chrono !*

---

## Qu'est-ce que c'est ?

**Comptabilité France** est un logiciel de comptabilité qui fonctionne dans votre navigateur, mais **vos données restent 100% sur votre ordinateur**.

- ✅ Interface web moderne (comme Gmail)
- ✅ Données locales et privées (comme Excel sur votre Mac)
- ✅ Accessible depuis n'importe quel navigateur
- ✅ Démarrage automatique au login

---

## 📋 Ce dont vous avez besoin

1. **Un Mac** avec macOS 10.13 ou plus récent
2. **Une connexion Internet** (pour utiliser l'interface web)
3. **5 minutes** de votre temps
4. **Un compte Gmail** (pour vous connecter)

---

## 🎯 Installation en 3 étapes

### Étape 1 : Créer votre compte (1 minute)

1. Ouvrez votre navigateur et allez sur :
   👉 **https://gestion3008.vercel.app**

2. Cliquez sur **"Se connecter avec Google"**

3. Connectez-vous avec votre compte Gmail

4. Une fois connecté, cliquez sur **"Configuration"** dans le menu

5. **Copiez votre USER_ID** affiché à l'écran
   - Il ressemble à ça : `VHrnSpdt6QMikKdSvMo6XUPOaCw1`
   - Gardez cette fenêtre ouverte, vous en aurez besoin !

---

### Étape 2 : Installer le logiciel sur votre Mac (3 minutes)

1. **Téléchargez le fichier d'installation** :
   - Demandez à votre administrateur le fichier `install-mac.sh`
   - Ou téléchargez-le depuis le lien fourni par email

2. **Ouvrez le Terminal** :
   - Allez dans **Finder** → **Applications** → **Utilitaires** → **Terminal**
   - Ne paniquez pas, c'est juste une fenêtre noire avec du texte 😊

3. **Allez dans le dossier Téléchargements** :
   ```bash
   cd ~/Downloads
   ```
   *(Copiez cette ligne, collez-la dans Terminal, appuyez sur Entrée)*

4. **Lancez l'installation** :
   ```bash
   bash install-mac.sh
   ```
   *(Copiez cette ligne, collez-la dans Terminal, appuyez sur Entrée)*

5. **Répondez aux questions** :
   - Quand il demande **"Entrez votre USER_ID"** :
     → Collez l'identifiant que vous avez copié à l'Étape 1

   - Quand il demande **"Entrez une MACHINE_KEY"** :
     → Appuyez juste sur **Entrée** (une clé sera générée automatiquement)

6. **Patientez** :
   - Le logiciel s'installe (Node.js, backend, base de données)
   - Ça peut prendre 2-3 minutes
   - Vous verrez des messages défiler, c'est normal !

7. **C'est terminé !** Quand vous voyez :
   ```
   ✓ Installation terminée avec succès !
   ```
   Vous pouvez fermer le Terminal.

---

### Étape 3 : Utiliser le logiciel (30 secondes)

1. **Ouvrez votre navigateur** (Safari, Chrome, Firefox...)

2. Allez sur **https://gestion3008.vercel.app**

3. **Connectez-vous** avec votre compte Google

4. **Créez votre première entreprise** :
   - Cliquez sur **"Créer une entreprise"**
   - Remplissez les informations
   - Créez votre premier exercice comptable

5. **Commencez à travailler** ! 🎉

---

## ✅ Comment savoir si ça marche ?

### Test rapide :

1. Ouvrez Terminal et tapez :
   ```bash
   curl http://localhost:3001/api
   ```

2. Si vous voyez du texte avec `"message":"Welcome"`, **c'est bon !** ✅

3. Si vous voyez une erreur, **le backend n'est pas démarré**. Suivez la section "Problèmes" ci-dessous.

---

## ❓ Problèmes fréquents

### Le backend ne démarre pas

**Solution 1 : Redémarrer le backend**
```bash
launchctl unload ~/Library/LaunchAgents/com.comptabilite.france.backend.plist
launchctl load ~/Library/LaunchAgents/com.comptabilite.france.backend.plist
```

**Solution 2 : Vérifier les logs**
```bash
tail -f ~/Library/Logs/ComptabiliteFrance/backend.log
```
*(Appuyez sur Ctrl+C pour arrêter)*

**Solution 3 : Réinstaller**
```bash
cd ~/Downloads
bash install-mac.sh
```
*(Ça va écraser l'ancienne installation)*

---

### L'interface web ne se connecte pas

1. **Vérifiez que le backend tourne** (Test ci-dessus)

2. **Vérifiez votre connexion Internet**

3. **Actualisez la page** avec Cmd+R

4. **Vérifiez que votre USER_ID est correct** :
   ```bash
   cat ~/Library/LaunchAgents/com.comptabilite.france.backend.plist | grep USER_ID
   ```
   Doit afficher votre USER_ID (pas une ligne vide)

---

### Message "macOS a bloqué l'application"

Si macOS bloque l'installation :

1. Allez dans **Préférences Système** → **Sécurité et confidentialité**

2. En bas de la fenêtre, vous verrez un message avec un bouton **"Ouvrir quand même"**

3. Cliquez sur ce bouton

4. Relancez l'installation

---

## 📞 Besoin d'aide ?

- **Email** : support@comptabilite-france.fr
- **Documentation complète** : [INSTALLATION-GUIDE.md](comptabilite-france/INSTALLATION-GUIDE.md)
- **Forum** : (à venir)

---

## 🔒 Vos données sont-elles sécurisées ?

**OUI !** Voici comment ça fonctionne :

- ✅ **Toutes vos données comptables** sont dans une base SQLite sur votre Mac
  - Chemin : `~/Documents/ComptabiliteFrance/database.sqlite`

- ✅ **Aucune donnée comptable** n'est envoyée sur Internet
  - Seules vos écritures, factures, balances restent locales

- ✅ **Seul votre compte utilisateur** (email/mot de passe) est en ligne
  - Géré par Google Firebase (ultra sécurisé)

- ✅ **Le serveur cloud** (Koyeb) sert uniquement de **passerelle**
  - Il fait le lien entre votre navigateur et votre Mac
  - Il ne voit **jamais** vos données comptables

**En résumé** : C'est comme si vous utilisiez un logiciel installé sur votre Mac, mais avec une interface web moderne. Le meilleur des deux mondes ! 🎉

---

## 🔄 Que se passe-t-il après l'installation ?

### Au quotidien :

1. **Allumez votre Mac** → Le backend démarre tout seul
2. **Ouvrez votre navigateur** → https://gestion3008.vercel.app
3. **Connectez-vous** → Travaillez !

### Pas besoin de :
- ❌ Lancer le Terminal
- ❌ Démarrer manuellement le logiciel
- ❌ Configurer quoi que ce soit
- ❌ Refaire l'installation

### Sauvegardes automatiques :
- ✅ Un backup quotidien est créé dans `~/Documents/ComptabiliteFrance/backups/`
- 💡 **Conseil** : Sauvegardez régulièrement ce dossier sur Dropbox/iCloud/USB

---

## 🗑️ Désinstaller

Si vous voulez désinstaller complètement :

```bash
launchctl unload ~/Library/LaunchAgents/com.comptabilite.france.backend.plist
rm ~/Library/LaunchAgents/com.comptabilite.france.backend.plist
rm -rf ~/Library/Application\ Support/ComptabiliteFrance
rm -rf ~/Documents/ComptabiliteFrance
rm -rf ~/Library/Logs/ComptabiliteFrance
```

⚠️ **ATTENTION** : Cela supprime **toutes vos données comptables** ! Faites une sauvegarde avant !

---

**Bonne comptabilité ! 🎉**
