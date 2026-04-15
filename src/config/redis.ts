import logger from '../utils/logger';
import redis from 'redis';

class CacheService {
  private readonly _client: redis.RedisClientType;

  constructor() {
    this._client = redis.createClient({
      socket: {
        host: process.env['REDIS_HOST'] || 'localhost',
      },
    });

    this._client.on('error', (err) => {
      logger.error('Redis Client Error', err);
    });

    // Connect but don't await here to avoid blocking startup synchronously
    this._client.connect().catch((err) => {
      logger.error('Redis connection failed', err);
    });
  }

  async set(key: string, value: string, expirationInSeconds: number = 3600) {
    try {
      if (expirationInSeconds !== undefined) {
        await this._client.set(key, value, { EX: expirationInSeconds });
      } else {
        await this._client.set(key, value);
      }
    } catch (err) {
      logger.error('Redis set error', err);
    }
  }

  async get(key: string) {
    try {
      return await this._client.get(key);
    } catch (err) {
      logger.error('Redis get error', err);
      return null;
    }
  }

  async del(key: string) {
    try {
      await this._client.del(key);
    } catch (err) {
      logger.error('Redis del error', err);
    }
  }
}

const cacheService = new CacheService();
export default cacheService;
