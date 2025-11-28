# Installation Simple - Comptabilité France

## Étape 1 : Télécharger le backend

Téléchargez le fichier `backend.zip` que je vous ai envoyé.

## Étape 2 : Dézipper dans le bon dossier

1. Ouvrez le **Finder**
2. Appuyez sur **Cmd + Shift + G**
3. Collez ce chemin : `~/Library/Application Support/`
4. Appuyez sur **Entrée**
5. Créez un dossier nommé **ComptabiliteFrance**
6. Dézippez **backend.zip** dans ce dossier

Vous devez avoir cette structure :
```
~/Library/Application Support/ComptabiliteFrance/
  ├── dist/
  │   └── main.js
  ├── node_modules/
  └── package.json
```

## Étape 3 : Créer le dossier de données

1. Ouvrez le **Finder**
2. Allez dans **Documents**
3. Créez un dossier nommé **ComptabiliteFrance**
4. Créez un fichier vide nommé **database.sqlite** dedans

## Étape 4 : Télécharger le script de démarrage

Téléchargez le fichier `start-backend.command` que je vous ai envoyé.

## Étape 5 : Lancer le backend

1. **Double-cliquez** sur `start-backend.command`
2. Si macOS vous bloque : **Clic droit → Ouvrir**
3. Le backend démarre ✅

## Vérifier que ça fonctionne

Ouvrez Safari et allez sur : http://localhost:3001

Si vous voyez "Hello World" → **C'est bon !** ✅

Allez ensuite sur https://gestion3008.vercel.app
