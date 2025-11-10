import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';
import { GatewayService } from './gateway.service';

/**
 * Gateway WebSocket pour la communication Railway <-> Backend Local
 *
 * Architecture:
 * [Frontend Vercel] → REST → [Railway API]
 *                                  ↕ WebSocket
 *                          [Backend Local SQLite]
 */
@WebSocketGateway({
  cors: {
    origin: '*', // À sécuriser en production
    credentials: true,
  },
  namespace: '/client',
  transports: ['websocket', 'polling'],
  allowEIO3: true, // Compatibilité avec Socket.io v3
})
export class ClientGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private readonly logger = new Logger(ClientGateway.name);

  constructor(private readonly gatewayService: GatewayService) {}

  /**
   * Quand un backend local se connecte
   */
  handleConnection(client: Socket) {
    this.logger.log(`Client connecté: ${client.id}`);
    // Authentifier le client (userId, machineKey, etc.)
    const userId = client.handshake.auth?.userId;
    const machineKey = client.handshake.auth?.machineKey;

    if (!userId || !machineKey) {
      this.logger.warn(`Client ${client.id} rejeté: pas d'authentification`);
      client.disconnect();
      return;
    }

    // Enregistrer le client connecté
    this.gatewayService.registerClient(userId, machineKey, client.id);
    this.logger.log(`Backend local enregistré: userId=${userId}, machine=${machineKey}`);

    client.emit('connected', { message: 'Connecté au serveur Railway' });
  }

  /**
   * Quand un backend local se déconnecte
   */
  handleDisconnect(client: Socket) {
    this.logger.log(`Client déconnecté: ${client.id}`);
    this.gatewayService.unregisterClient(client.id);
  }

  /**
   * Réponse du backend local à une commande
   */
  @SubscribeMessage('command:response')
  handleCommandResponse(
    @MessageBody() data: { commandId: string; result: any; error?: string },
    @ConnectedSocket() client: Socket,
  ) {
    this.logger.log(`Réponse reçue pour commande ${data.commandId}`);
    this.gatewayService.resolveCommand(data.commandId, data.result, data.error);
  }

  /**
   * Ping du backend local pour vérifier qu'il est actif
   */
  @SubscribeMessage('ping')
  handlePing(@ConnectedSocket() client: Socket) {
    this.logger.debug(`Ping reçu de ${client.id}`);
    client.emit('pong', { timestamp: Date.now() });
  }

  /**
   * Envoyer une commande à un backend local spécifique
   */
  async sendCommand(clientId: string, command: string, params: any): Promise<any> {
    return new Promise((resolve, reject) => {
      const commandId = `cmd-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

      // Enregistrer la commande en attente
      this.gatewayService.registerPendingCommand(commandId, resolve, reject);

      // Envoyer la commande au client
      this.server.to(clientId).emit('command:execute', {
        commandId,
        command,
        params,
      });

      this.logger.log(`Commande ${commandId} envoyée au client ${clientId}: ${command}`);

      // Timeout après 30 secondes
      setTimeout(() => {
        reject(new Error('Command timeout'));
      }, 30000);
    });
  }
}
