# 🚀 Guide Git - Module Auth (lc-auth-*)

## ✅ État actuel

Les deux repos sont **initialisés localement** avec un commit initial :

```
lc-auth-frontend/  ✅ Commit: "chore: initial scaffold - Auth frontend"
lc-auth-backend/   ✅ Commit: "chore: initial scaffold - Auth backend"
```

---

## 📝 Étape 1 : Créer les repos sur GitHub

Va sur [github.com/new](https://github.com/new) et crée **deux repos privés** :

1. **Nom** : `lc-auth-frontend`
   - Description : "Module Auth - Frontend Next.js + Firebase"
   - ✅ Private
   - ❌ Ne pas initialiser avec README/License/.gitignore (déjà présents)

2. **Nom** : `lc-auth-backend`
   - Description : "Module Auth - Backend NestJS + Firebase Admin"
   - ✅ Private
   - ❌ Ne pas initialiser avec README/License/.gitignore

---

## 🔗 Étape 2 : Lier les repos locaux à GitHub

### Frontend

```bash
cd "/Users/alainnataf/Dropbox/LOGICIEL COMPTA/lc-auth-frontend"

# Remplacer <USERNAME> par ton username GitHub
git remote add origin https://github.com/<USERNAME>/lc-auth-frontend.git

# Ou avec SSH (recommandé)
# git remote add origin git@github.com:<USERNAME>/lc-auth-frontend.git

git branch -M main
git push -u origin main
```

### Backend

```bash
cd "/Users/alainnataf/Dropbox/LOGICIEL COMPTA/lc-auth-backend"

# Remplacer <USERNAME> par ton username GitHub
git remote add origin https://github.com/<USERNAME>/lc-auth-backend.git

# Ou avec SSH (recommandé)
# git remote add origin git@github.com:<USERNAME>/lc-auth-backend.git

git branch -M main
git push -u origin main
```

---

## 🔒 Étape 3 : Protéger la branche main (recommandé)

Pour **chaque repo** :

1. GitHub > Settings > Branches
2. Add rule sur `main`
3. ✅ Require a pull request before merging
4. ✅ Require approvals (1 minimum si en équipe)
5. ✅ Dismiss stale pull request approvals
6. Save

---

## 🌿 Workflow Git recommandé

### Créer une branche de travail

```bash
git checkout -b feat/improve-login-ui

# Faire des modifications...
git add .
git commit -m "feat(auth): improve login form UI"

git push -u origin feat/improve-login-ui
```

### Ouvrir une Pull Request

1. GitHub > Pull Requests > New
2. Base: `main` ← Compare: `feat/improve-login-ui`
3. Ajouter description, reviewer
4. Merge après review

### Revenir sur main et pull

```bash
git checkout main
git pull origin main
```

---

## 📦 Convention de commits (Conventional Commits)

Format : `<type>(<scope>): <description>`

**Types** :
- `feat` : Nouvelle fonctionnalité
- `fix` : Correction de bug
- `chore` : Tâches de maintenance (deps, config)
- `docs` : Documentation
- `refactor` : Refactoring (sans changer le comportement)
- `test` : Ajout/modification de tests
- `style` : Formatage code (pas de changement logique)

**Exemples** :
```bash
git commit -m "feat(auth): add password reset flow"
git commit -m "fix(cors): allow vercel origin"
git commit -m "chore(deps): upgrade firebase to 11.2.1"
git commit -m "docs(readme): add deployment steps"
```

---

## 🏷️ Tags & Releases

Quand une version est stable :

```bash
# Créer un tag
git tag -a v0.1.0 -m "Release v0.1.0 - Initial auth module"
git push origin v0.1.0
```

Puis sur GitHub :
1. Releases > Create a new release
2. Choisir le tag `v0.1.0`
3. Ajouter un changelog (liste des fonctionnalités/fixes)
4. Publish release

---

## 🔐 Sécurité & Secrets

### ❌ Ne JAMAIS committer

- `.env` (déjà dans .gitignore)
- Clés privées Firebase
- DATABASE_URL
- Tokens d'API

### ✅ À committer

- `.env.example` (template sans valeurs)
- Code source
- Documentation
- Configs (next.config.js, nest-cli.json)

### Vérifier avant un commit

```bash
git status
git diff --staged

# Si un fichier sensible apparaît
git reset HEAD <fichier-sensible>
```

---

## 🛠️ Commandes utiles

### Voir les remotes

```bash
git remote -v
```

### Changer de remote (si URL modifiée)

```bash
git remote set-url origin git@github.com:NEW-USERNAME/lc-auth-frontend.git
```

### Annuler dernier commit (avant push)

```bash
git reset --soft HEAD~1  # Garde les modifications
git reset --hard HEAD~1  # Supprime les modifications
```

### Modifier le dernier commit

```bash
git add <fichiers-oubliés>
git commit --amend --no-edit
git push --force-with-lease  # Si déjà pushé
```

### Rebaser une branche

```bash
git checkout feat/my-feature
git fetch origin
git rebase origin/main

# Si conflits, résoudre puis
git add .
git rebase --continue
```

### Supprimer une branche locale

```bash
git branch -d feat/old-branch  # -D pour forcer
```

### Supprimer une branche distante

```bash
git push origin --delete feat/old-branch
```

---

## 🤝 Workflow en équipe

### Avant de commencer une feature

```bash
git checkout main
git pull origin main
git checkout -b feat/new-feature
```

### Garder sa branche à jour

```bash
# Option 1: Rebase (recommandé, historique linéaire)
git fetch origin
git rebase origin/main

# Option 2: Merge (plus simple, historique avec merge commits)
git pull origin main
```

### Résoudre des conflits

```bash
# Après un rebase/merge qui crée des conflits
git status  # Voir les fichiers en conflit

# Éditer les fichiers, résoudre <<<<<< ======= >>>>>>
git add <fichiers-résolus>
git rebase --continue  # ou git commit si merge
```

---

## 🚨 En cas d'erreur

### "Pushed to wrong branch"

```bash
# Revenir en arrière sur main
git checkout main
git reset --hard origin/main

# Récupérer les commits perdus
git reflog  # Trouver le SHA du commit
git cherry-pick <SHA>
```

### "Committed sensitive data"

```bash
# Si pas encore pushé
git reset --soft HEAD~1
# Retirer le fichier du staging
git reset HEAD <fichier-sensible>

# Si déjà pushé → utiliser git-filter-repo ou BFG Repo Cleaner
# Puis rotater les secrets compromis !
```

### "Merge conflict too complex"

```bash
# Annuler le merge/rebase
git merge --abort
# ou
git rebase --abort

# Recommencer plus prudemment
```

---

## 📊 Vérifier l'état du repo

```bash
# Voir l'historique
git log --oneline --graph --all --decorate

# Voir les branches
git branch -a

# Voir les tags
git tag -l

# Voir les fichiers modifiés
git status --short
```

---

## 🎯 Checklist avant chaque push

- [ ] `git status` → pas de fichiers sensibles
- [ ] `git diff` → vérifier les modifications
- [ ] Tests passent (`npm test` si configuré)
- [ ] Build passe (`npm run build`)
- [ ] Commit message suit la convention
- [ ] Push sur une branche feature (pas directement sur main)

---

## 📚 Ressources

- [Conventional Commits](https://www.conventionalcommits.org/)
- [Git Cheatsheet](https://education.github.com/git-cheat-sheet-education.pdf)
- [GitHub Flow](https://docs.github.com/en/get-started/quickstart/github-flow)
- [Atlassian Git Tutorials](https://www.atlassian.com/git/tutorials)

---

## 🎬 Prochaines étapes

1. ✅ Créer les repos sur GitHub
2. ✅ Pousser le code (`git push -u origin main`)
3. ✅ Configurer les protections de branche
4. ➡️ Connecter à Vercel (frontend)
5. ➡️ Connecter à Railway (backend)

---

**Note** : Remplace `<USERNAME>` par ton nom d'utilisateur GitHub dans toutes les commandes ci-dessus.
