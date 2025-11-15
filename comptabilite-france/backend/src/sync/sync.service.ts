import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Service de synchronisation entre comptabilite.db et database.sqlite
 *
 * Copie automatiquement comptabilite.db → database.sqlite
 * après chaque écriture comptable
 */
@Injectable()
export class SyncService {
  private readonly logger = new Logger(SyncService.name);
  private isSyncing = false;

  constructor(private configService: ConfigService) {}

  /**
   * Synchroniser comptabilite.db → database.sqlite
   */
  async syncDatabases(): Promise<void> {
    // Éviter les syncs concurrentes
    if (this.isSyncing) {
      this.logger.debug('Sync déjà en cours, skip');
      return;
    }

    try {
      this.isSyncing = true;

      const sourceDb = path.join(
        process.env.HOME || '',
        'Documents/ComptabiliteFrance/comptabilite.db'
      );
      const targetDb = path.join(
        process.env.HOME || '',
        'Documents/ComptabiliteFrance/database.sqlite'
      );

      // Vérifier que la source existe
      if (!fs.existsSync(sourceDb)) {
        this.logger.warn(`Source DB not found: ${sourceDb}`);
        return;
      }

      // Copier
      this.logger.log(`🔄 Sync: ${sourceDb} → ${targetDb}`);
      fs.copyFileSync(sourceDb, targetDb);
      this.logger.log('✅ Sync terminée');
    } catch (error) {
      this.logger.error(`Erreur lors de la sync: ${error.message}`);
    } finally {
      this.isSyncing = false;
    }
  }
}
