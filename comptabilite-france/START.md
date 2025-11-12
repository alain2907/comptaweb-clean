# 🚀 Démarrage Rapide - Comptabilité France

## 🎯 Option 1 : Mode Développement (recommandé pour tester)

### Démarrer l'application Electron en dev

```bash
# Terminal 1 : Backend
cd backend
npm run start:dev

# Terminal 2 : Frontend
cd frontend
npm run dev

# Attendre que les deux serveurs soient prêts (~5-10 secondes)
# Puis Terminal 3 : Electron
cd ..
electron .
```

**Ou en une seule commande** :

```bash
npm run dev
```

Cela lance automatiquement :
1. Backend NestJS sur http://localhost:3001
2. Frontend Next.js sur http://localhost:3000
3. Application Electron qui se connecte aux serveurs

---

## 📦 Option 2 : Build Production

### 1. Builder tout

```bash
# Backend
cd backend
npm run build

# Frontend
cd ../frontend
npm run build

# Retour à la racine
cd ..
```

### 2. Packager l'application

**macOS** :
```bash
npm run package:mac
```
→ Fichier généré : `dist-electron/Comptabilite France-1.0.0.dmg`

**Windows** :
```bash
npm run package:win
```
→ Fichier généré : `dist-electron/Comptabilite France Setup 1.0.0.exe`

**Linux** :
```bash
npm run package:linux
```
→ Fichier généré : `dist-electron/Comptabilite France-1.0.0.AppImage`

---

## ✅ Prérequis

- **Node.js** >= 18
- **npm** >= 9

Vérifier :
```bash
node --version
npm --version
```

---

## 🔧 Installation des dépendances

Si ce n'est pas déjà fait :

```bash
npm run install-all
```

Cela installe :
- Dépendances racine (Electron)
- Dépendances backend
- Dépendances frontend

---

## 🐛 Troubleshooting

### Erreur "Cannot find module..."

```bash
npm run install-all
```

### Port 3000 ou 3001 déjà utilisé

**Tuer le processus** :

```bash
# macOS/Linux
lsof -ti:3000 | xargs kill -9
lsof -ti:3001 | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### L'application Electron ne se lance pas

Vérifier que le backend et frontend sont bien démarrés :

```bash
# Test backend
curl http://localhost:3001/api/health

# Test frontend
curl http://localhost:3000
```

---

## 📍 Données de l'application

La base de données SQLite sera créée dans :

**macOS/Windows** :
```
~/Documents/ComptabiliteFrance/database.sqlite
```

**Linux** :
```
~/.local/share/comptabilite-france/database.sqlite
```

---

## 🎨 Développement Frontend uniquement

Si vous voulez juste travailler sur le frontend :

```bash
cd frontend
npm run dev
```

Puis ouvrir http://localhost:3000

---

## 🔐 Configuration Firebase

Créer `frontend/.env.local` :

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

---

## 📚 Documentation complète

- **Electron** : Voir [ELECTRON-README.md](ELECTRON-README.md)
- **Installation SaaS** : Voir [INSTALLATION-GUIDE.md](INSTALLATION-GUIDE.md)

---

## 🚀 Next Steps

1. ✅ Lancer l'app en dev : `npm run dev`
2. ✅ Tester les fonctionnalités
3. ✅ Builder pour production : `npm run package:mac`
4. ✅ Distribuer l'application

Bon développement ! 🎉
