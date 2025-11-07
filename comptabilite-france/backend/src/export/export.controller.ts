import { Controller, Post, Get, Body, Res } from '@nestjs/common';
import type { Response } from 'express';
import * as fs from 'fs';
import * as path from 'path';

@Controller('export')
export class ExportController {
  private readonly exportDir: string;

  constructor() {
    // Utiliser la variable d'environnement ou le chemin par défaut
    const envDir = process.env.EXPORTS_DIR || '../exports';
    this.exportDir = path.isAbsolute(envDir)
      ? envDir
      : path.join(process.cwd(), envDir);

    // Créer le dossier exports s'il n'existe pas
    if (!fs.existsSync(this.exportDir)) {
      fs.mkdirSync(this.exportDir, { recursive: true });
    }
  }

  @Post('csv')
  async exportCSV(
    @Body() body: { filename: string; content: string },
    @Res() res: Response,
  ) {
    try {
      const { filename, content } = body;

      if (!filename || !content) {
        return res.status(400).json({ error: 'Filename and content required' });
      }

      // Nettoyer le nom de fichier
      const cleanFilename = filename.replace(/[^a-z0-9_\-\.]/gi, '_');
      const filepath = path.join(this.exportDir, cleanFilename);

      // Écrire le fichier avec BOM UTF-8
      fs.writeFileSync(filepath, '\ufeff' + content, 'utf8');

      return res.json({
        success: true,
        filepath,
        filename: cleanFilename,
      });
    } catch (error) {
      console.error('Error exporting CSV:', error);
      return res.status(500).json({ error: error.message });
    }
  }

  @Get('list')
  async listExports(@Res() res: Response) {
    try {
      const files = fs.readdirSync(this.exportDir);
      const csvFiles = files
        .filter((f) => f.endsWith('.csv'))
        .map((f) => {
          const filepath = path.join(this.exportDir, f);
          const stats = fs.statSync(filepath);
          return {
            filename: f,
            size: stats.size,
            created: stats.birthtime,
            modified: stats.mtime,
          };
        })
        .sort((a, b) => b.modified.getTime() - a.modified.getTime());

      return res.json({ files: csvFiles, directory: this.exportDir });
    } catch (error) {
      console.error('Error listing exports:', error);
      return res.status(500).json({ error: error.message });
    }
  }

  @Get('open-folder')
  async openFolder(@Res() res: Response) {
    try {
      const { exec } = require('child_process');
      const platform = process.platform;

      let command: string;
      if (platform === 'darwin') {
        command = `open "${this.exportDir}"`;
      } else if (platform === 'win32') {
        command = `explorer "${this.exportDir}"`;
      } else {
        command = `xdg-open "${this.exportDir}"`;
      }

      exec(command, (error) => {
        if (error) {
          console.error('Error opening folder:', error);
        }
      });

      return res.json({ success: true, directory: this.exportDir });
    } catch (error) {
      console.error('Error opening folder:', error);
      return res.status(500).json({ error: error.message });
    }
  }
}
