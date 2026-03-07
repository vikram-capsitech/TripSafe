/**
 * Socket.IO Client – Realtime communication manager
 * Placeholder: connect/disconnect/emit/subscribe helpers.
 */
import Config from 'react-native-config';
import { io, Socket } from 'socket.io-client';

import { SecureStorage } from '@services/storage/secure';

const SOCKET_URL = Config.SOCKET_URL ?? 'http://localhost:3001';

class SocketManager {
  private socket: Socket | null = null;

  /** Connect to the Socket.IO server with JWT authentication */
  async connect(): Promise<void> {
    if (this.socket?.connected) return;

    const token = await SecureStorage.getToken();

    this.socket = io(SOCKET_URL, {
      transports: ['websocket'],
      auth: { token },
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 2000,
    });

    this.socket.on('connect', () => {
      console.warn('[Socket] Connected:', this.socket?.id);
    });

    this.socket.on('disconnect', reason => {
      console.warn('[Socket] Disconnected:', reason);
    });

    this.socket.on('connect_error', err => {
      console.error('[Socket] Connection error:', err.message);
    });
  }

  /** Disconnect from the server */
  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  /** Emit an event with optional payload */
  emit<T = unknown>(event: string, data?: T): void {
    if (!this.socket?.connected) {
      console.warn('[Socket] Not connected – cannot emit:', event);
      return;
    }
    this.socket.emit(event, data);
  }

  /** Subscribe to an event */
  on<T = unknown>(event: string, callback: (data: T) => void): void {
    this.socket?.on(event, callback as (...args: unknown[]) => void);
  }

  /** Unsubscribe from an event */
  off(event: string): void {
    this.socket?.off(event);
  }

  /** Check if currently connected */
  isConnected(): boolean {
    return this.socket?.connected ?? false;
  }
}

export const socketManager = new SocketManager();
