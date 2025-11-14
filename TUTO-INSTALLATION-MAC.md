# 📘 Installer le logiciel de comptabilité sur Mac

*(Guide simple pour utilisateur lambda)*

---

## 1. Télécharger le logiciel

1. Ouvrez votre **navigateur internet** (Safari, Chrome, etc.)
2. Allez sur :
   👉 **https://compta-france.vercel.app/telecharger**
3. Cliquez sur le gros bouton vert :
   👉 **📦 Télécharger l'installeur PKG**
4. Le fichier `ComptabiliteFrance-Installer.pkg` se télécharge
   (il se met automatiquement dans votre dossier **Téléchargements**)

---

## 2. Lancer l'installation

1. Ouvrez le **Finder**
2. Allez dans le dossier **Téléchargements**
3. Faites un **double-clic** sur
   👉 `ComptabiliteFrance-Installer.pkg`

### ⚠️ Si votre Mac affiche un message de sécurité

C'est normal ! Le logiciel n'est pas encore "certifié" par Apple.

Voici comment contourner ce blocage :

1. Cliquez sur **OK** pour fermer le message
2. Faites un **clic droit** (ou Ctrl + clic) sur `ComptabiliteFrance-Installer.pkg`
3. Choisissez **Ouvrir** dans le menu
4. Une nouvelle fenêtre s'affiche avec un bouton **Ouvrir**
5. Cliquez sur **Ouvrir**

---

## 3. Suivre l'assistant d'installation

1. Une fenêtre d'installation s'ouvre
2. Cliquez sur **Continuer**
3. Cliquez sur **Installer**
4. Votre Mac vous demande votre **mot de passe**
   → Tapez le mot de passe de votre session Mac (celui pour déverrouiller votre ordinateur)
