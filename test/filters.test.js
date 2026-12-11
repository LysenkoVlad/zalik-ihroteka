// Самоперевірка фільтрів на тестовій базі MySQL: npm test
import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import { after, before, test } from 'node:test';

// Окрема тестова база, щоб тести не чіпали робочі дані.
process.env.DATABASE_URL = process.env.TEST_DATABASE_URL || 'mysql://root@127.0.0.1:3306/ihroteka_test';
execSync('npx prisma migrate deploy', { stdio: 'ignore', env: process.env });
const { PrismaService } = await import('../dist/prisma.service.js');
const prisma = new PrismaService();
await prisma.game.deleteMany();
await prisma.category.deleteMany();
await prisma.category.createMany({ data: [{ id: 1, name: 'Стратегії' }, { id: 2, name: 'Для двох' }] });
await prisma.game.createMany({
  data: [
    { id: 1, title: 'Лісова стежка', description: 'опис', minPlayers: 2, maxPlayers: 4, minutes: 45, categoryId: 1 },
    { id: 2, title: 'Тихий двобій', description: 'опис', minPlayers: 2, maxPlayers: 2, minutes: 20, categoryId: 2 },
  ],
});
await prisma.$disconnect();

const { createApp } = await import('../dist/main.js');
let app, base;
before(async () => {
  app = await createApp();
  await app.listen(0);
  base = await app.getUrl();
});
after(() => app.close());

const get = (path) => fetch(base + path);
const titles = async (query) => {
  const res = await get(`/api/games?${new URLSearchParams(query)}`);
  assert.equal(res.status, 200);
  return (await res.json()).map((g) => g.title);
};

test('фільтри ігор', async () => {
  assert.deepEqual(await titles({}), ['Лісова стежка', 'Тихий двобій']);
  assert.deepEqual(await titles({ q: 'ЛІС' }), ['Лісова стежка']); // кирилиця без урахування регістру
  assert.deepEqual(await titles({ category: 2 }), ['Тихий двобій']);
  assert.deepEqual(await titles({ players: 3 }), ['Лісова стежка']);
  assert.deepEqual(await titles({ max_minutes: 30 }), ['Тихий двобій']);
  assert.deepEqual(await titles({ players: 2, category: 1, max_minutes: 45 }), ['Лісова стежка']);
  assert.deepEqual(await titles({ q: '%' }), []); // спецсимволи не працюють як шаблон
  assert.deepEqual(await titles({ q: '_' }), []);
  assert.deepEqual(await titles({ q: '\\' }), []);
  assert.deepEqual(await titles({ q: 'стежка' }), ['Лісова стежка']); // частина назви в середині
});

test('валідація DTO', async () => {
  assert.equal((await get('/api/games?players=0')).status, 400);
  assert.equal((await get('/api/games?players=abc')).status, 400);
  assert.equal((await get('/api/games?unknown=1')).status, 400);
});

test('категорії і фронтенд', async () => {
  assert.deepEqual(await (await get('/api/categories')).json(), [{ id: 2, name: 'Для двох' }, { id: 1, name: 'Стратегії' }]);
  const page = await get('/');
  assert.equal(page.status, 200);
  assert.match(await page.text(), /createApp/);
});

test('Swagger-документація', async () => {
  assert.equal((await get('/docs')).status, 200);
  const spec = await (await get('/docs-json')).json();
  const params = spec.paths['/api/games'].get.parameters.map((p) => p.name);
  assert.deepEqual(params.sort(), ['category', 'max_minutes', 'players', 'q']);
  assert.ok(spec.paths['/api/categories']);
});
