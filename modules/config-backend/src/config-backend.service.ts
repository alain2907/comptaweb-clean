import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as fs from 'fs';
import * as path from 'path';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

@Injectable()
export class ConfigBackendService {
  private readonly logger = new Logger(ConfigBackendService.name);

  constructor(private configService: ConfigService) {}

  /**
   * Récupère le statut de connexion actuel
   */
  async getConnectionStatus() {
    const userId = this.configService.get<string>('USER_ID', 'not-configured');
    const machineKey = this.configService.get<string>('MACHINE_KEY', 'not-configured');
    const cloudApiUrl = this.configService.get<string>('CLOUD_API_URL', '');

    return {
      configured: userId !== 'not-configured' && userId !== 'test-user-1',
      userId,
      machineKey,
      cloudApiUrl,
      isTestMode: userId === 'test-user-1',
    };
  }

  /**
   * Met à jour la configuration USER_ID dans le fichier .env
   */
  async updateUserConfig(firebaseUid: string): Promise<void> {
    const envPath = path.join(process.cwd(), '.env');

    this.logger.log(`Mise à jour de USER_ID avec: ${firebaseUid}`);

    try {
      // Lire le fichier .env
      let envContent = fs.readFileSync(envPath, 'utf-8');

      // Générer une nouvelle machine key unique
      const machineKey = this.generateMachineKey();

      // Remplacer USER_ID
      if (envContent.includes('USER_ID=')) {
        envContent = envContent.replace(/USER_ID=.*/g, `USER_ID=${firebaseUid}`);
      } else {
        envContent += `\nUSER_ID=${firebaseUid}`;
      }

      // Remplacer MACHINE_KEY
      if (envContent.includes('MACHINE_KEY=')) {
        envContent = envContent.replace(/MACHINE_KEY=.*/g, `MACHINE_KEY=${machineKey}`);
      } else {
        envContent += `\nMACHINE_KEY=${machineKey}`;
      }

      // Sauvegarder
      fs.writeFileSync(envPath, envContent, 'utf-8');

      this.logger.log('Configuration mise à jour avec succès');

      // Redémarrer automatiquement après 2 secondes
      setTimeout(() => {
        this.restartBackend();
      }, 2000);
    } catch (error) {
      this.logger.error(`Erreur lors de la mise à jour: ${error.message}`);
      throw error;
    }
  }

  /**
   * Redémarre le backend
   */
  async restartBackend(): Promise<void> {
    this.logger.log('Redémarrage du backend...');

    // En mode développement (npm run start:dev avec nodemon/nest watch)
    // Tuer le processus actuel va déclencher un redémarrage automatique
    setTimeout(() => {
      process.exit(0); // Exit propre, nodemon/PM2 va relancer
    }, 500);
  }

  /**
   * Génère une clé machine unique
   */
  private generateMachineKey(): string {
    const randomStr = Math.random().toString(36).substring(2, 15);
    const timestamp = Date.now().toString(36);
    return `machine-${timestamp}-${randomStr}`;
  }
}
