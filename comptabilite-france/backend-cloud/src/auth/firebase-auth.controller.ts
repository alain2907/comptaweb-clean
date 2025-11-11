import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FirebaseAuthGuard } from './firebase.guard';
import { User } from '../users/user.entity';
import { License, LicenseStatus, LicensePlan } from '../licenses/license.entity';

@Controller('firebase-auth')
export class FirebaseAuthController {
  constructor(
    @InjectRepository(User) private users: Repository<User>,
    @InjectRepository(License) private licenses: Repository<License>,
  ) {}

  @UseGuards(FirebaseAuthGuard)
  @Get('me')
  async me(@Req() req: any) {
    const { uid, email } = req.user as { uid: string; email: string };

    // Chercher ou créer l'utilisateur
    let user = await this.users.findOne({
      where: { firebase_uid: uid },
      relations: ['licenses']
    });

    if (!user) {
      // Vérifier si un user existe déjà avec cet email (créé via JWT)
      const existingUser = await this.users.findOne({ where: { email } });

      if (existingUser) {
        // Mettre à jour le user existant avec le firebase_uid
        console.log(`🔗 Association Firebase UID à utilisateur existant: ${email}`);
        existingUser.firebase_uid = uid;
        user = await this.users.save(existingUser);
      } else {
        // Créer un nouvel utilisateur
        console.log(`📝 Création nouvel utilisateur Firebase: ${email}`);
        user = this.users.create({
          firebase_uid: uid,
          email,
          isActive: true
        });
        user = await this.users.save(user);

        // Créer une licence par défaut (30 jours trial)
        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + 30);

        const license = this.licenses.create({
          userId: user.id,
          status: LicenseStatus.TRIAL,
          plan: LicensePlan.FREE,
          expiresAt,
          activatedAt: new Date(),
        });

        await this.licenses.save(license);
        console.log(`✅ Licence Firebase créée pour ${email} (expire: ${expiresAt.toISOString()})`);
      }
    }

    // Récupérer la licence la plus récente
    const license = await this.licenses.findOne({
      where: { userId: user.id },
      order: { createdAt: 'DESC' },
    });

    return {
      user: {
        id: user.id,
        email: user.email,
        firebase_uid: user.firebase_uid,
      },
      license: license ? {
        status: license.status,
        plan: license.plan,
        expiresAt: license.expiresAt,
      } : null,
    };
  }
}
