import { Controller, Get, Res } from '@nestjs/common';
import type { Response } from 'express';
import * as fs from 'fs';
import * as path from 'path';

@Controller('scripts')
export class ScriptsController {
  private readonly scriptsDir: string;

  constructor() {
    // Utiliser la variable d'environnement ou le chemin par défaut
    const envDir = process.env.SCRIPTS_DIR || '../scripts';
    this.scriptsDir = path.isAbsolute(envDir)
      ? envDir
      : path.join(process.cwd(), envDir);

    // Créer le dossier scripts s'il n'existe pas
    if (!fs.existsSync(this.scriptsDir)) {
      fs.mkdirSync(this.scriptsDir, { recursive: true });
    }
  }

  @Get('open-folder')
  async openFolder(@Res() res: Response) {
    try {
      const { exec } = require('child_process');
      const platform = process.platform;

      let command: string;
      if (platform === 'darwin') {
        command = `open "${this.scriptsDir}"`;
      } else if (platform === 'win32') {
        command = `explorer "${this.scriptsDir}"`;
      } else {
        command = `xdg-open "${this.scriptsDir}"`;
      }

      exec(command, (error) => {
        if (error) {
          console.error('Error opening folder:', error);
        }
      });

      return res.json({ success: true, directory: this.scriptsDir });
    } catch (error) {
      console.error('Error opening folder:', error);
      return res.status(500).json({ error: error.message });
    }
  }
}
