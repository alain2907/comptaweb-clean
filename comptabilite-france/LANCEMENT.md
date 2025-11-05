# 🚀 Lancer Comptabilité France

## Méthode simple : Double-clic

### Pour lancer l'application :

1. **Ouvrez le Finder**
2. Allez dans `/Users/alainnataf/Dropbox/LOGICIEL COMPTA/comptabilite-france/`
3. **Double-cliquez sur `start-app.command`**
4. L'application va démarrer et ouvrir votre navigateur automatiquement !

### Pour arrêter l'application :

**Option 1 :** Double-cliquez sur `stop-app.command`

**Option 2 :** Fermez la fenêtre Terminal qui s'est ouverte

---

## ⚙️ Ce qui se passe lors du lancement

```
1. 🧹 Nettoyage des anciens processus
2. 📦 Lancement du backend (10 secondes)
3. 🎨 Lancement du frontend (5 secondes)
4. 🌐 Ouverture du navigateur sur http://localhost:5173
```

---

## 📊 URLs de l'application

- **Interface utilisateur** : http://localhost:5173
- **API Backend** : http://localhost:3001
- **Base de données** : `backend/data/comptabilite.sqlite`

---

## 📝 Logs

Les logs sont disponibles dans le dossier `logs/` :
- `backend.log` : Logs du serveur backend
- `frontend.log` : Logs du frontend

---

## 🆘 En cas de problème

### L'application ne démarre pas ?

1. Exécutez `stop-app.command` pour tout arrêter
2. Attendez 5 secondes
3. Relancez avec `start-app.command`

### Le navigateur ne s'ouvre pas ?

Ouvrez manuellement : http://localhost:5173

### Erreur "Port déjà utilisé" ?

Exécutez `stop-app.command` puis relancez

---

## 📦 Pour distribuer sur une autre machine

1. **Zipper le dossier** `comptabilite-france`
2. Copier sur l'autre Mac
3. Dézipper
4. Double-cliquer sur `start-app.command`
5. ✅ Ça fonctionne !

**Prérequis sur l'autre machine :**
- Node.js installé (version 18+)
- npm installé

---

## 🎯 Raccourcis clavier (dans le navigateur)

- `Cmd+R` : Rafraîchir la page
- `Cmd+W` : Fermer l'onglet
- `Cmd+Q` : Quitter le navigateur

---

## 📞 Support

En cas de problème, consultez :
- `logs/backend.log` pour les erreurs backend
- `logs/frontend.log` pour les erreurs frontend
- Console du navigateur (F12) pour les erreurs JavaScript

---

## ✅ Checklist de démarrage

- [ ] Double-clic sur `start-app.command`
- [ ] Attendre 15 secondes
- [ ] Le navigateur s'ouvre automatiquement
- [ ] L'interface de Comptabilité France s'affiche
- [ ] Vous pouvez créer une entreprise !

**C'est tout ! Bonne comptabilité ! 📊**
