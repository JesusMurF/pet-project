// prisma/seed.ts
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const userData = [
  {
    email: 'jane.doe@example.com',
    name: 'Jane Doe',
    password: 'password123',
  },
];

async function main() {
  await prisma.user.deleteMany(); // Clear existing users
  console.log('Cleared existing users.');
  await prisma.session.deleteMany(); // Clear existing sessions
  console.log('Cleared existing sessions.');

  await prisma.user.createMany({
    data: userData,
  });
  console.log('User created!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
