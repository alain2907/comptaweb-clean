import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { promisify } from 'util';

const readFile = promisify(fs.readFile);
const writeFile = promisify(fs.writeFile);
const readdir = promisify(fs.readdir);
const stat = promisify(fs.stat);
const mkdir = promisify(fs.mkdir);

@Injectable()
export class BackupService {
  private readonly dbPath = path.join(__dirname, '../../comptabilite.db');
  private readonly backupDir = path.join(__dirname, '../../backups');

  async exportDatabase(): Promise<{ buffer: Buffer; filename: string }> {
    // Lire la base de données
    const buffer = await readFile(this.dbPath);

    // Générer un nom de fichier avec timestamp
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `comptabilite-backup-${timestamp}.db`;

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
      const backupFiles = files.filter(file => file.endsWith('.db'));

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
}
