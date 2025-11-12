# Configuration Multi-Utilisateurs

## Architecture SaaS Hybride

Cette application utilise une architecture où:
- **Chaque utilisateur** a son propre PC avec un backend local (SQLite)
- **Chaque backend local** se connecte à Railway avec son Firebase UID
- **Railway** route les requêtes vers le bon backend selon l'utilisateur connecté

## Configuration pour un nouvel utilisateur

### Étape 1: Se connecter à l'application

1. Allez sur https://compta-france.vercel.app
2. Créez un compte Firebase ou connectez-vous
3. Accédez au dashboard

### Étape 2: Récupérer votre Firebase UID

1. Sur le dashboard, cliquez sur **"Voir mon Firebase UID"**
2. Copiez votre Firebase UID affiché

### Étape 3: Configurer le backend local

**Option A: Script automatique (recommandé)**

```bash
cd /chemin/vers/comptabilite-france
./setup-user.sh
```

Collez votre Firebase UID quand demandé.

**Option B: Configuration manuelle**

Éditez le fichier `backend/.env`:

```env
USER_ID=VOTRE_FIREBASE_UID_ICI
MACHINE_KEY=votre-cle-machine-unique
```

### Étape 4: Démarrer le backend local

```bash
cd backend
npm run start:dev
```

Ou installez le service automatique:

```bash
./install-mac.sh
```

### Étape 5: Vérifier la connexion

Le backend devrait afficher:
```
✅ Connecté au serveur Railway
```

Sur Railway, vous devriez voir votre backend connecté dans les logs.

## FAQ

### Pourquoi chaque utilisateur a besoin de configurer son backend?

Parce que **chaque utilisateur a ses propres données SQLite** sur son PC. Le backend local lit ces données et les envoie via Railway au frontend.

### Est-ce que les utilisateurs peuvent partager des données?

Non. Chaque utilisateur a sa propre base SQLite locale. C'est voulu pour:
- Confidentialité des données
- Fonctionnement hors-ligne
- Performance

### Comment fonctionne le routage Railway?

1. L'utilisateur `admin` (UID: `abc123`) se connecte sur le frontend
2. Le frontend envoie une requête à Railway avec `userId=abc123`
3. Railway cherche un backend connecté avec `userId=abc123`
4. Railway route la requête vers le bon backend
5. Le backend local répond avec les données SQLite de l'utilisateur

### Que se passe-t-il si deux utilisateurs utilisent le même PC?

Ils partageront la même base SQLite locale. Pour séparer les données:
- Créez des profils utilisateur macOS séparés
- Ou utilisez des dossiers différents pour chaque utilisateur

## Dépannage

### "Backend local non connecté"

- Vérifiez que le backend tourne: `lsof -i:3001`
- Vérifiez les logs: `cd backend && npm run start:dev`
- Vérifiez le `USER_ID` dans `backend/.env`

### "Aucune entreprise trouvée"

- Le backend local est-il connecté avec le bon `USER_ID`?
- Vérifiez les logs Railway pour voir quel backend est connecté
- Vérifiez que l'utilisateur frontend utilise le même Firebase UID

### Plusieurs backends connectés avec le même USER_ID

Arrêtez tous les backends et relancez un seul:
```bash
lsof -ti:3001 | xargs kill
cd backend && npm run start:dev
```
