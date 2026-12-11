import 'reflect-metadata';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { resolve } from 'node:path';
import { AppModule } from './app.module.js';

export async function createApp() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, { logger: ['error', 'warn'] });
  // transform: рядки з URL стають числами за DTO; forbidNonWhitelisted: невідомий параметр — це 400.
  app.useGlobalPipes(new ValidationPipe({ transform: true, whitelist: true, forbidNonWhitelisted: true }));
  app.useStaticAssets(resolve(import.meta.dirname, '../public')); // фронтенд на Vue
  const openApi = new DocumentBuilder().setTitle('Ігротека API').setVersion('1.0').build();
  SwaggerModule.setup('docs', app, () => SwaggerModule.createDocument(app, openApi)); // /docs і /docs-json
  return app;
}

if (process.argv[1] === import.meta.filename) {
  const app = await createApp();
  const port = Number(process.env.PORT ?? 3000);
  await app.listen(port);
  console.log(`Ігротека: http://127.0.0.1:${port}/`);
}
