const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');
const { spawn } = require('child_process');
const isDev = require('electron-is-dev');

let mainWindow;
let backendProcess;
let frontendProcess;

// Chemin vers les données utilisateur
const userDataPath = path.join(app.getPath('documents'), 'ComptabiliteFrance');
const fs = require('fs');

// Créer le dossier de données s'il n'existe pas
if (!fs.existsSync(userDataPath)) {
  fs.mkdirSync(userDataPath, { recursive: true });
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1024,
    minHeight: 768,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
    },
    icon: path.join(__dirname, '../assets/icon.png'),
    title: 'Comptabilité France',
    backgroundColor: '#ffffff',
    show: false, // Ne pas montrer la fenêtre tant qu'elle n'est pas prête
  });

  // Toujours se connecter au serveur Next.js local (même en production)
  const startURL = 'http://localhost:3000';

  // Attendre que le serveur Next.js soit prêt (avec limite de tentatives)
  let retryCount = 0;
  const maxRetries = 30; // Maximum 30 secondes

  const loadURL = () => {
    mainWindow.loadURL(startURL)
      .then(() => {
        mainWindow.show();
        mainWindow.focus();
      })
      .catch((err) => {
        retryCount++;
        if (retryCount < maxRetries) {
          console.error(`Failed to load URL (${retryCount}/${maxRetries}), retrying...`, err);
          setTimeout(loadURL, 1000);
        } else {
          console.error('Max retries reached. Could not connect to Next.js server.');
          const { dialog } = require('electron');
          dialog.showErrorBox(
            'Erreur de démarrage',
            'Impossible de démarrer l\'application. Veuillez réessayer.'
          );
          app.quit();
        }
      });
  };

  setTimeout(loadURL, isDev ? 3000 : 5000);

  // Menu personnalisé
  const template = [
    {
      label: 'Fichier',
      submenu: [
        {
          label: 'Nouvelle entreprise',
          accelerator: 'CmdOrCtrl+N',
          click: () => {
            mainWindow.webContents.send('new-company');
          },
        },
        { type: 'separator' },
        {
          label: 'Exporter FEC',
          click: () => {
            mainWindow.webContents.send('export-fec');
          },
        },
        { type: 'separator' },
        {
          label: 'Quitter',
          accelerator: 'CmdOrCtrl+Q',
          click: () => {
            app.quit();
          },
        },
      ],
    },
    {
      label: 'Édition',
      submenu: [
        { role: 'undo', label: 'Annuler' },
        { role: 'redo', label: 'Rétablir' },
        { type: 'separator' },
        { role: 'cut', label: 'Couper' },
        { role: 'copy', label: 'Copier' },
        { role: 'paste', label: 'Coller' },
        { role: 'selectAll', label: 'Tout sélectionner' },
      ],
    },
    {
      label: 'Affichage',
      submenu: [
        { role: 'reload', label: 'Actualiser' },
        { role: 'toggleDevTools', label: 'Outils de développement' },
        { type: 'separator' },
        { role: 'resetZoom', label: 'Zoom par défaut' },
        { role: 'zoomIn', label: 'Zoomer' },
        { role: 'zoomOut', label: 'Dézoomer' },
        { type: 'separator' },
        { role: 'togglefullscreen', label: 'Plein écran' },
      ],
    },
    {
      label: 'Aide',
      submenu: [
        {
          label: 'Documentation',
          click: async () => {
            const { shell } = require('electron');
            await shell.openExternal('https://docs.comptabilite-france.fr');
          },
        },
        { type: 'separator' },
        {
          label: 'À propos',
          click: () => {
            mainWindow.webContents.send('show-about');
          },
        },
      ],
    },
  ];

  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  // Ouvrir les liens externes dans le navigateur
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    require('electron').shell.openExternal(url);
    return { action: 'deny' };
  });
}

function startBackend() {
  // Chemin vers le backend (différent selon dev/prod)
  const backendPath = isDev
    ? path.join(__dirname, '..', 'backend')
    : path.join(process.resourcesPath, 'backend', 'main.js');

  // En dev: utiliser npm run start:dev, en prod: node main.js
  const command = isDev ? 'npm' : 'node';
  const args = isDev ? ['run', 'start:dev'] : [backendPath];

  backendProcess = spawn(command, args, {
    cwd: isDev ? backendPath : undefined,
    env: {
      ...process.env,
      NODE_ENV: isDev ? 'development' : 'production',
      DB_PATH: path.join(userDataPath, 'database.sqlite'),
      PORT: '3001',
    },
    shell: true,
  });

  backendProcess.stdout.on('data', (data) => {
    console.log(`Backend: ${data}`);
  });

  backendProcess.stderr.on('data', (data) => {
    console.error(`Backend Error: ${data}`);
  });

  backendProcess.on('close', (code) => {
    console.log(`Backend process exited with code ${code}`);
    if (code !== 0 && code !== null) {
      console.error('Backend crashed, quitting app');
      app.quit();
    }
  });

  backendProcess.on('error', (err) => {
    console.error('Failed to start backend:', err);
    const { dialog } = require('electron');
    dialog.showErrorBox(
      'Erreur de démarrage',
      `Impossible de démarrer le serveur backend: ${err.message}`
    );
    app.quit();
  });
}

function startFrontend() {
  // Chemin vers le frontend (différent selon dev/prod)
  const frontendPath = isDev
    ? path.join(__dirname, '..', 'frontend')
    : path.join(process.resourcesPath, 'frontend');

  // En dev: npm run dev, en prod: npx next start
  const command = isDev ? 'npm' : 'npx';
  const args = isDev ? ['run', 'dev'] : ['next', 'start', '-p', '3000'];

  frontendProcess = spawn(command, args, {
    cwd: frontendPath,
    env: {
      ...process.env,
      NODE_ENV: isDev ? 'development' : 'production',
      NEXT_PUBLIC_API_URL: 'http://localhost:3001',
    },
    shell: true,
  });

  frontendProcess.stdout.on('data', (data) => {
    console.log(`Frontend: ${data}`);
  });

  frontendProcess.stderr.on('data', (data) => {
    console.error(`Frontend Error: ${data}`);
  });

  frontendProcess.on('close', (code) => {
    console.log(`Frontend process exited with code ${code}`);
    if (code !== 0 && code !== null) {
      console.error('Frontend crashed, quitting app');
      app.quit();
    }
  });

  frontendProcess.on('error', (err) => {
    console.error('Failed to start frontend:', err);
    const { dialog } = require('electron');
    dialog.showErrorBox(
      'Erreur de démarrage',
      `Impossible de démarrer le serveur frontend: ${err.message}`
    );
    app.quit();
  });
}

app.whenReady().then(() => {
  startBackend();
  startFrontend();
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('before-quit', () => {
  if (backendProcess) {
    backendProcess.kill();
  }
  if (frontendProcess) {
    frontendProcess.kill();
  }
});

app.on('will-quit', () => {
  if (backendProcess) {
    backendProcess.kill();
  }
  if (frontendProcess) {
    frontendProcess.kill();
  }
});
