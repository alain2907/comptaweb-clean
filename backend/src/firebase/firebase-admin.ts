import { initializeApp, applicationDefault, getApps, App } from 'firebase-admin/app';
import { getAuth, Auth } from 'firebase-admin/auth';

let app: App;
let adminAuth: Auth;

// Initialiser Firebase Admin
if (!getApps().length) {
  // En production, utiliser applicationDefault() qui charge depuis GOOGLE_APPLICATION_CREDENTIALS
  // En dev, vous pouvez charger depuis un fichier JSON
  const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT;

  if (serviceAccount) {
    try {
      const credentials = JSON.parse(serviceAccount);
      app = initializeApp({
        credential: require('firebase-admin').credential.cert(credentials),
      });
    } catch (error) {
      console.error('Erreur parsing FIREBASE_SERVICE_ACCOUNT:', error);
      app = initializeApp({
        credential: applicationDefault(),
      });
    }
  } else {
    // Fallback: utiliser Application Default Credentials
    app = initializeApp({
      credential: applicationDefault(),
    });
  }

  adminAuth = getAuth(app);
}

export { app, adminAuth };
