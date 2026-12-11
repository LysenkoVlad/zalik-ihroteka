import { Injectable } from '@nestjs/common';
import { GameFilterDto } from './game-filter.dto.js';
import type { GameWhereInput } from './generated/prisma/models.js';
import { PrismaService } from './prisma.service.js';

@Injectable()
export class CatalogService {
  constructor(private readonly prisma: PrismaService) {}

  categories() {
    return this.prisma.category.findMany({ select: { id: true, name: true }, orderBy: { name: 'asc' } });
  }

  async games(f: GameFilterDto) {
    const where: GameWhereInput = {
      // Колація utf8mb4_unicode_ci у MySQL порівнює без урахування регістру, і кирилицю теж.
      // Prisma не екранує % і _ для MySQL LIKE, тож робимо це самі.
      title: f.q ? { contains: f.q.replace(/[\\%_]/g, '\\$&') } : undefined,
      categoryId: f.category,
      minPlayers: f.players ? { lte: f.players } : undefined,
      maxPlayers: f.players ? { gte: f.players } : undefined,
      minutes: f.max_minutes ? { lte: f.max_minutes } : undefined,
    };
    const games = await this.prisma.game.findMany({ where, include: { category: true }, orderBy: { title: 'asc' } });
    return games.map(({ categoryId, category, ...g }) => ({ ...g, category: category.name }));
  }
}
