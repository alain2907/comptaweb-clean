import { Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { User } from './users/user.entity';
import { License } from './licenses/license.entity';
import * as bcrypt from 'bcrypt';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private dataSource: DataSource,
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(License)
    private licensesRepository: Repository<License>,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('health')
  getHealth() {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }

  @Post('init-db')
  async initDatabase() {
    try {
      // Créer les tables si elles n'existent pas
      await this.dataSource.synchronize();

      // Créer un utilisateur admin par défaut
      const existingAdmin = await this.usersRepository.findOne({
        where: { email: 'admin@compta.fr' },
      });

      if (!existingAdmin) {
        const hashedPassword = await bcrypt.hash('Admin123456', 10);
        const admin = this.usersRepository.create({
          email: 'admin@compta.fr',
          password: hashedPassword,
          firstName: 'Admin',
          lastName: 'Compta',
        });

        await this.usersRepository.save(admin);

        // Créer une licence active pour l'admin
        const license = this.licensesRepository.create({
          userId: admin.id,
          status: 'active' as any,
          plan: 'pro' as any,
          expiresAt: new Date('2099-12-31'),
          activatedAt: new Date(),
        });

        await this.licensesRepository.save(license);

        return {
          success: true,
          message: 'Base de données initialisée avec succès',
          admin: {
            email: admin.email,
            password: 'Admin123456',
          },
        };
      }

      return {
        success: true,
        message: 'La base de données est déjà initialisée',
      };
    } catch (error) {
      return {
        success: false,
        message: 'Erreur lors de l\'initialisation',
        error: error.message,
      };
    }
  }
}
