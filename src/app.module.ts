import { Module } from '@nestjs/common';
import { CatalogService } from './catalog.service.js';
import { GamesController } from './games.controller.js';
import { PrismaService } from './prisma.service.js';

@Module({
  controllers: [GamesController],
  providers: [CatalogService, PrismaService],
})
export class AppModule {}
