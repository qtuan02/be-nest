import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './database/prisma.module';
import { RedisCacheModule } from './cache/redis-cache.module';
import { RabbitMQModule } from './messaging/rabbitmq.module';
import { HealthModule } from './health/health.module';
import appConfig from '../shared/configs/app.config';
import databaseConfig from '../shared/configs/database.config';
import redisConfig from '../shared/configs/redis.config';
import rabbitmqConfig from '../shared/configs/rabbitmq.config';
import jwtConfig from '../shared/configs/jwt.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, databaseConfig, redisConfig, rabbitmqConfig, jwtConfig],
    }),
    PrismaModule,
    RedisCacheModule,
    RabbitMQModule,
    HealthModule,
  ],
  exports: [PrismaModule, RedisCacheModule, RabbitMQModule],
})
export class CoreModule {}
