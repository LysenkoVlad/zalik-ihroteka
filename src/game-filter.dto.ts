import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, IsString, MaxLength, Min } from 'class-validator';

/** DTO параметрів запиту GET /api/games. Неправильні значення ValidationPipe відхиляє з кодом 400. */
export class GameFilterDto {
  @ApiPropertyOptional({ description: 'Частина назви гри, без урахування регістру', maxLength: 120 })
  @IsOptional() @IsString() @MaxLength(120)
  q?: string;

  @ApiPropertyOptional({ description: 'id категорії (див. /api/categories)', minimum: 1, type: 'integer' })
  @IsOptional() @Type(() => Number) @IsInt() @Min(1)
  category?: number;

  @ApiPropertyOptional({ description: 'Скільки людей гратиме: має входити в діапазон гравців гри', minimum: 1, type: 'integer' })
  @IsOptional() @Type(() => Number) @IsInt() @Min(1)
  players?: number;

  @ApiPropertyOptional({ description: 'Партія не довша за N хвилин', minimum: 1, type: 'integer' })
  @IsOptional() @Type(() => Number) @IsInt() @Min(1)
  max_minutes?: number;
}
