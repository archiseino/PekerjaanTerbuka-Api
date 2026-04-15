import amqlib from 'amqplib';
import logger from '@/utils/logger';

const buildAmqpUrl = (): string => {
  // AMQP_URL/RABBITMQ_URL can override all split variables when provided.
  const explicitUrl = process.env['AMQP_URL'] || process.env['RABBITMQ_URL'];
  if (explicitUrl) {
    return explicitUrl;
  }

  const host = process.env['RABBITMQ_HOST'] || 'localhost';
  const port = process.env['RABBITMQ_PORT'] || '5672';
  const user = process.env['RABBITMQ_USER'];
  const password = process.env['RABBITMQ_PASSWORD'];

  if (user && password) {
    return `amqp://${encodeURIComponent(user)}:${encodeURIComponent(password)}@${host}:${port}`;
  }

  return `amqp://${host}:${port}`;
};

class QueueService {
  private _connection: Awaited<ReturnType<typeof amqlib.connect>> | null = null;

  private _channel: amqlib.Channel | null = null;

  private _connectPromise: Promise<void> | null = null;

  constructor() {
    this.registerShutdownHooks();
  }

  private registerShutdownHooks() {
    console.log('Registering shutdown hooks for RabbitMQ connection');
    const cleanup = () => {
      console.log('Shutting down RabbitMQ connection');
      void this.close();
    };

    process.once('SIGINT', cleanup);
    process.once('SIGTERM', cleanup);
  }

  private resetConnectionState() {
    this._channel = null;
    this._connection = null;
    this._connectPromise = null;
  }

  private async ensureChannel(): Promise<amqlib.Channel> {
    if (this._channel) {
      return this._channel;
    }

    // Autofunction to initialize connection and channel if not already done.
    // This ensures that multiple concurrent calls to ensureChannel() will wait on the same initialization process.
    if (!this._connectPromise) {
      this._connectPromise = (async () => {
        const connection = await amqlib.connect(buildAmqpUrl());
        const channel = await connection.createChannel();

        connection.on('close', () => this.resetConnectionState());
        connection.on('error', () => this.resetConnectionState());
        channel.on('close', () => this.resetConnectionState());
        channel.on('error', () => this.resetConnectionState());

        this._connection = connection;
        this._channel = channel;
      })();
    }

    await this._connectPromise;

    if (!this._channel) {
      throw new Error('Failed to initialize RabbitMQ channel');
    }

    return this._channel;
  }

  async sendToQueue(queueName: string, message: unknown): Promise<void> {
    const channel = await this.ensureChannel();
    await channel.assertQueue(queueName, { durable: true });
    logger.info(`Sending message to queue ${queueName}`, { message });
    channel.sendToQueue(queueName, Buffer.from(JSON.stringify(message)), {
      persistent: true,
    });
  }

  async close(): Promise<void> {
    const channel = this._channel;
    const connection = this._connection;
    this.resetConnectionState();

    await channel?.close().catch(() => undefined);
    await connection?.close().catch(() => undefined);
  }
}

const queueService = new QueueService();

export const sendToQueue = async (queueName: string, message: unknown) =>
  queueService.sendToQueue(queueName, message);

export default queueService;