5. Attendez quelques secondes (le logiciel s'installe)
6. Cliquez sur **Fermer** quand c'est terminé

👉 **À ce stade, le logiciel est installé :**

* Le **serveur local** tourne sur votre Mac (invisible, en arrière-plan)
* La **base de données SQLite** est créée dans `Documents/ComptabiliteFrance/`
* Tout démarre automatiquement, même après un redémarrage de votre Mac
* Vos données restent **100% sur votre ordinateur**

---

## 4. Créer votre compte utilisateur

1. Ouvrez votre **navigateur internet**
2. Allez sur :
   👉 **https://compta-france.vercel.app**
3. Vous arrivez sur la page de connexion
4. Si c'est votre **première fois** :
   * Cliquez sur **Créer un compte** (ou similaire)
   * Entrez votre **email**
   * Choisissez un **mot de passe**
   * Cliquez sur **S'inscrire**
5. Si vous avez **déjà un compte** :
   * Entrez votre **email** et **mot de passe**
   * Cliquez sur **Se connecter**

---

## 5. Configurer la connexion (première fois uniquement)

⚠️ **Important** : Cette étape n'est à faire qu'**une seule fois**, lors de votre première utilisation.

1. Une fois connecté, vous arrivez sur le **tableau de bord**
2. Cliquez sur le lien :
   👉 **« Configurer le backend »** ou **« Configuration initiale »**
3. Vous arrivez sur une page avec vos identifiants de connexion
4. **Suivez les 3 étapes indiquées** :

### Étape 1 : Vérifier l'installation
✅ Le logiciel local est installé (vous venez de le faire)

### Étape 2 : Copier vos identifiants
* Cliquez sur **Copier** à côté de votre identifiant utilisateur (UID)
* Cliquez sur **Copier** à côté de la clé machine (MACHINE_KEY)

### Étape 3 : Configuration du démarrage automatique
Vous devez modifier un fichier de configuration. **Ne paniquez pas, suivez simplement ces étapes** :

1. Ouvrez le **Terminal** (Finder → Applications → Utilitaires → Terminal)
2. Tapez cette commande et appuyez sur **Entrée** :
   ```
   launchctl unload ~/Library/LaunchAgents/com.comptabilite.france.backend.plist
   ```
3. Tapez cette commande et appuyez sur **Entrée** :
   ```
   nano ~/Library/LaunchAgents/com.comptabilite.france.backend.plist
   ```
4. Un éditeur de texte s'ouvre. **Descendez** jusqu'à voir `<key>EnvironmentVariables</key>`
5. **Juste après** la ligne `<dict>` qui suit, **ajoutez ces 6 lignes** :
   ```xml
   <key>CLOUD_API_URL</key>
   <string>https://marvelous-joy-production.up.railway.app/api</string>
   <key>USER_ID</key>
   <string>COLLEZ_ICI_VOTRE_UID</string>
   <key>MACHINE_KEY</key>
   <string>COLLEZ_ICI_VOTRE_MACHINE_KEY</string>
   ```
   *(Remplacez `COLLEZ_ICI_VOTRE_UID` par l'identifiant que vous avez copié)*
   *(Remplacez `COLLEZ_ICI_VOTRE_MACHINE_KEY` par la clé que vous avez copiée)*

6. Appuyez sur **Ctrl + X** pour quitter
7. Tapez **Y** (pour "Yes") puis **Entrée** pour sauvegarder
8. Tapez cette commande pour redémarrer le service :
   ```
   launchctl load ~/Library/LaunchAgents/com.comptabilite.france.backend.plist
   ```

✅ **C'est terminé !** Vous pouvez fermer le Terminal.

---

## 6. Créer votre première entreprise

1. Retournez sur **https://compta-france.vercel.app**
2. Connectez-vous si nécessaire
3. Vous arrivez sur le tableau de bord
4. Cliquez sur :
   👉 **« Gérer mes entreprises »** ou **« Créer une entreprise »**
5. Remplissez les informations :
   * Raison sociale (nom de votre entreprise)
   * SIREN
   * Autres informations demandées
6. Cliquez sur **Créer**
7. Créez ensuite votre **premier exercice comptable** :
   * Année (ex: 2024)
   * Date de début (ex: 01/01/2024)
   * Date de fin (ex: 31/12/2024)
8. Cliquez sur **Créer**

---

## 7. Utilisation quotidienne

**Chaque jour, c'est très simple** :

1. Ouvrez votre **navigateur**
2. Allez sur **https://compta-france.vercel.app**
3. Connectez-vous avec votre **email** et **mot de passe**
4. Sélectionnez votre **entreprise** et votre **exercice**
5. Travaillez normalement !

➡️ **Plus besoin de refaire l'installation**
➡️ **Plus besoin de configurer quoi que ce soit**
➡️ **Vos données restent 100% sur votre Mac**

---

## ❓ Questions fréquentes

### Est-ce que mes données sont en ligne ?
**Non !** Vos données comptables restent **100% sur votre ordinateur** dans le dossier `~/Documents/ComptabiliteFrance/`. Seul votre compte utilisateur (email/mot de passe) est en ligne.

### Que se passe-t-il si je redémarre mon Mac ?
Le logiciel **redémarre automatiquement** tout seul. Vous n'avez rien à faire.

### Je peux utiliser le logiciel sans Internet ?
Non, vous devez être connecté à Internet pour utiliser le logiciel (l'interface web est hébergée en ligne), mais vos **données restent sur votre Mac**.

### Comment désinstaller le logiciel ?
Si vous voulez désinstaller complètement :
1. Ouvrez le **Terminal**
2. Tapez :
   ```
   launchctl unload ~/Library/LaunchAgents/com.comptabilite.france.backend.plist
   rm ~/Library/LaunchAgents/com.comptabilite.france.backend.plist
   rm -rf ~/Library/Application\ Support/ComptabiliteFrance
   rm -rf ~/Documents/ComptabiliteFrance
   rm -rf ~/Library/Logs/ComptabiliteFrance
   ```

⚠️ **Attention** : Cela supprime **toutes vos données comptables** !

---

## 📞 Support

En cas de problème, contactez le support à l'adresse indiquée lors de votre inscription.

---

**Bonne comptabilité ! 🎉**
