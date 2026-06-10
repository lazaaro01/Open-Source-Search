import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import databaseConfig from './config/database.config';
import redisConfig from './config/redis.config';
import githubConfig from './config/github.config';
import { PrismaModule } from './prisma/prisma.module';
import { GithubModule } from './modules/github/github.module';
import { RepositoriesModule } from './modules/repositories/repositories.module';
import { IssuesModule } from './modules/issues/issues.module';
import { FavoritesModule } from './modules/favorites/favorites.module';
import { HealthModule } from './modules/health/health.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [databaseConfig, redisConfig, githubConfig],
    }),
    PrismaModule,
    GithubModule,
    RepositoriesModule,
    IssuesModule,
    FavoritesModule,
    HealthModule,
  ],
})
export class AppModule {}
