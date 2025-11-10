import { Injectable, Logger } from '@nestjs/common';

interface ConnectedClient {
  userId: string;
  machineKey: string;
  socketId: string;
  connectedAt: Date;
}

interface PendingCommand {
  resolve: (value: any) => void;
  reject: (error: Error) => void;
  timestamp: Date;
}

@Injectable()
export class GatewayService {
  private readonly logger = new Logger(GatewayService.name);

  // Map des clients connectés: socketId -> client info
  private connectedClients = new Map<string, ConnectedClient>();

  // Map des commandes en attente: commandId -> Promise handlers
  private pendingCommands = new Map<string, PendingCommand>();

  /**
   * Enregistrer un nouveau client connecté
   */
  registerClient(userId: string, machineKey: string, socketId: string) {
    this.connectedClients.set(socketId, {
      userId,
      machineKey,
      socketId,
      connectedAt: new Date(),
    });
    this.logger.log(`Client enregistré: ${socketId} (user=${userId})`);
  }

  /**
   * Supprimer un client déconnecté
   */
  unregisterClient(socketId: string) {
    const client = this.connectedClients.get(socketId);
    if (client) {
      this.logger.log(`Client désenregistré: ${socketId} (user=${client.userId})`);
      this.connectedClients.delete(socketId);
    }
  }

  /**
   * Obtenir le socketId d'un client par userId
   */
  getClientSocketId(userId: string): string | null {
    for (const [socketId, client] of this.connectedClients.entries()) {
      if (client.userId === userId) {
        return socketId;
      }
    }
    return null;
  }

  /**
   * Vérifier si un client est connecté
   */
  isClientConnected(userId: string): boolean {
    return this.getClientSocketId(userId) !== null;
  }

  /**
   * Obtenir tous les clients connectés
   */
  getConnectedClients(): ConnectedClient[] {
    return Array.from(this.connectedClients.values());
  }

  /**
   * Obtenir tous les socketIds pour un userId donné
   */
  getClientsByUserId(userId: string): string[] {
    const socketIds: string[] = [];
    for (const [socketId, client] of this.connectedClients.entries()) {
      if (client.userId === userId) {
        socketIds.push(socketId);
      }
    }
    return socketIds;
  }

  /**
   * Enregistrer une commande en attente de réponse
   */
  registerPendingCommand(
    commandId: string,
    resolve: (value: any) => void,
    reject: (error: Error) => void,
  ) {
    this.pendingCommands.set(commandId, {
      resolve,
      reject,
      timestamp: new Date(),
    });
    this.logger.debug(`Commande en attente: ${commandId}`);
  }

  /**
   * Résoudre une commande avec son résultat
   */
  resolveCommand(commandId: string, result: any, error?: string) {
    const pending = this.pendingCommands.get(commandId);
    if (pending) {
      if (error) {
        pending.reject(new Error(error));
      } else {
        pending.resolve(result);
      }
      this.pendingCommands.delete(commandId);
      this.logger.debug(`Commande résolue: ${commandId}`);
    } else {
      this.logger.warn(`Commande inconnue: ${commandId}`);
    }
  }

  /**
   * Nettoyer les commandes expirées (> 1 minute)
   */
  cleanupExpiredCommands() {
    const now = Date.now();
    const expiredThreshold = 60000; // 1 minute

    for (const [commandId, pending] of this.pendingCommands.entries()) {
      if (now - pending.timestamp.getTime() > expiredThreshold) {
        pending.reject(new Error('Command expired'));
        this.pendingCommands.delete(commandId);
        this.logger.warn(`Commande expirée: ${commandId}`);
      }
    }
  }
}
