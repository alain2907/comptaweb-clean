import { Controller, Get, Res } from '@nestjs/common';
import type { Response } from 'express';
import * as fs from 'fs';
import * as path from 'path';

@Controller('uploads')
export class UploadsController {
  private readonly uploadsDir: string;

  constructor() {
    // Utiliser la variable d'environnement ou le chemin par défaut
    const envDir = process.env.UPLOADS_DIR || '../uploads';
    this.uploadsDir = path.isAbsolute(envDir)
      ? envDir
      : path.join(process.cwd(), envDir);

    // Créer le dossier uploads s'il n'existe pas
    if (!fs.existsSync(this.uploadsDir)) {
      fs.mkdirSync(this.uploadsDir, { recursive: true });
    }
  }

  @Get('open-folder')
  async openFolder(@Res() res: Response) {
    try {
      const { exec } = require('child_process');
      const platform = process.platform;

      let command: string;
      if (platform === 'darwin') {
        command = `open "${this.uploadsDir}"`;
      } else if (platform === 'win32') {
        command = `explorer "${this.uploadsDir}"`;
      } else {
        command = `xdg-open "${this.uploadsDir}"`;
      }

      exec(command, (error) => {
        if (error) {
          console.error('Error opening folder:', error);
        }
      });

      return res.json({ success: true, directory: this.uploadsDir });
    } catch (error) {
      console.error('Error opening folder:', error);
      return res.status(500).json({ error: error.message });
    }
  }
}
