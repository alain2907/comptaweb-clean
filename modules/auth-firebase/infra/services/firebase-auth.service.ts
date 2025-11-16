import { Injectable } from '@nestjs/common';
import { FirebaseAdminClient } from '../clients/firebase-admin.client';
import { IAuthService, DecodedToken, UserInfo } from '../../domain/ports/auth.port';

/**
 * ✅ Implémentation Firebase du port IAuthService (Infrastructure)
 *
 * Contraintes Railway:
 * - Implémente l'interface du domain
 * - Utilise FirebaseAdminClient (pas de process.env)
 * - Transforme les types Firebase en types domain
 */
@Injectable()
export class FirebaseAuthService implements IAuthService {
  constructor(private firebaseClient: FirebaseAdminClient) {}

  async verifyToken(token: string): Promise<DecodedToken> {
    const decoded = await this.firebaseClient.verifyIdToken(token);

    return {
      uid: decoded.uid,
      email: decoded.email || '',
      emailVerified: decoded.email_verified,
    };
  }

  async getUserInfo(uid: string): Promise<UserInfo> {
    const user = await this.firebaseClient.getUser(uid);

    return {
      uid: user.uid,
      email: user.email || '',
      displayName: user.displayName,
      emailVerified: user.emailVerified,
      createdAt: user.metadata.creationTime
        ? new Date(user.metadata.creationTime)
        : undefined,
    };
  }

  async createUser(
    email: string,
    password: string,
    displayName?: string,
  ): Promise<UserInfo> {
    const user = await this.firebaseClient.createUser({
      email,
      password,
      displayName,
    });

    return {
      uid: user.uid,
      email: user.email || '',
      displayName: user.displayName,
      emailVerified: user.emailVerified,
      createdAt: user.metadata.creationTime
        ? new Date(user.metadata.creationTime)
        : undefined,
    };
  }

  async deleteUser(uid: string): Promise<void> {
    await this.firebaseClient.deleteUser(uid);
  }
}
