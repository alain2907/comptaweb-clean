/**
 * Port d'authentification (Domain Layer)
 *
 * Interface pure sans dépendance externe
 * Implémentée dans l'infrastructure
 */

export interface DecodedToken {
  uid: string;
  email: string;
  emailVerified?: boolean;
}

export interface UserInfo {
  uid: string;
  email: string;
  displayName?: string;
  emailVerified: boolean;
  createdAt?: Date;
}

export interface IAuthService {
  /**
   * Vérifier un token d'authentification
   */
  verifyToken(token: string): Promise<DecodedToken>;

  /**
   * Récupérer les informations d'un utilisateur
   */
  getUserInfo(uid: string): Promise<UserInfo>;

  /**
   * Créer un nouvel utilisateur
   */
  createUser(email: string, password: string, displayName?: string): Promise<UserInfo>;

  /**
   * Supprimer un utilisateur
   */
  deleteUser(uid: string): Promise<void>;
}

// Token pour injection de dépendance
export const AUTH_SERVICE_TOKEN = 'IAuthService';
