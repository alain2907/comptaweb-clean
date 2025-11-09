import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as fs from 'fs';
import * as path from 'path';
import { promisify } from 'util';
import { Ecriture } from '../ecritures/ecriture.entity';

const readFile = promisify(fs.readFile);
const writeFile = promisify(fs.writeFile);
const readdir = promisify(fs.readdir);
const stat = promisify(fs.stat);
const mkdir = promisify(fs.mkdir);
const unlink = promisify(fs.unlink);

@Injectable()
export class BackupService {
  private readonly logger = new Logger(BackupService.name);
  private readonly dbPath = process.env.DB_PATH || path.join(__dirname, '../../data/comptabilite.sqlite');
  private readonly backupDir = process.env.BACKUPS_DIR || path.join(__dirname, '../../backups');
  private readonly maxBackups = 7; // Conserver 7 sauvegardes
  private lastBackupDate: Date | null = null;

  constructor(
    @InjectRepository(Ecriture)
    private ecrituresRepository: Repository<Ecriture>,
  ) {}

  async exportDatabase(): Promise<{ buffer: Buffer; filename: string }> {
    // Lire la base de données
    const buffer = await readFile(this.dbPath);

    // Générer un nom de fichier avec timestamp
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `comptabilite-backup-${timestamp}.sqlite`;

    // Sauvegarder aussi dans le dossier backups
    await this.ensureBackupDir();
    const backupPath = path.join(this.backupDir, filename);
    await writeFile(backupPath, buffer);

    return { buffer, filename };
  }

  async importDatabase(buffer: Buffer): Promise<void> {
    // Sauvegarder l'ancienne base avant de la remplacer
    await this.exportDatabase();

    // Remplacer la base de données
    await writeFile(this.dbPath, buffer);
  }

  async listBackups(): Promise<Array<{ name: string; size: number; date: Date }>> {
    await this.ensureBackupDir();

    try {
      const files = await readdir(this.backupDir);
      const backupFiles = files.filter(file => file.endsWith('.sqlite') || file.endsWith('.db'));

      const backups = await Promise.all(
        backupFiles.map(async (file) => {
          const filePath = path.join(this.backupDir, file);
          const stats = await stat(filePath);
          return {
            name: file,
            size: stats.size,
            date: stats.mtime,
          };
        }),
      );

      // Trier par date décroissante
      return backups.sort((a, b) => b.date.getTime() - a.date.getTime());
    } catch (error) {
      return [];
    }
  }

  private async ensureBackupDir(): Promise<void> {
    try {
      await stat(this.backupDir);
    } catch (error) {
      // Le dossier n'existe pas, on le crée
      await mkdir(this.backupDir, { recursive: true });
    }
  }

  /**
   * Sauvegarde automatique quotidienne à 2h du matin
   * Uniquement si des écritures ont été modifiées depuis la dernière sauvegarde
   */
  @Cron('0 2 * * *', {
    name: 'daily-backup',
    timeZone: 'Europe/Paris',
  })
  async handleDailyBackup() {
    try {
      this.logger.log('Vérification pour sauvegarde automatique...');

      // Vérifier s'il y a eu des modifications depuis la dernière sauvegarde
      const hasChanges = await this.hasRecentChanges();

      if (!hasChanges) {
        this.logger.log('Aucune modification détectée, sauvegarde annulée');
        return;
      }

      // Créer la sauvegarde
      await this.createAutomaticBackup();

      // Nettoyer les anciennes sauvegardes
      await this.cleanOldBackups();

      this.logger.log('Sauvegarde automatique terminée avec succès');
    } catch (error) {
      this.logger.error('Erreur lors de la sauvegarde automatique:', error);
    }
  }

  /**
   * Vérifie s'il y a eu des modifications depuis la dernière sauvegarde
   */
  private async hasRecentChanges(): Promise<boolean> {
    try {
      // Si aucune sauvegarde n'a été faite, on sauvegarde
      if (!this.lastBackupDate) {
        const backups = await this.listBackups();
        if (backups.length === 0) {
          this.logger.log('Aucune sauvegarde existante, création nécessaire');
          return true;
        }
        // Utiliser la date de la dernière sauvegarde
        this.lastBackupDate = backups[0].date;
      }

      // Vérifier si des écritures ont été créées/modifiées depuis la dernière sauvegarde
      const recentEcritures = await this.ecrituresRepository
        .createQueryBuilder('ecriture')
        .where('ecriture.date_creation > :lastBackup OR ecriture.date_modification > :lastBackup', {
          lastBackup: this.lastBackupDate,
        })
        .getCount();

      this.logger.log(`${recentEcritures} écriture(s) modifiée(s) depuis la dernière sauvegarde`);
      return recentEcritures > 0;
    } catch (error) {
      this.logger.error('Erreur lors de la vérification des modifications:', error);
      // En cas d'erreur, on préfère faire la sauvegarde
      return true;
    }
  }

  /**
   * Crée une sauvegarde automatique
   */
  private async createAutomaticBackup(): Promise<void> {
    const { buffer, filename } = await this.exportDatabase();
    this.lastBackupDate = new Date();
    this.logger.log(`Sauvegarde créée: ${filename} (${buffer.length} bytes)`);
  }

  /**
   * Supprime les sauvegardes les plus anciennes pour ne garder que les N dernières
   */
  private async cleanOldBackups(): Promise<void> {
    try {
      const backups = await this.listBackups();

      if (backups.length <= this.maxBackups) {
        this.logger.log(`${backups.length} sauvegarde(s) conservée(s) (max: ${this.maxBackups})`);
        return;
      }

      // Trier par date décroissante et garder uniquement les N premières
      const backupsToDelete = backups.slice(this.maxBackups);

      for (const backup of backupsToDelete) {
        const filePath = path.join(this.backupDir, backup.name);
        await unlink(filePath);
        this.logger.log(`Sauvegarde supprimée: ${backup.name}`);
      }

      this.logger.log(`${backupsToDelete.length} ancienne(s) sauvegarde(s) supprimée(s)`);
    } catch (error) {
      this.logger.error('Erreur lors du nettoyage des anciennes sauvegardes:', error);
    }
  }
}
