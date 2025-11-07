import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { adminAuth } from '../firebase/firebase-admin';
import { Request } from 'express';

export interface AuthenticatedRequest extends Request {
  user?: {
    uid: string;
    email?: string;
    email_verified?: boolean;
    role?: string;
    [key: string]: any;
  };
}

@Injectable()
export class FirebaseAuthGuard implements CanActivate {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const authHeader = request.headers['authorization'];

    if (!authHeader?.startsWith('Bearer ')) {
      throw new UnauthorizedException('Token manquant');
    }

    const token = authHeader.slice(7);

    try {
      const decodedToken = await adminAuth.verifyIdToken(token);

      // Attacher les informations de l'utilisateur à la requête
      request.user = {
        uid: decodedToken.uid,
        email: decodedToken.email,
        email_verified: decodedToken.email_verified,
        role: decodedToken.role, // Custom claim
        ...decodedToken, // Tous les autres claims
      };

      return true;
    } catch (error) {
      console.error('Erreur vérification token Firebase:', error);
      throw new UnauthorizedException('Token invalide ou expiré');
    }
  }
}
