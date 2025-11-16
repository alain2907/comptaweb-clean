import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
  Inject,
} from '@nestjs/common';
import type { IAuthService } from '../../domain/ports/auth.port';
import { AUTH_SERVICE_TOKEN } from '../../domain/ports/auth.port';

/**
 * ✅ Guard d'authentification Firebase (Presentation)
 *
 * Contraintes Railway:
 * - Utilise IAuthService (interface domain)
 * - Pas de dépendance directe à Firebase
 * - Injecte les infos user dans req.user
 */
@Injectable()
export class FirebaseAuthGuard implements CanActivate {
  constructor(@Inject(AUTH_SERVICE_TOKEN) private authService: IAuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest();
    const auth = req.headers['authorization'] as string | undefined;

    if (!auth || !auth.startsWith('Bearer ')) {
      throw new UnauthorizedException('Missing bearer token');
    }

    const token = auth.substring(7);

    try {
      const decoded = await this.authService.verifyToken(token);

      // Injecter les infos user dans la requête
      req.user = {
        uid: decoded.uid,
        email: decoded.email,
      };

      return true;
    } catch (error) {
      console.error('Firebase token verification failed:', error);
      throw new UnauthorizedException('Invalid token');
    }
  }
}
