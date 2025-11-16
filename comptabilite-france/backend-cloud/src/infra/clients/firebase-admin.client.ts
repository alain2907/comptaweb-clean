import { Injectable, OnModuleInit } from '@nestjs/common';
import * as admin from 'firebase-admin';
import { AppConfigService } from '../config/app-config.service';

/**
 * ✅ Client Firebase Admin (Infrastructure)
 *
 * Contraintes Railway:
 * - Utilise AppConfigService (pas de process.env direct)
 * - Initialise Firebase Admin SDK
 * - Fournit l'instance admin aux autres services
 */
@Injectable()
export class FirebaseAdminClient implements OnModuleInit {
  private app: admin.app.App | null = null;

  constructor(private config: AppConfigService) {}

  async onModuleInit() {
    if (!this.config.hasFirebaseCredentials()) {
      console.warn('⚠️  Firebase credentials manquantes - Auth désactivée');
      return;
    }

    try {
      this.app = admin.initializeApp({
        credential: admin.credential.cert({
          projectId: this.config.getFirebaseProjectId(),
          clientEmail: this.config.getFirebaseClientEmail(),
          privateKey: this.config.getFirebasePrivateKey(),
        }),
      });

      console.log('✅ Firebase Admin SDK initialized');
    } catch (error) {
      console.error('❌ Firebase Admin SDK initialization failed:', error);
      throw error;
    }
  }

  /**
   * Récupérer l'instance Firebase Admin
   */
  getApp(): admin.app.App {
    if (!this.app) {
      throw new Error('Firebase Admin SDK non initialisé');
    }
    return this.app;
  }

  /**
   * Vérifier un token Firebase
   */
  async verifyIdToken(token: string): Promise<admin.auth.DecodedIdToken> {
    return this.getApp().auth().verifyIdToken(token);
  }

  /**
   * Récupérer un utilisateur par UID
   */
  async getUser(uid: string): Promise<admin.auth.UserRecord> {
    return this.getApp().auth().getUser(uid);
  }

  /**
   * Créer un utilisateur
   */
  async createUser(userData: {
    email: string;
    password: string;
    displayName?: string;
  }): Promise<admin.auth.UserRecord> {
    return this.getApp().auth().createUser(userData);
  }

  /**
   * Supprimer un utilisateur
   */
  async deleteUser(uid: string): Promise<void> {
    return this.getApp().auth().deleteUser(uid);
  }
}
