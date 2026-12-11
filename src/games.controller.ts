import { Controller, Get, Query } from '@nestjs/common';
import { ApiBadRequestResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CatalogService } from './catalog.service.js';
import { GameFilterDto } from './game-filter.dto.js';

@ApiTags('Каталог')
@Controller('api')
export class GamesController {
  constructor(private readonly catalog: CatalogService) {}

  @Get('categories')
  @ApiOperation({ summary: 'Список категорій' })
  categories() {
    return this.catalog.categories();
  }

  @Get('games')
  @ApiOperation({ summary: 'Ігри з фільтрами', description: 'Усі фільтри необов’язкові й поєднуються через «І».' })
  @ApiBadRequestResponse({ description: 'Неправильне значення або невідомий параметр фільтра' })
  games(@Query() filter: GameFilterDto) {
    return this.catalog.games(filter);
  }
}
