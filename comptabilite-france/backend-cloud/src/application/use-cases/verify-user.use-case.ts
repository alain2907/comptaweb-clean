import { Injectable, Inject } from '@nestjs/common';
import type { IAuthService } from '../../domain/ports/auth.port';
import { UserInfo, AUTH_SERVICE_TOKEN } from '../../domain/ports/auth.port';

/**
 * ✅ Use Case: Vérifier et récupérer les infos d'un utilisateur (Application)
 *
 * Contraintes Railway:
 * - Logique métier pure
 * - Utilise IAuthService (interface)
 * - Pas de dépendance à Firebase ou process.env
 */
@Injectable()
export class VerifyUserUseCase {
  constructor(@Inject(AUTH_SERVICE_TOKEN) private authService: IAuthService) {}

  async execute(token: string): Promise<UserInfo> {
    // 1. Vérifier le token
    const decoded = await this.authService.verifyToken(token);

    // 2. Récupérer les infos complètes de l'utilisateur
    const userInfo = await this.authService.getUserInfo(decoded.uid);

    // 3. Logique métier additionnelle (exemple)
    if (!userInfo.emailVerified) {
      console.warn(`⚠️  Utilisateur ${userInfo.email} non vérifié`);
    }

    return userInfo;
  }
}
