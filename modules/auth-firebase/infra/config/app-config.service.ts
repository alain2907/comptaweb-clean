import { Injectable } from '@nestjs/common';

/**
 * ✅ SEUL SERVICE AUTORISÉ À LIRE process.env
 *
 * Contraintes Railway:
 * - Centralise TOUTE la configuration
 * - Tous les autres services passent par ce service
 * - Jamais de process.env hors de ce fichier
 */
@Injectable()
export class AppConfigService {
  // ==========================================
  // Environment
  // ==========================================

  getNodeEnv(): string {
    return process.env.NODE_ENV || 'development';
  }

  isProduction(): boolean {
    return this.getNodeEnv() === 'production';
  }

  isDevelopment(): boolean {
    return this.getNodeEnv() === 'development';
  }

  // ==========================================
  // Server
  // ==========================================

  getPort(): number {
    return parseInt(process.env.PORT || '3005', 10);
  }

  // ==========================================
  // Database
  // ==========================================

  isDatabaseEnabled(): boolean {
    return process.env.ENABLE_DATABASE === 'true';
  }

  getDatabaseUrl(): string | undefined {
    return process.env.DATABASE_URL;
  }

  // ==========================================
  // Firebase Admin SDK
  // ==========================================

  getFirebaseProjectId(): string {
    return process.env.FIREBASE_PROJECT_ID || '';
  }

  getFirebaseClientEmail(): string {
    return process.env.FIREBASE_CLIENT_EMAIL || '';
  }

  getFirebasePrivateKey(): string {
    const key = process.env.FIREBASE_PRIVATE_KEY || '';
    // Remplacer les \n littéraux par de vrais retours à la ligne
    return key.replace(/\\n/g, '\n');
  }

  hasFirebaseCredentials(): boolean {
    return !!(
      this.getFirebaseProjectId() &&
      this.getFirebaseClientEmail() &&
      this.getFirebasePrivateKey()
    );
  }

  // ==========================================
  // CORS
  // ==========================================

  getCorsOrigins(): string[] {
    try {
      const origins = process.env.CORS_ORIGINS;
      return origins ? JSON.parse(origins) : ['http://localhost:3000'];
    } catch {
      return ['http://localhost:3000'];
    }
  }

  // ==========================================
  // Railway
  // ==========================================

  getRailwayEnvironmentName(): string | undefined {
    return process.env.RAILWAY_ENVIRONMENT_NAME;
  }

  getRailwayServiceName(): string | undefined {
    return process.env.RAILWAY_SERVICE_NAME;
  }

  isRailwayEnvironment(): boolean {
    return !!process.env.RAILWAY_ENVIRONMENT_NAME;
  }
}
