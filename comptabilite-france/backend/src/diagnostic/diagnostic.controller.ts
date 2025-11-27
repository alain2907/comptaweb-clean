import { Controller, Get } from '@nestjs/common';
import { exec } from 'child_process';
import { promisify } from 'util';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';

const execAsync = promisify(exec);

@Controller('api/diagnostic')
export class DiagnosticController {
  @Get()
  async getDiagnostic() {
    const homeDir = os.homedir();
    const logsDir = path.join(homeDir, 'Library/Logs/ComptabiliteFrance');

    const result: any = {
      timestamp: new Date().toISOString(),
    };

    // 1. Lire le log d'installation
    try {
      const installLogPath = path.join(logsDir, 'install.log');
      if (fs.existsSync(installLogPath)) {
        result.installLog = fs.readFileSync(installLogPath, 'utf8');
      } else {
        result.installLog = '❌ Fichier install.log non trouvé';
      }
    } catch (error) {
      result.installLog = `❌ Erreur lecture install.log: ${error.message}`;
    }

    // 2. Lire le log du backend (dernières 100 lignes)
    try {
      const backendLogPath = path.join(logsDir, 'backend.log');
      if (fs.existsSync(backendLogPath)) {
        const { stdout } = await execAsync(`tail -100 "${backendLogPath}"`);
        result.backendLog = stdout;
      } else {
        result.backendLog = '❌ Fichier backend.log non trouvé';
      }
    } catch (error) {
      result.backendLog = `❌ Erreur lecture backend.log: ${error.message}`;
    }

    // 3. Lire le log d'erreurs (dernières 100 lignes)
    try {
      const errorLogPath = path.join(logsDir, 'backend-error.log');
      if (fs.existsSync(errorLogPath)) {
        const { stdout } = await execAsync(`tail -100 "${errorLogPath}"`);
        result.backendErrorLog = stdout;
      } else {
        result.backendErrorLog = '✅ Aucun log d\'erreur';
      }
    } catch (error) {
      result.backendErrorLog = `❌ Erreur lecture backend-error.log: ${error.message}`;
    }

    // 4. Vérifier le statut du LaunchAgent
    try {
      const { stdout } = await execAsync(
        'launchctl list | grep com.comptabilite.france',
      );
      result.launchctlStatus = stdout || '✅ Service trouvé';
    } catch (error) {
      result.launchctlStatus =
        '❌ Service de démarrage automatique non trouvé';
    }

    // 5. Version de Node.js
    try {
      const { stdout } = await execAsync('node -v');
      result.nodeVersion = `✅ ${stdout.trim()}`;
    } catch (error) {
      result.nodeVersion = '❌ Node.js non installé';
    }

    // 6. Vérifier si les dossiers existent
    const installDir = path.join(
      homeDir,
      'Library/Application Support/ComptabiliteFrance',
    );
    const dataDir = path.join(homeDir, 'Documents/ComptabiliteFrance');

    result.directories = {
      installDir: fs.existsSync(installDir)
        ? '✅ Existe'
        : '❌ N\'existe pas',
      dataDir: fs.existsSync(dataDir) ? '✅ Existe' : '❌ N\'existe pas',
      database: fs.existsSync(path.join(dataDir, 'database.sqlite'))
        ? '✅ Existe'
        : '❌ N\'existe pas',
    };

    return result;
  }
}
