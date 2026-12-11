import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from './generated/prisma/client.js';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleDestroy {
  constructor() {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error('DATABASE_URL не задано: скопіюйте .env.example у .env');
    // Prisma 7 підключається до MySQL через драйвер-адаптер.
    super({ adapter: new PrismaMariaDb(url) });
  }

  onModuleDestroy() {
    return this.$disconnect();
  }
}
