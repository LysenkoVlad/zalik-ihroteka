// Початкові дані каталогу (ті самі, що в Symfony-проєкті): npm run db:setup
import { PrismaService } from './prisma.service.js';

const categories = [
  { id: 1, name: 'Стратегії' },
  { id: 2, name: 'Кооперативні' },
  { id: 3, name: 'Абстрактні' },
];
const games = [
  { id: 1, title: 'Портові крани', minPlayers: 2, maxPlayers: 4, minutes: 45, categoryId: 1,
    description: 'Розподіліть вантажі між причалами до вечірнього припливу. Виграє порт, який проведе найбільше суден без черги.' },
  { id: 2, title: 'Мідні сади', minPlayers: 2, maxPlayers: 5, minutes: 60, categoryId: 1,
    description: 'Прокладайте канали між терасами й обирайте, які сади полити першими. Кожна нова гребля змінює план сусідів.' },
  { id: 3, title: 'Останній маяк', minPlayers: 1, maxPlayers: 4, minutes: 35, categoryId: 2,
    description: 'Команда доглядачів збирає лінзу маяка до приходу туману. На кожному ході вирішіть разом, кому дістати деталь, а кому підтримувати вогонь.' },
  { id: 4, title: 'Лісова пошта', minPlayers: 2, maxPlayers: 4, minutes: 25, categoryId: 2,
    description: 'Доставте листи до лісових станцій, поки стежки не замело. Для короткого маршруту доведеться обмінюватися картами.' },
  { id: 5, title: 'Скляні орбіти', minPlayers: 2, maxPlayers: 2, minutes: 20, categoryId: 3,
    description: 'Обертайте кільця зоряної карти, щоб зібрати власне сузір’я. Кожен рух пересуває і ваші фішки, і фішки суперника.' },
  { id: 6, title: 'Тіні мостів', minPlayers: 2, maxPlayers: 3, minutes: 30, categoryId: 3,
    description: 'З’єднуйте острови тонкими дерев’яними мостами. Враховуйте їхні тіні, які закривають клітинки для наступного ходу.' },
];

const prisma = new PrismaService();
// upsert — повторний запуск не створить дублікатів.
for (const c of categories) await prisma.category.upsert({ where: { id: c.id }, update: c, create: c });
for (const g of games) await prisma.game.upsert({ where: { id: g.id }, update: g, create: g });
await prisma.$disconnect();
console.log(`Додано категорій: ${categories.length}, ігор: ${games.length}`);
