# Ігротека (NestJS + Prisma + MySQL + Vue)

API на NestJS бере ігри з MySQL через Prisma і фільтрує їх. Фронтенд на Vue 3 виводить ігри й застосовує фільтри.

## Запуск

Потрібні Node.js 22.13+ і запущений MySQL 8 (наприклад, у Laragon: Start All).

1. Створіть робочу й тестову бази (у HeidiSQL або командою):

   ```sh
   mysql -uroot -e "CREATE DATABASE ihroteka; CREATE DATABASE ihroteka_test"
   ```

2. Скопіюйте `.env.example` у `.env` (`copy .env.example .env`) і, якщо треба, змініть користувача чи пароль у `DATABASE_URL`.
3. Виконайте:

```sh
npm install
npm run db:setup
npm start
```

`db:setup` створює таблиці міграцією Prisma і заповнює їх іграми. Якщо PowerShell блокує `npm`, пишіть `npm.cmd`.

- Сайт: http://127.0.0.1:3000/
- API: http://127.0.0.1:3000/api/games
- Документація API: http://127.0.0.1:3000/docs

## Фільтри `/api/games`

| Параметр | Що робить |
| --- | --- |
| `q` | шукає за частиною назви |
| `category` | залишає ігри однієї категорії (id) |
| `players` | залишає ігри для такої кількості гравців |
| `max_minutes` | залишає ігри не довші за N хвилин |

Приклад: `/api/games?players=3&max_minutes=40`

## Структура

- `prisma/schema.prisma` — моделі `Category` і `Game`
- `prisma/migrations/` — міграції
- `src/prisma.service.ts` — підключення Prisma до MySQL
- `src/catalog.service.ts` — запити з фільтрами
- `src/seed.ts` — початкові дані
- `public/index.html` — фронтенд на Vue

Щоб змінити таблиці, відредагуйте `prisma/schema.prisma` і створіть нову міграцію:

```sh
npx prisma migrate dev --name назва_зміни
```

## Тести

```sh
npm test
```

Тести працюють з окремою базою `ihroteka_test` і не чіпають робочі дані. Іншу адресу тестової бази можна задати в `TEST_DATABASE_URL`.
