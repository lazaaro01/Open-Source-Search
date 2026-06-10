import { Module, Global } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import Redis from 'ioredis';
import { GithubClient } from './github.client';
import { GithubService } from './github.service';

@Global()
@Module({
  imports: [ConfigModule],
  providers: [
    GithubClient,
    GithubService,
    {
      provide: 'REDIS_CLIENT',
      useFactory: (configService: ConfigService) => {
        return new Redis(configService.getOrThrow<string>('redis.url'));
      },
      inject: [ConfigService],
    },
  ],
  exports: [GithubService, 'REDIS_CLIENT'],
})
export class GithubModule {}
