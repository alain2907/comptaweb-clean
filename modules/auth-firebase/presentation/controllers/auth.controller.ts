import { Controller, Get, Post, Body, Req, UseGuards, HttpCode } from '@nestjs/common';
import { VerifyUserUseCase } from '../../application/use-cases/verify-user.use-case';
import { FirebaseAuthGuard } from '../guards/firebase-auth.guard';

/**
 * ✅ Contrôleur d'authentification (Presentation)
 *
 * Contraintes Railway:
 * - Utilise les use cases (pas de logique métier ici)
 * - Utilise le guard pour protéger les routes
 * - Transforme les requêtes HTTP en appels use cases
 */
@Controller('api/auth')
export class AuthController {
  constructor(private verifyUserUseCase: VerifyUserUseCase) {}

  /**
   * GET /api/auth/me
   * Récupérer les infos de l'utilisateur connecté
   */
  @UseGuards(FirebaseAuthGuard)
  @Get('me')
  async getCurrentUser(@Req() req: any) {
    const { uid } = req.user;

    const userInfo = await this.verifyUserUseCase.execute(
      req.headers['authorization'].substring(7),
    );

    return {
      user: {
        uid: userInfo.uid,
        email: userInfo.email,
        displayName: userInfo.displayName,
        emailVerified: userInfo.emailVerified,
      },
    };
  }

  /**
   * POST /api/auth/verify-token
   * Vérifier un token Firebase
   */
  @Post('verify-token')
  @HttpCode(200)
  async verifyToken(@Body('token') token: string) {
    const userInfo = await this.verifyUserUseCase.execute(token);

    return {
      valid: true,
      user: {
        uid: userInfo.uid,
        email: userInfo.email,
      },
    };
  }
}
